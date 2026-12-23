"""
Convenience launcher for QIS College AI Assistant Portal & Backend.
Run this file with: python run_app.py
"""
import os
import sys
import socket
import subprocess

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass


def is_port_in_use(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.5)
        return s.connect_ex(("127.0.0.1", port)) == 0


if __name__ == "__main__":
    project_root = os.path.dirname(os.path.abspath(__file__))
    os.chdir(project_root)

    port = int(os.getenv("PORT", "8000"))
    if is_port_in_use(port):
        print("=" * 60)
        print(f"  ⚠️  Port {port} is already in use by another process.")
        print(f"  💡 Stop that server or run with a different port, e.g.:")
        print(f"     $env:PORT=8001; python run_app.py")
        print("=" * 60)
        sys.exit(1)

    backend_script = os.path.join(project_root, "backend", "main.py")
    print("=" * 60)
    print("  🚀 Starting QIS College AI Assistant Portal")
    print(f"  🌐 Access the portal at: http://localhost:{port}")
    print(f"  📖 API Documentation at: http://localhost:{port}/docs")
    print("=" * 60)
    try:
        subprocess.run([sys.executable, backend_script], check=False)
    except KeyboardInterrupt:
        print("\nServer stopped.")
