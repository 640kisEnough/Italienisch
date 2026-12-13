"""Local preview. On Windows, python -m http.server often sends .js as text/plain, which blocks modules.

Serves the static files only. Ratings live in the browser (see docs/bewertungen.md).
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 8765


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json",
    }


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        print(f"http://127.0.0.1:{PORT}/")
        server.serve_forever()
