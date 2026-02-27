import socket
address = "127.0.0.1"
port = 18789
try:
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(2.0)
    result = sock.connect_ex((address, port))
    if result == 0:
        print("Port is OPEN")
    else:
        print(f"Port is CLOSED (Error code: {result})")
    sock.close()
except Exception as e:
    print(f"Error: {e}")
