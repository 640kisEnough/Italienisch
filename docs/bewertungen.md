# Bewertungen der Lektionen

## Was

Auf jeder Lektion und auf der Übersicht gibt es eine Bewertung von 0 bis 10. 0 ist rot und heißt unsicher, 10 ist grün und heißt sicher. Die Zahl ist die eigene Einschätzung, wie gut die Lektion sitzt und wie oft sie wiederkehren soll. Die Übersicht kann die Lektionen nach dieser Zahl ordnen.

Es gibt keine Konten und keinen Server. Die Bewertungen liegen im Browser des Geräts, auf dem man sie vergeben hat. Handy und Rechner haben jeweils ihre eigenen.

## Speichern

Jede Bewertung wird sofort im `localStorage` des Browsers gespeichert, unter dem Schlüssel `italienisch-bewertung`. Die Seite fragt beim Start `navigator.storage.persist()` an. Safari gewährt das nicht zuverlässig, deshalb gilt: Der Browser kann die Daten löschen, etwa nach längerer Nichtnutzung oder beim Löschen der Website-Daten.

## Sicherung

Unten auf der Übersicht gibt es den Bereich „Sicherung“:

- **Bewertungen sichern** lädt eine Datei `italienisch-bewertungen-JJJJ-MM-TT.json` herunter. Auf dem iPad landet sie in der App „Dateien“ oder in den Downloads.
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

Ein Abgleich über einen Server, ein Cloudflare-Worker, ein Zugangsschlüssel und Fehlversuchs-Sperren sind verworfen. Der Aufwand stand in keinem Verhältnis zu den Daten. Die frühere Datei `src/data/nutzer.json` und die Schnittstelle `api/bewertungen` gibt es nicht mehr. `serve.py` liefert nur noch die statischen Dateien aus.
