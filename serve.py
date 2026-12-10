"""Local preview. On Windows, python -m http.server often sends .js as text/plain, which blocks modules."""
import http.server
import socketserver

PORT = 8765


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json",
    }


if __name__ == "__main__":
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as server:
        print(f"http://127.0.0.1:{PORT}/")
        server.serve_forever()
