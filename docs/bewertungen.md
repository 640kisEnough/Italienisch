# Bewertungen der Lektionen

## Was

Auf jeder Lektion und auf der Übersicht gibt es eine Bewertung von 0 bis 10. 0 ist rot und heißt unsicher, 10 ist grün und heißt sicher. Die Zahl ist die eigene Einschätzung, wie gut die Lektion sitzt und wie oft sie wiederkehren soll. Die Übersicht kann die Lektionen nach dieser Zahl ordnen.

Es gibt vorerst einen Nutzer: NLM. Weitere Namen können später dazukommen. Eine Anmeldung mit Benutzerkonten gibt es nicht.

## Warum

Die Lektionen stehen auf GitHub Pages. Diese Seite liefert nur Dateien aus. Ein Schieberegler im Browser kann dort nichts zurückschreiben. Die Zahl bleibt deshalb bisher in diesem einen Browser. Auf dem Handy ist sie eine andere als am Rechner, und sie geht verloren, wenn die Seitendaten gelöscht werden.

Die Zahl soll unter dem Namen NLM an einem Ort liegen, den Handy und Rechner beide lesen. Schreiben darf nur NLM. Die Lektionen selbst bleiben öffentlich. Eine kostenpflichtige Datenbank ist dafür nicht vorgesehen.

## Wie

Die Lektionen bleiben auf GitHub Pages, unter der öffentlichen Adresse.

Die Bewertungen liegen als eine JSON-Datei bei Cloudflare, im kostenlosen Kontingent. Diese Datei steht nicht im öffentlichen Repository. Die Seite schickt keinen Namen mit. Gespeichert wird nur unter NLM. Jede Bewertung ist eine ganze Zahl von 0 bis 10 zur Lektion.

```json
{
  "aktuell": "NLM",
  "nutzer": {
    "NLM": {
      "bewertungen": {
        "al-bar": 7
      }
    }
  }
}
```

`aktuell` nennt den festen Namen. Unter `nutzer` ist Platz für weitere Namen. `bewertungen` ordnet jeder Lektion ihre Zahl zu.

### Zugang

Es gibt eine vereinbarte Frage. Die Antwort ist der geheime Schlüssel. Sie liegt nur als Geheimnis bei Cloudflare: nicht in der Seite, nicht im Repository und nicht im Chat.

Ein Gerät ist der Browser. Nach dem richtigen Satz bleibt dieses Gerät angemeldet und weist sich nicht erneut aus. Ein anderer Browser auf demselben Handy oder Rechner, oder gelöschte Seitendaten, ist ein neues Gerät und fragt einmal.

### Fehlversuche

Gezählt wird nur ein Fehlversuch, pro Gerät und pro Tag. Der richtige Satz zählt nicht mit. Ein bereits angemeldetes Gerät wird nicht gezählt.

Zwei Fehlversuche an einem Tag sperren dieses Gerät bis zum nächsten Tag.

Sechs Fehlversuche, egal über welchen Zeitraum, sperren dieses Gerät dauerhaft. Die Sperre gilt für den gespeicherten Eintrag. Gelöschte Seitendaten erscheinen als neues Gerät. Dort gelten die zwei Versuche pro Tag von vorn.
