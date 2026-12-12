# Bewertungen speichern

Die Lektionen bleiben auf GitHub Pages, unter der öffentlichen Adresse. Die Bewertungen liegen als eine JSON-Datei bei Cloudflare, im kostenlosen Kontingent. Die Datei steht nicht im öffentlichen Repository. Eine Datenbank von Grok gibt es dafür nicht.

Dieselbe Zahl gilt auf jedem Gerät, das sich einmal angemeldet hat.

## Datei

Der aktuelle Nutzer heißt NLM. Unter `nutzer` ist Platz für weitere Namen. Eine eigene Anmeldung für mehrere Nutzer gibt es nicht. Die Seite schickt keinen Namen mit. Gespeichert wird nur unter NLM.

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

Jede Bewertung ist eine ganze Zahl von 0 bis 10 zur Lektion.

## Zugang

Es gibt eine vereinbarte Frage. Die Antwort ist der geheime Schlüssel. Sie liegt nur als Geheimnis bei Cloudflare: nicht in der Seite, nicht im Repository und nicht im Chat.

Ein Gerät ist der Browser. Nach dem richtigen Satz bleibt dieses Gerät angemeldet und weist sich nicht erneut aus. Ein anderer Browser auf demselben Handy oder Rechner, oder gelöschte Seitendaten, ist ein neues Gerät und fragt einmal.

## Fehlversuche

Gezählt wird nur ein Fehlversuch, pro Gerät und pro Tag. Der richtige Satz zählt nicht mit. Ein bereits angemeldetes Gerät wird nicht gezählt.

Zwei Fehlversuche an einem Tag sperren dieses Gerät bis zum nächsten Tag.

Sechs Fehlversuche, egal über welchen Zeitraum, sperren dieses Gerät dauerhaft. Die Sperre gilt für den gespeicherten Eintrag. Gelöschte Seitendaten erscheinen als neues Gerät. Dort gelten die zwei Versuche pro Tag von vorn.
