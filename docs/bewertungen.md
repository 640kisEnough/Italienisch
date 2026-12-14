# Bewertungen der Lektionen

## Was

Auf jeder Lektion und auf der Übersicht gibt es eine Bewertung von 0 bis 10. 0 ist rot und heißt unsicher, 10 ist grün und heißt sicher. Die Zahl ist die eigene Einschätzung, wie gut die Lektion sitzt und wie oft sie wiederkehren soll. Die Übersicht kann die Lektionen nach dieser Zahl ordnen.

Es gibt keine Konten und keinen eigenen Server. Die Bewertungen liegen im Browser des Geräts, auf dem man sie vergeben hat. Mit der automatischen Sicherung (siehe unten) teilen sich iPhone, iPad und Rechner einen Stand über ein privates GitHub Gist.

## Speichern

Jede Bewertung wird sofort im `localStorage` des Browsers gespeichert, unter dem Schlüssel `italienisch-bewertung`. Die Seite fragt beim Start `navigator.storage.persist()` an. Auf dem iPad läuft auch Chrome mit Apples WebKit-Engine, wie Safari. Dort gewährt der Browser die Anfrage nicht zuverlässig, deshalb gilt: Er kann die Daten löschen, etwa nach längerer Nichtnutzung oder beim Löschen der Website-Daten. Die Sicherungsdatei ist deshalb der eigentliche Schutz.

## Automatische Sicherung im GitHub Gist

GitHub Pages liefert nur statische Dateien aus. Die Seite schreibt deshalb direkt aus dem Browser über die GitHub-API in ein privates Gist im eigenen Konto. Die Datei heißt `italienisch-bewertungen.json`.

Einrichten auf der Übersicht über den Knopf „Einstellungen“ (oben links) unter „Sicherung“ → „Automatisch sichern einrichten“. Die Seite zeigt dort die Anleitung:

1. https://github.com/settings/personal-access-tokens/new öffnen (Fine-grained Token).
2. Name zum Beispiel „Italienisch“, ein spätes Ablaufdatum.
3. „Repository access“ auf „Public repositories“ lassen.
4. Unter „Permissions“ → „Account“ die Berechtigung „Gists“ auf „Read and write“ stellen. Sonst nichts.
5. Token erzeugen, kopieren und in der Seite einfügen.

Der Token liegt nur im `localStorage` des Geräts (`italienisch-github-token`), nie im Code oder im Repository. Wer das entsperrte Gerät hat, kann ihn auslesen; er erlaubt aber nur Zugriff auf die eigenen Gists.

Safari löscht den `localStorage` mitunter, zum Beispiel nach längerer Pause. Damit der Token dann nicht neu bei GitHub erzeugt werden muss, ist das Eingabefeld als Passwortfeld markiert (`autocomplete="current-password"`, mit festem Benutzernamen „Italienisch GitHub-Token“). Safari bietet an, den Token in „Passwörter“ zu sichern. Fehlt er später, setzt Safari ihn nach Face ID oder Touch ID wieder ein. Über den iCloud-Schlüsselbund steht er auch auf dem anderen Gerät bereit.

Ablauf:

- Beim Verbinden sucht die Seite ein vorhandenes Gist mit der Datei `italienisch-bewertungen.json`. Gibt es keins, legt sie ein privates an. So finden iPhone und iPad dieselbe Datei.
- Jede Bewertung bekommt einen Zeitstempel (`italienisch-bewertung-zeit`). Zwei Sekunden nach der letzten Änderung, beim Verlassen der Seite und beim Zurückkehren nach mehr als 30 Sekunden gleicht die Seite ab: Sie lädt das Gist, nimmt pro Lektion die jüngere Bewertung und schreibt nur, wenn sich etwas geändert hat.
- Bewertungen ohne Zeitstempel (von vor dieser Funktion) verlieren gegen eine Bewertung mit Zeitstempel. Haben beide Seiten keinen, gilt das Gerät.
- Ohne Netz merkt sich die Seite, dass noch etwas offen ist (`italienisch-gist-offen`), und holt es beim nächsten Öffnen nach.
- „Automatische Sicherung beenden“ entfernt den Token vom Gerät. Das Gist bleibt bei GitHub.

Einstellungen im Gist:

- Dasselbe Gist sichert auch die Einstellungen: die gewählte Stimme (`italienisch-stimme`), die Sortierung der Übersicht (`italienisch-sortierung`) und mit wem „Mündlich“ üben soll (`italienisch-muendlich`: `chatgpt`, `claude` oder `claude-seite`).
- Jede Einstellung hat einen eigenen Zeitstempel (`italienisch-einstellungen-zeit`). Beim Abgleich gewinnt pro Einstellung die jüngere Änderung. Hat keine Seite einen Zeitstempel, gilt das Gist.
- Tokens und Schlüssel (GitHub-Token, OpenAI- und Anthropic-Schlüssel) stehen nie im Gist.

Gist-Format:

```json
{
  "aktualisiert": "2026-12-14T09:00:00.000Z",
  "name": "NLM",
  "bewertungen": { "al-bar": 7 },
  "zeiten": { "al-bar": "2026-12-14T08:59:58.000Z" },
  "einstellungen": {
    "werte": { "stimme": "…", "sortierung": "bewertung", "muendlich": "claude" },
    "zeiten": { "muendlich": "2026-12-14T09:00:00.000Z" }
  }
}
```

## Sicherung als Datei

Auf der Übersicht gibt es unter „Einstellungen“ im Bereich „Sicherung“ zusätzlich:

- **Bewertungen sichern** lädt eine Datei `italienisch-bewertungen-JJJJ-MM-TT.json` herunter. Auf dem iPad speichert Chrome sie in seinen Downloads; sie ist in der App „Dateien“ zu finden.
- **Sicherung einlesen** übernimmt die Bewertungen aus einer solchen Datei. Bei gleicher Lektion gewinnt die Datei; andere Lektionen bleiben erhalten.

Der Bereich zeigt, wann zuletzt gesichert wurde. Die Sicherung ist ein Stand des Geräts, auf dem sie erstellt wurde, und wird beim Einlesen mit dem vorhandenen Stand zusammengeführt.

Format:

```json
{
  "exportiert": "2026-12-13T09:00:00.000Z",
  "name": "NLM",
  "bewertungen": {
    "al-bar": 7
  }
}
```

Nur ganze Zahlen von 0 bis 10 werden übernommen. Andere Einträge werden ignoriert.

## Nicht mehr vorgesehen

Ein Abgleich über einen eigenen Server, ein Cloudflare-Worker und Fehlversuchs-Sperren sind verworfen. Der Aufwand stand in keinem Verhältnis zu den Daten. Die frühere Datei `src/data/nutzer.json` und die Schnittstelle `api/bewertungen` gibt es nicht mehr. `serve.py` liefert nur noch die statischen Dateien aus.
