# Zero-dependency static server for Render (Python standard library only).
# Build command: echo "no build needed"
# Start command: python3 claude/server.py
import os
import http.server
import socketserver

ROOT = os.path.dirname(os.path.abspath(__file__))  # serves the claude/ folder
PORT = int(os.environ.get("PORT", "10000"))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path in ("", "/"):
            self.send_response(302)
            self.send_header("Location", "/orbit-hopper/")
            self.end_headers()
            return
        if path == "/healthz":
            self.send_response(200)
            self.send_header("Content-Type", "text/plain")
            self.end_headers()
            self.wfile.write(b"ok")
            return
        if path.endswith(".py"):
            self.send_error(403)
            return
        super().do_GET()

    def do_HEAD(self):
        if self.path.split("?", 1)[0].endswith(".py"):
            self.send_error(403)
            return
        super().do_HEAD()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print("Listening on", PORT, flush=True)
        httpd.serve_forever()
