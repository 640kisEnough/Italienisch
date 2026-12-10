# Master-Prompt für Grok Build: Italian Language Islands

**Anwendung:** gesamten Text dieses Dokuments in Grok Build in einem frischen Arbeitsverzeichnis einfügen. Der HTML-Code am Ende gehört zum Prompt und ist der Design- und Funktionsprototyp.

---

# Projektauftrag

Du arbeitest in Grok Build an einem kleinen, langfristig pflegbaren Lernprojekt für Italienisch im Urlaub. Setze das Projekt in dieser Entwicklungsumgebung neu auf. Behandle dieses Briefing als vollständige Übergabe: Es gibt keinen weiteren Chat-Kontext, auf den du dich verlassen kannst.

Erstelle eine interaktive, responsive Website mit dem Arbeitstitel **Italian Language Islands**. Lege den Quellcode in einem **privaten GitHub-Repository im persönlichen GitHub-Account des angemeldeten Benutzers** ab. Die Website soll über eine dauerhafte URL aufrufbar werden, ohne versehentlich Repository oder Website öffentlich zu machen.

Verwende Grok Build als Entwicklungsumgebung. Prüfe zuerst den aktuellen Arbeitsordner, verfügbare Laufzeit und GitHub-Anmeldung. Skizziere kurz den Plan, setze die Umsetzung danach vollständig fort, soweit keine ausdrückliche Authentifizierung oder Datenschutzentscheidung fehlt. Verwende den angemeldeten GitHub-Zugang; bitte den Benutzer niemals, ein Passwort oder Personal Access Token in den Chat zu schreiben. Gib keine Tokens oder privaten Credentials aus und speichere sie nicht in Dateien.

## Wichtiger Unterschied: privates Repository und private Website

Repository-Sichtbarkeit und Website-Sichtbarkeit sind zwei getrennte Einstellungen. GitHub Pages kann Inhalte auch dann öffentlich im Internet ausliefern, wenn das Repository privat ist. Eine private GitHub-Pages-Website mit Zugriffskontrolle ist laut GitHub für Organisationen mit GitHub Enterprise Cloud vorgesehen; ein privates persönliches Repository allein macht die Pages-Website nicht privat.

