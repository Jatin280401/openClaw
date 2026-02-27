#!/bin/bash
# Start the OpenClaw gateway locally and register it for Python SDK discovery.

set -e

echo "🦞 Starting OpenClaw gateway locally..."
rm -f ~/.cmdop/agent.info 2>/dev/null || true

# Kill anything already on port 18789
if lsof -Pi :18789 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Port 18789 already in use — killing existing process..."
    kill -9 $(lsof -Pi :18789 -sTCP:LISTEN -t) 2>/dev/null || true
    sleep 1
fi

# Stop any existing gateway properly
echo "🛑 Stopping any existing gateway..."
openclaw gateway stop --port 18789 2>/dev/null || true
sleep 1

mkdir -p logs

# Start the gateway in the background
echo "⏳ Starting gateway..."
openclaw gateway --port 18789 >> logs/gateway.log 2>&1 &
GATEWAY_PID=$!

# Wait for the gateway to actually bind to the port
echo -n "⏳ Waiting for gateway to bind to port 18789"
for i in $(seq 1 60); do
    if lsof -Pi :18789 -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo ""
        # Get the actual listening PID (may differ from npx wrapper PID)
        ACTUAL_PID=$(lsof -Pi :18789 -sTCP:LISTEN -t | head -1)

        # Write discovery file for the Python SDK
        mkdir -p ~/.cmdop
        cat << EOF > ~/.cmdop/agent.info
{
  "version": "1.0.0",
  "pid": $ACTUAL_PID,
  "transport": "tcp",
  "address": "127.0.0.1:18789",
  "started_at": "$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
}
EOF
        echo "✅ Gateway is running! (PID $ACTUAL_PID on 127.0.0.1:18789)"
        echo ""
        echo "Now run in another terminal:"
        echo "  cd $(pwd)"
        echo "  source .venv/bin/activate"
        echo "  python main.py"
        echo ""
        echo "Press Ctrl+C to stop the gateway."

        # Keep script alive so Ctrl+C can stop the gateway
        wait $GATEWAY_PID 2>/dev/null
        exit 0
    fi

    # Check if the process died unexpectedly
    if ! kill -0 $GATEWAY_PID 2>/dev/null; then
        echo ""
        echo "❌ Gateway process died unexpectedly."
        echo "Check logs/gateway.log for details."
        exit 1
    fi

    echo -n "."
    sleep 2
done

echo ""
echo "❌ Gateway did not start within 120 seconds."
echo "Check logs/gateway.log for details."
kill $GATEWAY_PID 2>/dev/null || true
exit 1
