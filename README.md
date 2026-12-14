# Italienisch

Kleine, statische Lernseite für Italienisch im Urlaub. Eine **Lektion** ist ein kurzer, vorbereiteter Redebeitrag zu einem konkreten Gesprächsanlass: wenige Sätze laut sprechen, aus dem Gedächtnis abrufen, danach auf Rückfragen reagieren.

Die Übersicht ist `index.html`. Ein Kapitel öffnet sich als `index.html?kapitel=…`. Jedes Kapitel nennt in `struktur`, welche Form es benutzt. Im Moment gibt es die Form `dialog` für Lektionen mit einem Mini-Dialog. Weitere Formen, zum Beispiel Grammatik, bekommen später eine eigene Form. Die erste Lektion ist **Ordinare un caffè**.

## Lernschritte

1. Mit der konkreten Situation anfangen.
2. Den Mini-Dialog langsam laut lesen. Die Aussprachezeile ist eine deutsche Lautstütze; GROSSBUCHSTABEN markieren die betonte Silbe.
3. Den italienischen Text in den Dialogsätzen ausblenden und ihn aus der deutschen Übersetzung selbst sagen.
4. Auf ein Wort tippen, wenn Artikel, Form oder Herkunft unklar sind.
5. Dieselben Sätze in einem kurzen Rollenspiel noch einmal verwenden. Neue Varianten nur ergänzen, wenn das Gespräch sie braucht.

Beim Üben bleiben die deutsche Übersetzung und die Aussprache sichtbar. Italienisch in Vokabeln und Grammatik bleibt sichtbar. Die Seite hat kein Konto. Bewertungen liegen im Browser und lassen sich automatisch in ein privates GitHub Gist sichern (siehe `docs/bewertungen.md`).

## Eigene Karten

Unter „Eigene Karten“ (`index.html?karten=1`) legst du selbst Karten mit Frage und Antwort an, zum Beispiel „der Hund“ und „il cane“. Beim Abfragen erscheint die Frage, du tippst die Antwort ein und siehst, ob sie richtig war, bei einem Fehler mit der richtigen Antwort. Groß-/Kleinschreibung, überflüssige Leerzeichen und die Art des Apostrophs (’ oder ') zählen nicht; Akzente schon. Die Karten liegen im Browser dieses Geräts (`localStorage`, Schlüssel `italienisch-karten`) und gehören nicht zur Gist-Sicherung der Bewertungen.

## Neue Lektion hinzufügen

Der Text steht in `src/data/inhalt.json`. Die Form `dialog` steht in `index.html`, `src/main.js` und `styles.css`. Eine Änderung daran gilt für alle Kapitel mit `"struktur": "dialog"`. Die Übersicht listet jedes Kapitel mit `ready: true`.

1. Ein Objekt in `kapitel` anlegen: `id`, `struktur: "dialog"`, `ready: true`, Titel, Sätze (`italian`, `pronunciation`, `german`), Grammatik, Vokabeln, Kontext.
2. Jede vorkommende italienische Wortform in `woerter` eintragen: `pronunciation`, `meaning`, `grammar`, `origin`, optional `note`.
3. Bei einer Vokabel optional `icon` setzen. Die Zeichnung dazu liegt in `src/main.js`.

Keine leeren Platzhalter anlegen. Jede Wortherkunft kurz halten. Wo es ein verwandtes Wort im Englischen oder Deutschen gibt, nennen. Keine eigene HTML-Datei pro Lektion.

## Lokal starten

Die Seite ist ein ES-Modul und braucht einen kleinen Webserver. `file://` blockiert das Skript. Unter Windows liefert `python -m http.server` `.js` oft als `text/plain` aus; der Browser lädt die Seite dann ohne Sätze. `serve.py` setzt den passenden Typ.

```powershell
python serve.py
```

Dann [http://127.0.0.1:8765/](http://127.0.0.1:8765/) öffnen.

Vorlesen nutzt die Web Speech API im Browser (`it-IT`). Ohne installierte italienische Stimme erscheint ein Hinweis; es wird keine externe Audio-API aufgerufen. Unter Windows liegt eine italienische Stimme oft erst nach dem Sprachpaket „Italienisch“ bereit.

## Wortherkünfte

Die Wortherkünfte sind kurze Lernhinweise aus Sprachwissen. Sie sind nicht mit Wörterbuch-Links belegt. Die Aussprachehilfen sind didaktische Lautstützen für Deutschsprachige, keine IPA-Umschrift.

## GitHub und Website

| | |
|---|---|
| Repository | https://github.com/640kisEnough/Italienisch |
| Sichtbarkeit des Repository | öffentlich |
| Website | https://640kisenough.github.io/Italienisch/ |

Dieses eine Repository ist öffentlich, damit GitHub Pages auf dem kostenlosen Tarif die Website ausliefern kann. Quellcode und Website sind damit im Internet lesbar. Die übrigen Repositories des Kontos bleiben privat. Eine nur für den Besitzer sichtbare Pages-Website gibt es auf einem persönlichen Konto nicht.