Aktuelle offizielle Referenzen: [Grok Build](https://x.ai/build), [GitHub Pages: Publishing Source und Sichtbarkeit](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [privat veröffentlichte GitHub-Pages-Seiten](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites), [GitHub-Pläne](https://docs.github.com/en/get-started/learning-about-github/githubs-plans). Prüfe Plan- und Kontoeinschränkungen zur Laufzeit erneut.

Darum gilt:

1. Erstelle und verifiziere zuerst das **private** Repository, implementiere die Website, teste sie lokal und pushe den Code.
2. Prüfe vor der Veröffentlichung, ob die Website selbst privat erreichbar sein muss. Veröffentliche nicht automatisch auf einer öffentlichen URL und ändere niemals die Repository-Sichtbarkeit zu `public`.
3. Wenn der Benutzer ausdrücklich bestätigt, dass die Website öffentlich sein darf, obwohl der Quellcode privat bleibt, darfst du GitHub Pages verwenden.
4. Wenn auch die Website nur für den Benutzer erreichbar sein soll, verwende nur einen bereits authentifizierten Hosting-Anbieter mit Zugriffsschutz. Falls keiner verfügbar ist, erledige alle unabhängigen Arbeiten und halte vor einer öffentlichen Veröffentlichung an. Erkläre dann knapp die konkreten Optionen. Behaupte niemals, eine private GitHub-Website eingerichtet zu haben, wenn nur das Repository privat ist.

## Was „Language Islands“ in diesem Projekt bedeutet

Eine Language Island ist ein kurzer, vorbereiteter und persönlich brauchbarer Redebeitrag zu einem konkreten Thema, das in Gesprächen häufig vorkommt. Die Lernenden bauen ein kleines Portfolio solcher Themeninseln auf, zum Beispiel Café, Restaurant, Hotel, Transport, Einkaufen und nach dem Weg fragen.

Das Ziel ist ein schneller, sicher abrufbarer Einstieg ins Sprechen: wenige gut gewählte Sätze werden laut geübt und aus dem Gedächtnis abgerufen. Von diesen vertrauten Sätzen aus kann die lernende Person auf Rückfragen reagieren und die Insel später erweitern. Eine Insel ist ein Gerüst fürs Sprechen, keine Behauptung, dass auswendig gelernte Sätze allein Sprachbeherrschung ergeben.

### Unser vereinbartes Darstellungsformat

Bei jedem italienischen Satz oder Vokabeleintrag immer dieselbe Reihenfolge und klare Zeilenabstände verwenden:

1. **Italienisch**
2. **Aussprache** als praktische Lautstütze für deutschsprachige Anfänger; die betonte Silbe in GROSSBUCHSTABEN markieren
3. **Deutscher Text**
4. Nach einer Leerzeile nur falls hilfreich eine kurze Erläuterung zu Grammatik, Register, Gebrauch, Landeskunde oder Wortherkunft

Die italienische Zeile, die Aussprache und die deutsche Übersetzung sollen auf den ersten Blick voneinander unterscheidbar bleiben. Wortherkünfte nur aufnehmen, wenn sie verlässlich belegt und für das Merken nützlich sind. Keine volksetymologischen Vermutungen als Fakten darstellen. Bei nicht offensichtlicher Etymologie oder Kulturinformation eine vertrauenswürdige Quelle verlinken.

### Ablauf einer Lerneinheit

- Mit einer konkreten Urlaubssituation beginnen.
- Eine kleine zusammenhängende Auswahl unmittelbar verwendbarer Sätze zeigen.
- Zum aktiven Abruf auffordern: eine deutsche Bedeutung vorgeben, die Lernperson versucht den italienischen Satz selbst, danach sanft korrigieren.
- Korrekturen wieder im vereinbarten Format ausgeben.
- Die Sätze in einem kurzen Rollenspiel recyceln; nur dann Varianten ergänzen, wenn sie im Gespräch nützen.
- Das Niveau anfängerfreundlich halten. Für die Website keine Accounts, Datenbank oder unnötige Infrastruktur hinzufügen.

## Ausgangspunkt und bereits vereinbarte Inhalte

Das Projekt steht noch am Anfang. Es gab eine gestalterische Musterseite **„Al bar“** und einen HTML-Prototyp mit grüner, cremefarbener und terrakottafarbener Gestaltung. Die interaktiven Funktionen waren im vorherigen HTML-Vorschaulink tot. Der Quellcode war syntaktisch gültig, aber die Funktionen wurden im tatsächlichen Zielbrowser nicht live bestätigt. Deshalb behandle den folgenden Code als Startpunkt, nicht als nachgewiesene fertige Umsetzung. Implementiere die Interaktionen in der neuen Umgebung korrekt und prüfe sie im echten lokalen Browser sowie nach dem Deployment, soweit der Zugriff es zulässt.

### Erste Insel: Al bar

Diese vier Sätze bilden den ersten Mini-Dialog:

**Buongiorno! Un tavolo per due, per favore.**  
*buon-DJOR-no! un TA-vo-lo per DU-e, per fa-VO-re*  
Guten Tag! Einen Tisch für zwei, bitte.

**Vorrei un caffè e un cornetto.**  
*vor-REI un kaf-FE e un kor-NET-to*  
Ich hätte gern einen Espresso und ein Cornetto.

**Che cosa mi consiglia?**  
*ke KOH-sa mi kon-SIL-ya*  
Was empfehlen Sie mir?

**Il conto, per favore.**  
*il KON-to, per fa-VO-re*  
Die Rechnung, bitte.

Nützliche Notizen:

- *Vorrei* ist die höfliche Konditionalform von *volere* („wollen/möchten“) und entspricht beim Bestellen etwa „Ich hätte gern“.
- Im italienischen Alltag meint *un caffè* beim Bestellen meist einen Espresso.
- *il conto → i conti*, *il tavolo → i tavoli*, *il cornetto → i cornetti*. *il caffè → i caffè* bleibt in der Schreibweise gleich.
- Relevante Wortherkünfte: *tavolo* ist von *tavola* abgeleitet; beide gehen auf lateinisch *tabula* zurück. *caffè* kam über türkisch *kahve* aus arabisch *qahwa*. *cornetto* ist ein Diminutiv zu *corno* („Horn“). *conto* geht auf spätlateinisch *computus* („Berechnung“) zurück. Diese Hinweise mit Treccani belegen und an den passenden Wort-Popups verlinken.

### Grammatikpanel

Führe *volere* als Konditional-Präsens für höfliche Wünsche kompakt auf. In der Website die italienische Form, eine deutsche Aussprachehilfe und die deutsche Bedeutung zeigen:

| Person | Italienisch | Aussprache | Deutsch |
|---|---|---|---|
| ich | vorrei | vor-REI | ich hätte gern / möchte |
| du | vorresti | vor-RES-ti | du hättest gern |
| er / sie / höflich Lei | vorrebbe | vor-REB-be | er/sie hätte gern; Sie hätten gern |
| wir | vorremmo | vor-REM-mo | wir hätten gern |
| ihr | vorreste | vor-RES-te | ihr hättet gern |
| sie | vorrebbero | vor-REB-be-ro | sie hätten gern |

Ergänze bei Nomen nur die für diese Insel nützlichen Formen: Artikel, grammatisches Geschlecht sowie Singular/Plural. Keine vollständige Grammatiklektion auf eine einzelne Seite packen.

## Website-Funktionen

### 1. Vorlesen pro Satz

Neben jedem italienischen Beispielsatz eine eigene Vorlese-Schaltfläche. Nutze die Web Speech API (`speechSynthesis` und `SpeechSynthesisUtterance`) mit `lang = "it-IT"`; wenn verfügbar, eine italienische Stimme bevorzugen. Beim Klick den vollständigen italienischen Satz sprechen, nicht die Aussprachehilfe oder Übersetzung. Eine laufende Wiedergabe beenden, bevor eine andere startet. Wenn Browser oder Gerät keine italienische Stimme bereitstellen, eine klare, freundliche Meldung zeigen. Keine externe Audio-API einbauen.

### 2. Deutsche Übersetzungen aus- und einblenden

Ein gut sichtbarer, zugänglicher Umschalter für die deutschen Übersetzungen. Standardmäßig sind sie sichtbar. Der Button muss Zustand und Beschriftung korrekt ändern (`aria-pressed` oder gleichwertig). Italienisch und Aussprache bleiben stets sichtbar.

### 3. Wortnotizen per Klick

Jedes italienische Wort in den Beispielsätzen und wichtigen Vokabeln soll per Maus und Tastatur anklickbar sein. Öffne einen zugänglichen Dialog oder ein Popover mit:

- italienischem Wort bzw. Wortform
- Aussprache
- deutscher Bedeutung im jeweiligen Satzkontext
- passender grammatischer Rolle oder Form
- falls hilfreich, Herkunft, Merkhilfe oder Reisegebrauch
- Quelllink bei nicht offensichtlicher Etymologie

Dialog mit Escape und einer sichtbaren Schließen-Schaltfläche schließen; Fokus sinnvoll verwalten und danach zum aufrufenden Wort zurückgeben. Klickelemente als echte Buttons mit verständlichen Beschriftungen umsetzen, nicht nur als dekorative Textspans.

### 4. Sprachinsel-Aufbau

Die erste Seite ist **Al bar**. Eine klare Navigation oder ein leicht erweiterbarer Datenaufbau soll später weitere Themeninseln ermöglichen. Für jede Insel sind vorgesehen: Situationstitel, kurze Phrase-Sammlung, Aussprache, Übersetzung, optionale Kontextnotizen, eine kompakte Grammatikübersicht und separate Schlüsselvokabeln mit kleinen passenden SVG-Illustrationen.

Weitere mögliche Inseln: im Restaurant bestellen, im Hotel einchecken, Fahrkarten und Verkehr, Wegbeschreibung, einkaufen und um Hilfe bitten. Implementiere zunächst nur die erste Café-Insel vollständig; erzeuge keine leeren oder erfundenen Inhalte für die Folgeseiten.

## Gestaltungsrichtung

Verwende den folgenden vorhandenen Look als Ausgangspunkt und verbessere ihn nur, wenn Bedienbarkeit oder Lesbarkeit davon profitieren:

- ruhige, redaktionell wirkende Seite statt generischer Dashboard-Kacheln
- dunkles Waldgrün `#153c3a` für den Kopfbereich und den Kontextstreifen
- Grüntöne `#23635b` und Mint `#e6f0ea` für Akzente und Grammatikpanel
- warmes Creme `#f8f5ee` als Hintergrund, Weiß für Satzkarten
- Terrakotta `#c96f4a` für wichtige Aktionen und Nummernakzente
- Gold `#e8b86d` als kleiner dekorativer Akzent
- klare Typografie, großzügige Abstände, abgerundete Karten, kurze Zeilen
- Satzkarten mit Italienisch prominent, darunter Aussprache und Deutsch; Vorlese-Button rechts
- unten ein Grammatikpanel und ein separates Vokabularpanel mit kleinen selbst gezeichneten SVG-Icons
- auf Mobilgeräten einspaltig und ohne horizontales Scrollen
- Body-Text mindestens 16 px, Buttons ausreichend groß, sichtbarer Tastaturfokus
- keine externen Schriftarten, Bild-CDNs oder anderen unnötigen Drittanbieterabhängigkeiten

## Technischer Aufbau und Arbeitsweise

Erstelle eine einfache statische Website mit semantischem HTML, CSS und JavaScript. Keine Backend- oder Kontenfunktionen für die erste Version. Nutze eine verständliche, wartbare Dateistruktur, zum Beispiel:

- `index.html`
- `styles.css`
- `src/main.js`
- `src/data/islands.js`
- `README.md`
- `.github/workflows/pages.yml` nur, wenn eine Veröffentlichung als GitHub Pages ausdrücklich freigegeben und privacy-konform ist

Die mitgelieferte HTML-Datei darf als Referenz für Struktur, Farben, Interaktionen und Wortdaten dienen. Refaktoriere sie bei Bedarf in Dateien, ohne die vereinbarten Funktionen zu verlieren. Vermeide absolute Pfade, damit die Seite unter einer GitHub-Pages-Projekt-URL funktioniert.

Schreibe in die README die Projektidee, die Language-Islands-Lernschritte, die Datenstruktur zum Hinzufügen neuer Themen, die lokale Startanleitung, die Quellenhinweise, den GitHub- und Website-Status sowie den Unterschied zwischen Repo- und Website-Privatsphäre. Halte die README knapp genug, um im Alltag benutzbar zu bleiben.

## GitHub und Veröffentlichung

1. Prüfe `git status`, `gh auth status` und den angemeldeten GitHub-Owner. Keine Tokens ausgeben.
2. Erstelle unter dem authentifizierten persönlichen Account ein Repository namens `italian-language-islands` mit Sichtbarkeit `private`. Falls es bereits existiert, prüfe, ob es wirklich dieses Projekt ist; überschreibe kein fremdes oder vorhandenes Repository stillschweigend.
3. Initialisiere `main`, füge den GitHub-Remote `origin` hinzu, commite den Startstand und pushe.
4. Verifiziere nach dem Push explizit `visibility = private` und den richtigen Owner. Im Ergebnis die Repository-URL nennen.
5. Richte eine lokale Vorschau ein und prüfe sie dort. Nutze nicht nur eine isolierte HTML-Codevorschau, weil diese Inline-JavaScript blockieren kann.
6. Vor dem Deployment die oben stehende Privatsphäre-Regel anwenden. Wenn eine öffentliche Website noch nicht ausdrücklich erlaubt ist, nicht veröffentlichen; das private Repo und die lokale Website trotzdem fertigstellen.

## Prüfliste vor Abschluss

Führe die verfügbaren Checks aus und prüfe die Website tatsächlich im Browser. Behaupte nichts als getestet, wenn es nicht getestet wurde.

- Deutsche Übersetzungen lassen sich aus- und wieder einblenden; Italienisch und Aussprache bleiben stehen.
- Jede Satz-Vorlese-Schaltfläche spricht nur ihren Satz in Italienisch, soweit die Browserstimme verfügbar ist.
- Ein Klick auf jedes italienische Wort öffnet den richtigen Eintrag; Escape und Schließen funktionieren.
- Wortnotizen zeigen die richtige Bedeutung im Kontext und sinnvolle Grammatik-/Herkunftshinweise.
- Alle Controls funktionieren per Tastatur und haben sichtbaren Fokus.
- Layout bei schmaler mobiler und breiter Desktop-Breite prüfen.
- Italienische Akzente und Aussprache sorgfältig kontrollieren.
- Tatsächliche veröffentlichte URL prüfen, falls eine Veröffentlichung freigegeben wurde. Private Inhalte nicht öffentlich exponieren.
- Keine Secrets oder persönlichen Zugangsdaten im Repository.

## Lieferumfang

Am Ende soll vorhanden sein:

1. eine funktionsfähige erste Sprachinsel **Al bar**
2. gut strukturierter und dokumentierter Quellcode
3. ein verifiziertes privates GitHub-Repository im Account des Benutzers
4. eine lokale Vorschau; zusätzlich eine Website-URL nur dann, wenn ihr tatsächlicher Zugriffsschutz geklärt und die Veröffentlichung freigegeben ist
5. eine kurze Abschlussmeldung mit Repo-URL, Sichtbarkeit, getesteten Funktionen und ehrlicher Aussage, was beim Hosting noch offen ist

Wenn du an einer Berechtigung, Anmeldung oder Privacy-Entscheidung nicht vorbeikommst, erledige vorher alle unabhängigen Schritte und frage nur nach genau der fehlenden Aktion. Lass das Repository niemals öffentlich werden, um eine Veröffentlichung zu erzwingen.

## Design- und Funktionsprototyp

Nutze den folgenden vorhandenen Ein-Datei-Prototyp als Ausgangspunkt für Look, Text und Verhalten. Er darf in eine besser wartbare Projektstruktur refaktoriert werden. Behebe dabei mögliche Integrationsprobleme und prüfe die Funktionen in Grok Builds tatsächlicher Vorschau bzw. auf der tatsächlich veröffentlichten Website.

```html
<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#153c3a">
<title>Al bar — Italienisch für den Urlaub</title>
<style>
:root{--ink:#1f302f;--muted:#60736f;--green:#23635b;--deep:#153c3a;--mint:#e6f0ea;--paper:#f8f5ee;--terracotta:#c96f4a;--gold:#e8b86d;--line:#d9e2dc;--white:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}button{font:inherit;color:inherit}a{color:var(--green)}.shell{max-width:1120px;margin:0 auto;padding:24px clamp(16px,4vw,48px) 48px}
.hero{position:relative;overflow:hidden;border-radius:22px;background:var(--deep);color:white;padding:28px clamp(24px,5vw,56px) 34px;min-height:180px}.eyebrow{font-size:.77rem;letter-spacing:.13em;text-transform:uppercase;color:#b9d7cc;font-weight:750}.hero h1{font-size:clamp(2.4rem,6vw,4rem);line-height:1;margin:18px 0 10px}.hero p{margin:0;color:#dceae4;font-size:1.04rem}.sun{position:absolute;right:9%;top:30px;width:62px;height:62px;background:var(--gold);border-radius:50%;box-shadow:inset 0 0 0 17px rgba(255,255,255,.82)}
.toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:22px 0 14px;flex-wrap:wrap}.section-label{color:var(--green);font-size:.76rem;letter-spacing:.12em;text-transform:uppercase;font-weight:800}.hint{color:var(--muted);font-size:.9rem}.toggle{border:0;border-radius:999px;background:var(--terracotta);color:white;padding:11px 17px;font-weight:750;cursor:pointer}.toggle:hover,.listen:hover{filter:brightness(.94)}.phrases{display:grid;gap:12px}.phrase{position:relative;display:grid;grid-template-columns:42px minmax(0,1fr) 44px;align-items:center;gap:14px;background:white;border:1px solid var(--line);border-radius:16px;padding:17px 18px;box-shadow:0 2px 8px #183a3510}.num{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--green);color:white;font-weight:800;font-size:.86rem}.phrase:last-child .num{background:var(--terracotta)}.it{font-size:clamp(1.05rem,2.4vw,1.3rem);font-weight:750;line-height:1.35}.pron{color:var(--green);font-style:italic;font-size:.93rem;margin-top:3px}.translation{color:var(--muted);margin-top:3px}.translations-hidden .translation{display:none}.listen{width:42px;height:42px;border:1px solid var(--line);border-radius:50%;background:var(--mint);color:var(--green);cursor:pointer;font-size:1.13rem}.listen[aria-pressed="true"]{background:var(--green);color:white}.word{display:inline;padding:0;border:0;border-bottom:1px dotted #8ea9a2;background:none;font-weight:inherit;line-height:inherit;cursor:pointer;border-radius:2px}.word:hover,.word:focus-visible{color:var(--terracotta);outline:2px solid #e8b86d80;outline-offset:2px}.lower{display:grid;grid-template-columns:minmax(260px,.9fr) minmax(340px,1.1fr);gap:16px;margin-top:22px}.panel{border-radius:18px;padding:22px;background:var(--mint)}.panel.white{background:white;border:1px solid var(--line)}.panel h2{margin:0 0 4px;color:var(--green);font-size:.8rem;letter-spacing:.1em;text-transform:uppercase}.panel h3{margin:8px 0 3px;font-size:1.1rem}.subtle{font-size:.88rem;color:var(--muted);margin:0 0 14px}.forms{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px 8px}.form{padding:7px 8px;border-radius:8px;background:#ffffffa8;font-size:.88rem}.form .it{font-size:1rem}.form .pron{font-size:.76rem}.noun-note{margin-top:15px;padding-top:12px;border-top:1px solid var(--line);font-size:.83rem;color:var(--muted)}.vocab{display:grid;grid-template-columns:1fr 1fr;gap:10px}.vocab-card{position:relative;min-height:116px;border:1px solid var(--line);border-radius:13px;padding:13px 12px 12px 51px;background:var(--paper)}.icon{position:absolute;left:13px;top:17px;width:28px;height:28px;color:var(--green)}.vocab-card .it{font-size:1.02rem}.vocab-card .pron{font-size:.8rem}.vocab-card .meaning{color:var(--muted);font-size:.86rem}.vocab-card .plural{color:var(--muted);font-size:.79rem;margin-top:4px}.etymology{margin-top:20px;padding:13px 17px;border-radius:12px;background:var(--deep);color:white;font-size:.9rem}.etymology strong{color:#b9d7cc;margin-right:8px}.sources{font-size:.76rem;color:var(--muted);margin:10px 0 0}.foot{display:flex;justify-content:space-between;gap:12px;margin-top:17px;font-size:.78rem;color:var(--muted)}dialog{width:min(440px,calc(100% - 32px));border:0;border-radius:18px;padding:0;box-shadow:0 22px 70px #102e2a55;color:var(--ink)}dialog::backdrop{background:#102e2a88;backdrop-filter:blur(3px)}.pop-head{display:flex;justify-content:space-between;align-items:start;gap:14px;padding:20px 22px 12px;background:var(--mint)}.pop-head h2{margin:0;font-size:1.45rem}.close{border:0;background:transparent;font-size:1.45rem;cursor:pointer;line-height:1}.pop-body{padding:15px 22px 22px}.pop-body p{margin:7px 0}.pop-pron{color:var(--green);font-style:italic}.pop-meaning{font-size:1.05rem}.pop-extra{color:var(--muted)}.source-link{display:inline-block;margin-top:6px;font-size:.87rem}.live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}@media(max-width:760px){.lower{grid-template-columns:1fr}.sun{right:7%;width:48px;height:48px}.phrase{grid-template-columns:34px minmax(0,1fr) 40px;gap:9px;padding:14px 12px}.num{width:30px;height:30px}.listen{width:38px;height:38px}.vocab{grid-template-columns:1fr 1fr}}@media(max-width:430px){.vocab{grid-template-columns:1fr}.form{padding:7px 5px;font-size:.8rem}.forms{gap:5px}.foot{display:block}.foot span{display:block;margin-top:4px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
</style>
</head>
<body>
<main class="shell" id="page">
<header class="hero"><div class="eyebrow">Italiano per il viaggio · 01</div><h1>Al bar</h1><p>Eine Sprachinsel zum Bestellen von Espresso und Gebäck</p><div class="sun" aria-hidden="true"></div></header>
<div class="toolbar"><div><div class="section-label">Dein Mini-Dialog</div><div class="hint">Langsam laut lesen · dann aus dem Gedächtnis</div></div><button class="toggle" id="translationToggle" type="button" aria-pressed="false">Deutsche Übersetzung ausblenden</button></div>
<section class="phrases" aria-label="Sätze für den Cafébesuch">
<article class="phrase"><div class="num">1</div><div><div class="it sentence" lang="it">Buongiorno! Un tavolo per due, per favore.</div><div class="pron">buon-DJOR-no! un TA-vo-lo per DU-e, per fa-VO-re</div><div class="translation">Guten Tag! Einen Tisch für zwei, bitte.</div></div><button class="listen" type="button" data-speak="Buongiorno! Un tavolo per due, per favore." aria-label="Satz 1 auf Italienisch vorlesen" title="Vorlesen">▶</button></article>
<article class="phrase"><div class="num">2</div><div><div class="it sentence" lang="it">Vorrei un caffè e un cornetto.</div><div class="pron">vor-REI un kaf-FE e un kor-NET-to</div><div class="translation">Ich hätte gern einen Espresso und ein Cornetto.</div></div><button class="listen" type="button" data-speak="Vorrei un caffè e un cornetto." aria-label="Satz 2 auf Italienisch vorlesen" title="Vorlesen">▶</button></article>
<article class="phrase"><div class="num">3</div><div><div class="it sentence" lang="it">Che cosa mi consiglia?</div><div class="pron">ke KOH-sa mi kon-SIL-ya</div><div class="translation">Was empfehlen Sie mir?</div></div><button class="listen" type="button" data-speak="Che cosa mi consiglia?" aria-label="Satz 3 auf Italienisch vorlesen" title="Vorlesen">▶</button></article>
<article class="phrase"><div class="num">4</div><div><div class="it sentence" lang="it">Il conto, per favore.</div><div class="pron">il KON-to, per fa-VO-re</div><div class="translation">Die Rechnung, bitte.</div></div><button class="listen" type="button" data-speak="Il conto, per favore." aria-label="Satz 4 auf Italienisch vorlesen" title="Vorlesen">▶</button></article>
</section>
<section class="lower">
<article class="panel"><h2>Formen zum Mitnehmen</h2><h3><span lang="it">volere</span> · möchten / wollen</h3><p class="subtle"><span lang="it">Vorrei</span> = ich hätte gern (höfliche Bitte)</p><div class="forms">
<div class="form">ich<br><strong class="it" lang="it">vorrei</strong><div class="pron">vor-REI</div></div><div class="form">du<br><strong class="it" lang="it">vorresti</strong><div class="pron">vor-RES-ti</div></div><div class="form">er / sie<br><strong class="it" lang="it">vorrebbe</strong><div class="pron">vor-REB-be</div></div><div class="form">wir<br><strong class="it" lang="it">vorremmo</strong><div class="pron">vor-REM-mo</div></div><div class="form">ihr<br><strong class="it" lang="it">vorreste</strong><div class="pron">vor-RES-te</div></div><div class="form">sie<br><strong class="it" lang="it">vorrebbero</strong><div class="pron">vor-REB-be-ro</div></div></div><div class="noun-note"><strong>Nomen:</strong> <span lang="it">il conto → i conti</span> · <span lang="it">il tavolo → i tavoli</span><br><span lang="it">caffè</span> bleibt im Plural gleich; <span lang="it">cornetto → cornetti</span>.</div></article>
<article class="panel white"><h2>Parole chiave</h2><div class="vocab">
<div class="vocab-card"><svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="10" width="25" height="8" rx="2" fill="#d6a36b" stroke="currentColor" stroke-width="1.5"/><path d="M8 18 6 29M24 18l2 11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="it vocab-word" lang="it">il tavolo</div><div class="pron">il TA-vo-lo</div><div class="meaning">der Tisch · Plural: <span lang="it">i tavoli</span></div></div>
<div class="vocab-card"><svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="12" ry="10" fill="#9a6145" stroke="currentColor" stroke-width="1.5"/><path d="M9 22c8-2 7-10 15-12" fill="none" stroke="#f3d8b5" stroke-width="2"/></svg><div class="it vocab-word" lang="it">il caffè</div><div class="pron">il kaf-FE</div><div class="meaning">der Espresso / Kaffee · Plural: <span lang="it">i caffè</span></div></div>
<div class="vocab-card"><svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 25C6 10 18 4 29 6c1 10-7 19-26 19Z" fill="#e6b77d" stroke="currentColor" stroke-width="1.5"/><path d="m9 22 13-12" stroke="#c96f4a" stroke-width="1.5"/></svg><div class="it vocab-word" lang="it">il cornetto</div><div class="pron">il kor-NET-to</div><div class="meaning">das Hörnchen · Plural: <span lang="it">i cornetti</span></div></div>
<div class="vocab-card"><svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="8" width="21" height="17" rx="4" fill="#e6f0ea" stroke="currentColor" stroke-width="1.5"/><path d="M24 12h3a4 4 0 0 1 0 9h-3M7 5V2m6 3V1m6 4V2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="it vocab-word" lang="it">il conto</div><div class="pron">il KON-to</div><div class="meaning">die Rechnung · Plural: <span lang="it">i conti</span></div></div>
</div></article>
</section>
<aside class="etymology"><strong>KONTEXT</strong> In Italien bedeutet <span lang="it">un caffè</span> im Alltag meist einen Espresso.</aside>
<p class="sources">Wortherkünfte: <a href="https://www.treccani.it/vocabolario/tavolo/" target="_blank" rel="noreferrer">tavolo</a>, <a href="https://www.treccani.it/vocabolario/caffe/" target="_blank" rel="noreferrer">caffè</a>, <a href="https://www.treccani.it/vocabolario/cornetto/" target="_blank" rel="noreferrer">cornetto</a>, <a href="https://www.treccani.it/vocabolario/conto/" target="_blank" rel="noreferrer">conto</a> · Treccani, Vocabolario online.</p>
<footer class="foot"><span>Aussprache als deutsche Lautstütze; Betonung in GROSSBUCHSTABEN.</span><span>Buona ordinazione!</span></footer>
</main>
<dialog id="wordDialog" aria-labelledby="wordTitle"><div class="pop-head"><div><div class="section-label">Wortnotiz</div><h2 id="wordTitle" lang="it"></h2></div><button class="close" type="button" aria-label="Schließen">×</button></div><div class="pop-body"><p class="pop-pron" id="wordPron"></p><p class="pop-meaning" id="wordMeaning"></p><p class="pop-extra" id="wordExtra"></p><a class="source-link" id="wordSource" target="_blank" rel="noreferrer" hidden>Wortherkunft bei Treccani ↗</a></div></dialog>
<div class="live" id="liveStatus" aria-live="polite"></div>
<script>
const notes={
 buongiorno:{pron:"buon-DJOR-no",meaning:"Guten Morgen / Guten Tag.",extra:"Zusammengesetzt aus buon(o) („gut“) und giorno („Tag“). Als Gruß tagsüber üblich.",source:""},
 un:{pron:"un",meaning:"ein; unbestimmter Artikel, männlich Singular.",extra:"Vor einem männlichen Nomen, z. B. un tavolo oder un caffè.",source:""},
 tavolo:{pron:"TA-vo-lo",meaning:"der Tisch · Plural: i tavoli",extra:"Tavolo ist vom verwandten tavola abgeleitet; beide gehen auf lateinisch tabula („Brett, Tafel“) zurück.",source:"https://www.treccani.it/vocabolario/tavolo/"},
 per:{pron:"per",meaning:"für; durch.",extra:"Hier gibt es die Anzahl an: per due = für zwei.",source:""},
 due:{pron:"DU-e",meaning:"zwei.",extra:"Eine sehr häufige Zahl; aus lateinisch duo.",source:""},
 favore:{pron:"fa-VO-re",meaning:"der Gefallen; die Freundlichkeit.",extra:"Per favore heißt wörtlich etwa „aus Freundlichkeit“ und entspricht „bitte“.",source:""},
 vorrei:{pron:"vor-REI",meaning:"ich hätte gern; ich möchte.",extra:"Höfliche Form von volere („wollen/möchten“), wörtlich etwa „ich würde wollen“.",source:""},
 caffè:{pron:"kaf-FE",meaning:"der Kaffee; beim Bestellen meist ein Espresso.",extra:"Über türkisch kahve aus arabisch qahwa. Der Akzent zeigt die Betonung auf der letzten Silbe.",source:"https://www.treccani.it/vocabolario/caffe/"},
 e:{pron:"e",meaning:"und.",extra:"Vor einem folgenden Vokal wird e nicht verändert: caffè e un cornetto.",source:""},
 cornetto:{pron:"kor-NET-to",meaning:"das Hörnchen, ein süßes Gebäck.",extra:"Verkleinerungsform von corno („Horn“); der Name erinnert an die gebogene Form. Doppel-t deutlich sprechen.",source:"https://www.treccani.it/vocabolario/cornetto/"},
 che:{pron:"ke",meaning:"was; welcher / welche.",extra:"In che cosa mi consiglia? bildet che cosa zusammen die Frage „was?“.",source:""},
 cosa:{pron:"KOH-sa",meaning:"die Sache; was.",extra:"Che cosa heißt zusammen „was“.",source:""},
 mi:{pron:"mi",meaning:"mir.",extra:"Unbetontes Objektpronomen; steht hier vor dem Verb: mi consiglia = empfehlen Sie mir.",source:""},
 consiglia:{pron:"kon-SIL-ya",meaning:"empfehlen Sie.",extra:"Form von consigliare („empfehlen“), höfliche Anrede mit Lei.",source:""},
 volere:{pron:"vo-LE-re",meaning:"wollen; möchten.",extra:"Unregelmäßiges Verb; vorrei ist seine höfliche Konditionalform.",source:""},
 vorresti:{pron:"vor-RES-ti",meaning:"du hättest gern.",extra:"Konditionalform von volere.",source:""},
 vorrebbe:{pron:"vor-REB-be",meaning:"er/sie hätte gern.",extra:"Konditionalform von volere; auch höfliche Form für Lei.",source:""},
 vorremmo:{pron:"vor-REM-mo",meaning:"wir hätten gern.",extra:"Konditionalform von volere.",source:""},
 vorreste:{pron:"vor-RES-te",meaning:"ihr hättet gern.",extra:"Konditionalform von volere.",source:""},
 vorrebbero:{pron:"vor-REB-be-ro",meaning:"sie hätten gern.",extra:"Konditionalform von volere.",source:""},
 i:{pron:"i",meaning:"die; bestimmter Artikel, männlich Plural.",extra:"Steht hier vor männlichen Nomen im Plural: i tavoli, i conti.",source:""},
 tavoli:{pron:"TA-vo-li",meaning:"die Tische.",extra:"Plural von tavolo.",source:"https://www.treccani.it/vocabolario/tavolo/"},
 conti:{pron:"KON-ti",meaning:"die Rechnungen; die Beträge.",extra:"Plural von conto.",source:"https://www.treccani.it/vocabolario/conto/"},
 cornetti:{pron:"kor-NET-ti",meaning:"die Hörnchen.",extra:"Plural von cornetto.",source:"https://www.treccani.it/vocabolario/cornetto/"},
 il:{pron:"il",meaning:"der; bestimmter Artikel, männlich Singular.",extra:"Der Artikel passt zum grammatischen Geschlecht des Nomens: il conto.",source:""},
 conto:{pron:"KON-to",meaning:"die Rechnung; der Betrag.",extra:"Aus spätlateinisch computus („Berechnung“). Die Wortfamilie hilft beim Merken: ein conto ist ursprünglich etwas, das berechnet wird.",source:"https://www.treccani.it/vocabolario/conto/"}
};
function normalize(w){return w.toLocaleLowerCase('it-IT').replace(/[’']/g,"'")}
function makeClickable(el){const text=el.textContent;const re=/[\p{L}]+(?:['’][\p{L}]+)*/gu;let last=0;let html='';for(const m of text.matchAll(re)){html+=escapeHtml(text.slice(last,m.index));const word=m[0];html+=`<button class="word" type="button" data-word="${escapeAttr(word)}" aria-label="Wortnotiz: ${escapeAttr(word)}">${escapeHtml(word)}</button>`;last=m.index+word.length}html+=escapeHtml(text.slice(last));el.innerHTML=html}
function escapeHtml(s){return s.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}function escapeAttr(s){return escapeHtml(s)}
document.querySelectorAll('#page [lang="it"]').forEach(makeClickable);
const dlg=document.getElementById('wordDialog');document.addEventListener('click',e=>{const b=e.target.closest('.word');if(!b)return;const w=b.dataset.word;const info=notes[normalize(w)]||{pron:'',meaning:'Schau dir das Wort im Satz an.',extra:'Für dieses Wort gibt es hier keine zusätzliche Notiz.',source:''};document.getElementById('wordTitle').textContent=w;document.getElementById('wordPron').textContent=info.pron?'Aussprache: '+info.pron:'';document.getElementById('wordMeaning').textContent=info.meaning;document.getElementById('wordExtra').textContent=info.extra;const a=document.getElementById('wordSource');if(info.source){a.href=info.source;a.hidden=false}else{a.hidden=true;a.removeAttribute('href')}dlg.showModal()});
dlg.querySelector('.close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const page=document.getElementById('page'),toggle=document.getElementById('translationToggle');toggle.addEventListener('click',()=>{const hide=!page.classList.contains('translations-hidden');page.classList.toggle('translations-hidden',hide);toggle.setAttribute('aria-pressed',String(hide));toggle.textContent=hide?'Deutsche Übersetzung einblenden':'Deutsche Übersetzung ausblenden'});
const live=document.getElementById('liveStatus');document.querySelectorAll('[data-speak]').forEach(btn=>btn.addEventListener('click',()=>{if(!('speechSynthesis'in window)){live.textContent='Vorlesen wird von diesem Browser nicht unterstützt.';return}speechSynthesis.cancel();document.querySelectorAll('.listen').forEach(b=>b.setAttribute('aria-pressed','false'));const u=new SpeechSynthesisUtterance(btn.dataset.speak);u.lang='it-IT';const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('it'));if(voice)u.voice=voice;btn.setAttribute('aria-pressed','true');u.onend=()=>btn.setAttribute('aria-pressed','false');u.onerror=()=>{btn.setAttribute('aria-pressed','false');live.textContent='Die Vorlesestimme ist auf diesem Gerät nicht verfügbar.'};speechSynthesis.speak(u)}));
</script>
</body>
</html>

```
