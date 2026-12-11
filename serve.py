"""Local preview. On Windows, python -m http.server often sends .js as text/plain, which blocks modules.

Ratings are stored in src/data/nutzer.json under the current user name.
"""
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

PORT = 8765
ROOT = Path(__file__).resolve().parent
STORE = ROOT / "src" / "data" / "nutzer.json"
LESSONS = ROOT / "src" / "data" / "inhalt.json"
LOCK = threading.Lock()


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json",
    }

    def do_GET(self):
        if urlparse(self.path).path.rstrip("/") == "/api/bewertungen":
            self.serve_ratings()
            return
        super().do_GET()

    def do_PUT(self):
        if urlparse(self.path).path.rstrip("/") == "/api/bewertungen":
            self.save_rating()
            return
        self.send_error(404)

    def serve_ratings(self):
        try:
            payload = public_ratings()
        except (OSError, json.JSONDecodeError, KeyError, TypeError):
            self.send_json(500, {"fehler": "Die Bewertungen konnten nicht gelesen werden."})
            return
        self.send_json(200, payload)

    def save_rating(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > 4096:
            self.send_json(400, {"fehler": "Die Bewertung ist unvollständig."})
            return
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            lesson = body.get("lektion")
            value = body.get("wert")
        except (UnicodeError, json.JSONDecodeError, AttributeError):
            self.send_json(400, {"fehler": "Die Bewertung ist unvollständig."})
            return
        if not isinstance(lesson, str) or lesson not in lesson_ids():
            self.send_json(400, {"fehler": "Diese Lektion gibt es nicht."})
            return
        if not isinstance(value, int) or isinstance(value, bool) or value < 0 or value > 10:
            self.send_json(400, {"fehler": "Die Bewertung muss eine ganze Zahl von 0 bis 10 sein."})
            return
        try:
            payload = write_rating(lesson, value)
        except (OSError, json.JSONDecodeError, KeyError, TypeError):
            self.send_json(500, {"fehler": "Die Bewertung konnte nicht gespeichert werden."})
            return
        self.send_json(200, payload)

    def send_json(self, status, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)


def lesson_ids():
    data = json.loads(LESSONS.read_text(encoding="utf-8"))
    return {item["id"] for item in data.get("kapitel", []) if item.get("id")}


def read_store():
    data = json.loads(STORE.read_text(encoding="utf-8"))
    name = data["aktuell"]
    if not isinstance(name, str) or name not in data["nutzer"]:
        raise KeyError(name)
    ratings = data["nutzer"][name].get("bewertungen", {})
    if not isinstance(ratings, dict):
        raise TypeError("bewertungen")
    return data


def public_ratings():
    with LOCK:
        data = read_store()
    name = data["aktuell"]
    return {"name": name, "bewertungen": clean_ratings(data["nutzer"][name]["bewertungen"])}


def write_rating(lesson, value):
    with LOCK:
        data = read_store()
        name = data["aktuell"]
        ratings = clean_ratings(data["nutzer"][name].get("bewertungen", {}))
        ratings[lesson] = value
        data["nutzer"][name]["bewertungen"] = ratings
        temporary = STORE.with_suffix(".json.tmp")
        temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temporary.replace(STORE)
    return {"name": name, "bewertungen": ratings}


def clean_ratings(ratings):
    clean = {}
    for lesson, value in ratings.items():
        if isinstance(lesson, str) and isinstance(value, int) and not isinstance(value, bool) and 0 <= value <= 10:
            clean[lesson] = value
    return clean


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        print(f"http://127.0.0.1:{PORT}/")
        server.serve_forever()
