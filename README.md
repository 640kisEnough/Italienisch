# Italian Language Islands

Kleine, statische Lernseite für Italienisch im Urlaub. Eine **Sprachinsel** ist ein kurzer, vorbereiteter Redebeitrag zu einem konkreten Gesprächsanlass: wenige Sätze laut sprechen, aus dem Gedächtnis abrufen, danach auf Rückfragen reagieren.

Die erste Insel ist **Al bar** (Espresso und Gebäck bestellen).

## Lernschritte

1. Mit der konkreten Situation anfangen.
2. Den Mini-Dialog langsam laut lesen. Die Aussprachezeile ist eine deutsche Lautstütze; GROSSBUCHSTABEN markieren die betonte Silbe.
3. Die deutsche Übersetzung ausblenden und die italienischen Sätze aus dem Gedächtnis sagen.
4. Auf ein Wort tippen, wenn Artikel, Form oder Herkunft unklar sind.
5. Dieselben Sätze in einem kurzen Rollenspiel noch einmal verwenden. Neue Varianten nur ergänzen, wenn das Gespräch sie braucht.

Italienisch und Aussprache bleiben immer sichtbar. Die Seite speichert nichts und hat kein Konto.

## Neue Insel hinzufügen

Alles Inhaltliche steht in `src/data/islands.js`.

1. Ein Objekt in `islands` anlegen: `id`, `href`, `ready: true`, Titel, Sätze (`italian`, `pronunciation`, `german`), Grammatik, Vokabeln, Kontext, Quellen.
2. Jede vorkommende italienische Wortform in `wordNotes` eintragen: `pronunciation`, `meaning`, `grammar`, optional `note` und `source`.
3. Eine HTML-Datei wie `index.html` anlegen und `data-island` auf die neue `id` setzen. Styles und Skript bleiben dieselben relativen Pfade.
4. `href` der Insel auf diese Datei zeigen lassen. Nur Einträge mit `ready: true` erscheinen in der Navigation.

Keine leeren Platzhalterinseln anlegen. Wortherkünfte nur mit belegter Quelle, hier Treccani.

## Lokal starten

Die Seite ist ein ES-Modul und braucht einen kleinen Webserver. `file://` blockiert das Skript. Unter Windows liefert `python -m http.server` `.js` oft als `text/plain` aus; der Browser lädt die Seite dann ohne Sätze. `serve.py` setzt den passenden Typ.

```powershell
python serve.py
```

Dann [http://127.0.0.1:8765/](http://127.0.0.1:8765/) öffnen.

Vorlesen nutzt die Web Speech API im Browser (`it-IT`). Ohne installierte italienische Stimme erscheint ein Hinweis; es wird keine externe Audio-API aufgerufen. Unter Windows liegt eine italienische Stimme oft erst nach dem Sprachpaket „Italienisch“ bereit.

## Quellen

Wortherkünfte von *tavolo*, *caffè*, *cornetto* und *conto* sind mit dem [Treccani Vocabolario](https://www.treccani.it/vocabolario/) verknüpft. Die Aussprachehilfen sind didaktische Lautstützen für Deutschsprachige, keine IPA-Umschrift.

## GitHub und Website

| | |
|---|---|
| Repository | https://github.com/640kisEnough/italian-language-islands |
| Sichtbarkeit des Repository | privat |
| Website | keine öffentliche URL |

Ein privates Repository macht eine GitHub-Pages-Website nicht privat. Pages kann den Seiteninhalt öffentlich ausliefern. Eine zugangsbeschränkte private Pages-Website ist für persönliche Konten nicht der vorgesehene Weg. Deshalb bleibt die Website unveröffentlicht, bis ausdrücklich feststeht, dass eine öffentliche Adresse in Ordnung ist.
