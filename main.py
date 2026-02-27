"""
OpenClaw Simple Project — lightweight entrypoint.

Performs agent discovery by checking the gateway port directly,
avoiding the heavy openclaw SDK import.
"""

import json
import os
import socket
from pathlib import Path


def discover_local_agent():
    """Check if a local OpenClaw agent/gateway is running."""

    # First try: check if anything is listening on the gateway port
    address = "127.0.0.1"
    port = 18789

    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(2.0)
        sock.connect((address, port))
        sock.close()
        return {"address": f"{address}:{port}", "status": "alive"}, None
    except (OSError, ValueError):
        pass

    # Fallback: check the discovery file
    info_path = Path.home() / ".cmdop" / "agent.info"
    if info_path.exists():
        try:
            with open(info_path) as f:
                data = json.load(f)
            return None, f"Discovery file exists but gateway not responding at {data.get('address', 'unknown')}"
        except (json.JSONDecodeError, IOError):
            pass

    return None, "No gateway found on port 18789. Run './start_agent.sh' first."


def main():
    print("Welcome to OpenClaw Simple Project!")

    print("\n--- Local Agent Discovery ---")
    agent_info, error = discover_local_agent()

    if agent_info:
        addr = agent_info.get("address", "unknown")
        print(f"✅ Found local gateway at {addr}")

        # Show the gateway token for dashboard use
        config_path = Path.home() / ".openclaw" / "openclaw.json"
        if config_path.exists():
            try:
                with open(config_path) as f:
                    config = json.load(f)
                token = config.get("gateway", {}).get("auth", {}).get("token")
                if token:
                    print(f"🔑 Gateway token: {token}")
                    print(f"   (Use this token in the OpenClaw Dashboard to connect)")
            except (json.JSONDecodeError, IOError):
                pass
    else:
        print(f"❌ Local agent not found: {error}")
        print("💡 Run './start_agent.sh' to start the gateway locally.")

    print("\n--- Remote Agents ---")
    api_key = os.getenv("OPENCLAW_API_KEY")
    if api_key:
        print("OPENCLAW_API_KEY is set — use the openclaw SDK to discover remote agents.")
    else:
        print("⚠️ OPENCLAW_API_KEY not set. Skipping remote agent discovery.")


if __name__ == "__main__":
    main()
