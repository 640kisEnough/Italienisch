const reloadStamp = new URL(import.meta.url).searchParams.get("neu");
const contentUrl = new URL("./data/inhalt.json", import.meta.url);
if (reloadStamp) contentUrl.searchParams.set("neu", reloadStamp);
const content = await fetch(contentUrl).then((response) => response.json());
const kapitelListe = content.kapitel;
const wordNotes = content.woerter;

const icons = {
  tavolo: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="10" width="25" height="8" rx="2" fill="#d6a36b" stroke="currentColor" stroke-width="1.5"/><path d="M8 18 6 29M24 18l2 11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  caffe: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="12" ry="10" fill="#9a6145" stroke="currentColor" stroke-width="1.5"/><path d="M9 22c8-2 7-10 15-12" fill="none" stroke="#f3d8b5" stroke-width="2"/></svg>',
  cornetto: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 25C6 10 18 4 29 6c1 10-7 19-26 19Z" fill="#e6b77d" stroke="currentColor" stroke-width="1.5"/><path d="m9 22 13-12" stroke="#c96f4a" stroke-width="1.5"/></svg>',
  conto: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="8" width="21" height="17" rx="4" fill="#e6f0ea" stroke="currentColor" stroke-width="1.5"/><path d="M24 12h3a4 4 0 0 1 0 9h-3M7 5V2m6 3V1m6 4V2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

const page = document.getElementById("page");
const dialog = document.getElementById("wordDialog");
const live = document.getElementById("liveStatus");
const kapitelId = new URLSearchParams(location.search).get("kapitel") || "";
const kapitel = kapitelId
  ? kapitelListe.find((item) => item.id === kapitelId && item.ready)
  : null;

function withReloadStamp(href) {
  const stamp = new URLSearchParams(location.search).get("neu");
  if (!stamp) return href;
  const url = new URL(href, location.href);
  url.searchParams.set("neu", stamp);
  return `${url.pathname}${url.search}`;
}

let noteOpener = null;
let speakGeneration = 0;

function announce(message) {
  live.textContent = "";
  window.setTimeout(() => {
    live.textContent = message;
  }, 30);
}

function normalize(word) {
  return word.toLocaleLowerCase("it-IT").replace(/[’']/g, "'");
}

function fillItalian(element, text) {
  const pattern = /[\p{L}]+(?:['’][\p{L}]+)*/gu;
  element.replaceChildren();
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) element.append(text.slice(last, index));
    const word = match[0];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word";
    button.lang = "it";
    button.dataset.word = word;
    button.textContent = word;
    button.setAttribute("aria-label", `Wortnotiz zu ${word}`);
    button.addEventListener("click", () => openNote(button));
    element.append(button);
    last = index + word.length;
  }
  if (last < text.length) element.append(text.slice(last));
}

function setRow(id, text) {
  const row = document.getElementById(`${id}Row`);
  const node = document.getElementById(id);
  const value = (text || "").trim();
  node.textContent = value;
  row.hidden = value.length === 0;
}

function openNote(button) {
  const word = button.dataset.word || "";
  const info = wordNotes[normalize(word)] || {
    pronunciation: "",
    meaning: "Schau dir das Wort im Satz an.",
    grammar: "",
    note: "Für dieses Wort gibt es hier keine zusätzliche Notiz.",
  };
  const title = document.getElementById("wordTitle");
  title.textContent = word;
  title.lang = "it";
  setRow("wordPron", info.pronunciation);
  setRow("wordMeaning", info.meaning);
  setRow("wordGrammar", info.grammar);
  setRow("wordExtra", info.note);
  const origin = (info.origin || "").trim();
  const originButton = document.getElementById("wordOriginButton");
  const originPanel = document.getElementById("wordOrigin");
  const originText = document.getElementById("wordOriginText");
  originPanel.hidden = true;
  originButton.setAttribute("aria-expanded", "false");
  originText.textContent = origin;
  if (origin) {
    originButton.hidden = false;
  } else {
    originButton.hidden = true;
  }
  noteOpener = button;
  if (!dialog.open) dialog.showModal();
  title.focus();
}

function mountReloadButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "reload";
  button.textContent = "Neu laden";
  button.setAttribute("aria-label", "Seite neu laden");
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("neu", String(Date.now()));
    location.replace(url.href);
  });
  document.body.append(button);
}

const ratingStorageKey = "italienisch-bewertung";
const backupStorageKey = "italienisch-sicherung";

const ratingState = {
  name: "NLM",
  bewertungen: {},
};

function cleanRatingMap(ratings) {
  const clean = {};
  if (!ratings || typeof ratings !== "object") return clean;
  for (const [id, value] of Object.entries(ratings)) {
    if (typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 10) clean[id] = value;
  }
  return clean;
}

function readLocalRatings() {
  try {
    return cleanRatingMap(JSON.parse(localStorage.getItem(ratingStorageKey) || "{}"));
  } catch {
    return {};
  }
}

function applyRatings(name, bewertungen) {
  if (typeof name === "string" && name.trim()) ratingState.name = name.trim();
  ratingState.bewertungen = cleanRatingMap(bewertungen);
}

async function loadRatings() {
  applyRatings(ratingState.name, readLocalRatings());
  requestPersistentStorage();
}

// Safari darf den Speicher ohne Nachfrage nicht zusichern. Die Anfrage schadet nicht und hilft, wo der Browser sie annimmt.
function requestPersistentStorage() {
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    // Ohne diese Funktion bleibt der Browser-Speicher wie er ist.
  }
}

function lessonRating(id) {
  const value = ratingState.bewertungen[id];
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 10) return null;
  return value;
}

async function saveLessonRating(id, value, options = {}) {
  const previous = Object.prototype.hasOwnProperty.call(ratingState.bewertungen, id)
    ? ratingState.bewertungen[id]
    : undefined;
  ratingState.bewertungen[id] = value;
  try {
    const local = readLocalRatings();
    local[id] = value;
    localStorage.setItem(ratingStorageKey, JSON.stringify(local));
  } catch {
    if (previous === undefined) delete ratingState.bewertungen[id];
    else ratingState.bewertungen[id] = previous;
    if (!options.quiet) announce("Die Bewertung konnte nicht gespeichert werden.");
    return false;
  }
  if (!options.quiet) announce(`Bewertung ${value} von 10.`);
  return true;
}

function lastBackupText() {
  const stamp = localStorage.getItem(backupStorageKey);
  if (!stamp) return "Noch keine Sicherung.";
  const date = new Date(stamp);
  if (Number.isNaN(date.getTime())) return "Noch keine Sicherung.";
  const days = Math.floor((Date.now() - date.getTime()) / 86400000);
  const when = days <= 0 ? "heute" : days === 1 ? "gestern" : `vor ${days} Tagen`;
  return `Letzte Sicherung: ${when}.`;
}

function exportRatings() {
  const stand = new Date();
  const payload = {
    exportiert: stand.toISOString(),
    name: ratingState.name,
    bewertungen: cleanRatingMap(ratingState.bewertungen),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const day = stand.toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.href = url;
  link.download = `italienisch-bewertungen-${day}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  localStorage.setItem(backupStorageKey, stand.toISOString());
  announce("Sicherung gespeichert.");
}

async function importRatings(file) {
  let incoming;
  try {
    const data = JSON.parse(await file.text());
    incoming = cleanRatingMap(data && data.bewertungen);
  } catch {
    announce("Diese Datei konnte nicht gelesen werden.");
    return;
  }
  if (Object.keys(incoming).length === 0) {
    announce("Die Datei enthält keine Bewertungen.");
    return;
  }
  const merged = { ...readLocalRatings(), ...incoming };
  try {
    localStorage.setItem(ratingStorageKey, JSON.stringify(merged));
  } catch {
    announce("Die Bewertungen konnten nicht übernommen werden.");
    return;
  }
  applyRatings(ratingState.name, merged);
  announce(`${Object.keys(incoming).length} Bewertungen übernommen.`);
  renderHome();
}

function renderBackup() {
  const section = document.createElement("section");
  section.className = "backup";
  section.setAttribute("aria-label", "Sicherung der Bewertungen");
  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Sicherung";
  const text = document.createElement("p");
  text.className = "hint";
  text.textContent = `Die Bewertungen liegen nur in diesem Browser. ${lastBackupText()}`;
  const actions = document.createElement("div");
  actions.className = "backup-actions";
  const save = document.createElement("button");
  save.type = "button";
  save.className = "source-link";
  save.textContent = "Bewertungen sichern";
  save.addEventListener("click", () => {
    exportRatings();
    text.textContent = `Die Bewertungen liegen nur in diesem Browser. ${lastBackupText()}`;
  });
  const load = document.createElement("button");
  load.type = "button";
  load.className = "source-link";
  load.textContent = "Sicherung einlesen";
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.hidden = true;
  load.addEventListener("click", () => input.click());
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (file) importRatings(file);
    input.value = "";
  });
  actions.append(save, load, input);
  section.append(label, text, actions);
  return section;
}

const ratingTones = [
  ["hsl(6 70% 44%)", "#fff"],
  ["hsl(18 74% 44%)", "#fff"],
  ["hsl(28 82% 52%)", "var(--ink)"],
  ["hsl(36 88% 52%)", "var(--ink)"],
  ["hsl(44 92% 54%)", "var(--ink)"],
  ["hsl(50 94% 54%)", "var(--ink)"],
  ["hsl(68 88% 50%)", "var(--ink)"],
  ["hsl(92 72% 46%)", "var(--ink)"],
  ["hsl(122 52% 34%)", "#fff"],
  ["hsl(140 46% 32%)", "#fff"],
  ["hsl(152 46% 32%)", "#fff"],
];

function ratingTone(value) {
  const [background, ink] = ratingTones[value];
  return { background, ink };
}

function paintRatingBadge(badge, value) {
  badge.classList.toggle("rating-unset", value === null);
  badge.textContent = value === null ? "–" : String(value);
  if (value === null) {
    badge.style.removeProperty("--rating");
    badge.style.removeProperty("color");
    return;
  }
  const tone = ratingTone(value);
  badge.style.setProperty("--rating", tone.background);
  badge.style.color = tone.ink;
}

function ratingMark(id) {
  const mark = document.createElement("span");
  mark.className = "rating-badge";
  const value = lessonRating(id);
  paintRatingBadge(mark, value);
  mark.title = value === null ? "Noch keine Bewertung" : `Bewertung ${value} von 10`;
  return mark;
}

function renderRatingControl() {
  const box = document.createElement("div");
  box.className = "rating";
  const opener = document.createElement("button");
  opener.type = "button";
  opener.className = "rating-open";
  opener.setAttribute("aria-expanded", "false");
  opener.setAttribute("aria-controls", "ratingPanel");
  const badge = document.createElement("span");
  badge.className = "rating-badge";
  const name = document.createElement("span");
  name.className = "rating-name";
  name.textContent = "Bewertung";
  const who = document.createElement("span");
  who.className = "rating-user";
  who.textContent = `für ${ratingState.name}`;
  opener.append(badge, name, who);
  const panel = document.createElement("div");
  panel.className = "rating-panel";
  panel.id = "ratingPanel";
  panel.hidden = true;
  const label = document.createElement("label");
  label.htmlFor = "ratingRange";
  label.textContent = "Wie gut kannst du diese Lektion?";
  const input = document.createElement("input");
  input.type = "range";
  input.id = "ratingRange";
  input.className = "rating-range";
  input.min = "0";
  input.max = "10";
  input.step = "1";
  const stored = lessonRating(kapitel.id);
  input.value = stored === null ? "0" : String(stored);
  const scale = document.createElement("div");
  scale.className = "rating-scale";
  const low = document.createElement("span");
  low.textContent = "0 unsicher, oft wiederholen";
  const high = document.createElement("span");
  high.textContent = "10 sicher";
  scale.append(low, high);
  panel.append(label, input, scale);

  function paint() {
    const value = lessonRating(kapitel.id);
    paintRatingBadge(badge, value);
    opener.setAttribute("aria-expanded", String(!panel.hidden));
    opener.setAttribute("aria-label", value === null
      ? "Bewertung setzen"
      : `Bewertung ${value} von 10. Zum Ändern öffnen.`);
  }

  opener.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    paint();
    if (!panel.hidden) input.focus();
  });
  input.addEventListener("input", async () => {
    const value = Number(input.value);
    await saveLessonRating(kapitel.id, value);
    paint();
  });
  paint();
  box.append(opener, panel);
  return box;
}

function mountLessonRating() {
  const control = renderRatingControl();
  const hero = page.querySelector(".hero");
  if (hero) hero.after(control);
  else page.prepend(control);
}

function renderHero() {
  const hero = document.createElement("header");
  hero.className = "hero";
  const site = document.createElement("p");
  site.className = "site-name";
  site.textContent = "Italienisch";
  const eyebrow = document.createElement("div");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = `${kapitel.eyebrow} · ${kapitel.number}`;
  const heading = document.createElement("h1");
  heading.lang = kapitel.titleLang || "it";
  heading.textContent = kapitel.title;
  const summary = document.createElement("p");
  summary.textContent = kapitel.summary;
  const sun = document.createElement("div");
  sun.className = "sun";
  sun.setAttribute("aria-hidden", "true");
  hero.append(site, eyebrow, heading, summary, sun);
  document.title = `${kapitel.title} — Italienisch`;
  return hero;
}

const strukturNamen = {
  dialog: "Dialog",
  pronomen: "Pronomen",
  aussprache: "Aussprache",
  zahlen: "Zahlen",
  geschlecht: "Geschlecht",
};

function strukturName(struktur) {
  return strukturNamen[struktur] || struktur;
}

const sortStorageKey = "italienisch-sortierung";

function currentSort() {
  try {
    const value = localStorage.getItem(sortStorageKey);
    if (value === "bewertung") return value;
  } catch {
    return "typ";
  }
  return "typ";
}

function saveSort(mode) {
  try {
    localStorage.setItem(sortStorageKey, mode);
  } catch {
    announce("Die Sortierung konnte nicht gespeichert werden.");
  }
}

function lessonCard(item) {
  const link = document.createElement("a");
  link.className = "lesson-card";
  link.href = withReloadStamp(`index.html?kapitel=${encodeURIComponent(item.id)}`);
  const num = document.createElement("span");
  num.className = `num num-${item.struktur}`;
  num.textContent = item.number;
  const text = document.createElement("span");
  text.className = "lesson-text";
  const kind = document.createElement("span");
  kind.className = "lesson-kind";
  kind.textContent = strukturName(item.struktur);
  const title = document.createElement("span");
  title.className = "it";
  title.lang = item.titleLang || "it";
  title.textContent = item.title;
  const gloss = document.createElement("span");
  gloss.className = "lesson-summary";
  gloss.textContent = item.summary;
  text.append(kind, title, gloss);
  link.append(num, text, ratingMark(item.id));
  return link;
}

function byLessonNumber(a, b) {
  return Number(a.number) - Number(b.number);
}

function byRating(a, b) {
  const left = lessonRating(a.id);
  const right = lessonRating(b.id);
  if (left === null && right === null) return byLessonNumber(a, b);
  if (left === null) return 1;
  if (right === null) return -1;
  if (left !== right) return left - right;
  return byLessonNumber(a, b);
}

function renderHome() {
  document.title = "Lektionen — Italienisch";
  const hero = document.createElement("header");
  hero.className = "hero";
  const site = document.createElement("p");
  site.className = "site-name";
  site.textContent = "Italienisch";
  const eyebrow = document.createElement("div");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "Italiano per il viaggio";
  const heading = document.createElement("h1");
  heading.lang = "de";
  heading.textContent = "Lektionen";
  const summary = document.createElement("p");
  summary.textContent = "Wähle eine Lektion und übe die Sätze.";
  const who = document.createElement("p");
  who.className = "rating-user";
  who.textContent = `Bewertungen für ${ratingState.name}`;
  const sun = document.createElement("div");
  sun.className = "sun";
  sun.setAttribute("aria-hidden", "true");
  hero.append(site, eyebrow, heading, summary, who, sun);
  const mode = currentSort();
  const sortBar = document.createElement("div");
  sortBar.className = "sortbar";
  sortBar.setAttribute("role", "group");
  sortBar.setAttribute("aria-label", "Sortierung");
  const sortLabel = document.createElement("span");
  sortLabel.className = "section-label";
  sortLabel.textContent = "Sortierung";
  sortBar.append(sortLabel);
  [
    ["typ", "Lektionstyp", "Nach Lektionstyp sortieren"],
    ["bewertung", "Bewertung", "Nach Bewertung sortieren, niedrige zuerst"],
  ].forEach(([id, name, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sort-option";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(mode === id));
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => {
      saveSort(id);
      renderHome();
    });
    sortBar.append(button);
  });
  const list = document.createElement("section");
  list.className = "lesson-list";
  list.setAttribute("aria-label", "Lektionen");
  const ready = kapitelListe.filter((item) => item.ready);
  if (mode === "typ") {
    const order = [];
    ready.forEach((item) => {
      if (!order.includes(item.struktur)) order.push(item.struktur);
    });
    order.forEach((struktur) => {
      const group = document.createElement("section");
      group.className = "lesson-group";
      const heading = document.createElement("h2");
      heading.className = "section-label";
      heading.textContent = strukturName(struktur);
      group.append(heading);
      ready.filter((item) => item.struktur === struktur).forEach((item) => {
        group.append(lessonCard(item));
      });
      list.append(group);
    });
  } else {
    ready.slice().sort(byRating).forEach((item) => list.append(lessonCard(item)));
  }
  page.replaceChildren(hero, sortBar, list, renderVoice(), renderBackup());
}

function mountBackButton() {
  if (!kapitel) return;
  const link = document.createElement("a");
  link.className = "back";
  link.href = withReloadStamp("index.html");
  link.textContent = "Zurück";
  link.setAttribute("aria-label", "Zurück zu den Lektionen");
  document.body.append(link);
}

function renderToolbar() {
  const bar = document.createElement("div");
  bar.className = "toolbar";
  const copy = document.createElement("div");
  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Dein Mini-Dialog";
  const hint = document.createElement("div");
  hint.className = "hint";
  hint.textContent = "Deutsch lesen · den italienischen Satz selbst sagen";
  copy.append(label, hint);
  const toggle = document.createElement("button");
  toggle.className = "toggle";
  toggle.id = "italianToggle";
  toggle.type = "button";
  toggle.setAttribute("aria-pressed", "true");
  toggle.setAttribute("aria-controls", "dialogPhrases");
  toggle.textContent = "Italienisch in den Sätzen ausblenden";
  toggle.addEventListener("click", () => {
    const hidden = !page.classList.contains("dialog-italian-hidden");
    page.classList.toggle("dialog-italian-hidden", hidden);
    const visible = !hidden;
    toggle.setAttribute("aria-pressed", String(visible));
    toggle.textContent = visible
      ? "Italienisch in den Sätzen ausblenden"
      : "Italienisch in den Sätzen einblenden";
    document.querySelectorAll(".phrase .listen").forEach((button) => {
      button.setAttribute("aria-label", phraseListenLabel(button, visible));
    });
    announce(visible
      ? "Italienische Dialogsätze und die Aussprache eingeblendet."
      : "Italienische Dialogsätze und die Aussprache ausgeblendet. Deutsch bleibt sichtbar.");
  });
  bar.append(copy, toggle);
  return bar;
}

function renderPhrases() {
  const section = document.createElement("section");
  section.className = "phrases";
  section.id = "dialogPhrases";
  section.setAttribute("aria-label", kapitel.phrasesLabel);
  kapitel.phrases.forEach((phrase, index) => {
    const article = document.createElement("article");
    article.className = "phrase";
    const num = document.createElement("div");
    num.className = "num";
    num.textContent = String(index + 1);
    const text = document.createElement("div");
    text.className = "text";
    const italian = document.createElement("div");
    italian.className = "it sentence";
    italian.lang = "it";
    fillItalian(italian, phrase.italian);
    const pronunciation = document.createElement("div");
    pronunciation.className = "pron";
    pronunciation.textContent = phrase.pronunciation;
    const german = document.createElement("div");
    german.className = "translation";
    german.lang = "de";
    german.textContent = phrase.german;
    text.append(italian, pronunciation, german);
    const controls = document.createElement("div");
    controls.className = "listen-pair";
    controls.append(
      phraseListenButton(phrase, index, "normal"),
      phraseListenButton(phrase, index, "slow"),
    );
    article.append(num, text, controls);
    section.append(article);
  });
  return section;
}

function phraseListenLabel(button, visible) {
  const number = button.dataset.sentenceNumber || "";
  const sentence = button.dataset.speak || "";
  const tempo = button.dataset.tempo === "slow" ? "verlangsamt" : "in normalem Tempo";
  return visible
    ? `Satz ${number} ${tempo} auf Italienisch vorlesen: ${sentence}`
    : `Satz ${number} ${tempo} auf Italienisch vorlesen`;
}

function phraseListenButton(phrase, index, tempo) {
  const button = document.createElement("button");
  const slow = tempo === "slow";
  button.type = "button";
  button.className = slow ? "listen listen-slow" : "listen";
  button.dataset.speak = phrase.italian;
  button.dataset.sentenceNumber = String(index + 1);
  button.dataset.tempo = tempo;
  button.dataset.rate = slow ? "0.6" : "1";
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", phraseListenLabel(button, true));
  button.title = slow ? "Verlangsamt" : "Normal";
  button.textContent = slow ? "🐢" : "▶";
  button.addEventListener("click", () => speakSentence(button));
  return button;
}

function pairTable() {
  const table = document.createElement("table");
  table.className = "pair-table";
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["Singular", "Plural"].forEach((label) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = label;
    headRow.append(cell);
  });
  head.append(headRow);
  table.append(head, document.createElement("tbody"));
  return table;
}

function verbCell(form) {
  const cell = document.createElement("td");
  if (!form) return cell;
  const person = document.createElement("div");
  person.className = "who";
  person.textContent = form.person;
  const italian = document.createElement("div");
  italian.className = "it";
  italian.lang = "it";
  fillItalian(italian, form.italian);
  const pronunciation = document.createElement("div");
  pronunciation.className = "pron";
  pronunciation.textContent = form.pronunciation;
  const german = document.createElement("div");
  german.className = "gloss";
  german.lang = "de";
  german.textContent = form.german;
  cell.append(person, italian, pronunciation, german);
  return cell;
}

function renderGrammar() {
  const panel = document.createElement("article");
  panel.className = "panel";
  const kicker = document.createElement("h2");
  kicker.textContent = "Formen zum Mitnehmen";
  const hasVerb = Boolean(kapitel.grammar.verb);
  const heading = document.createElement("h3");
  const verb = document.createElement("span");
  verb.lang = "it";
  fillItalian(verb, kapitel.grammar.verb || "");
  heading.append(verb, ` · ${kapitel.grammar.verbGloss || ""}`);
  const pron = document.createElement("p");
  pron.className = "pron";
  pron.textContent = kapitel.grammar.verbPronunciation || "";
  const lead = document.createElement("p");
  lead.className = "subtle";
  (kapitel.grammar.intro || []).forEach((part) => {
    if (part.italian) {
      const word = document.createElement("span");
      word.lang = "it";
      fillItalian(word, part.italian);
      lead.append(word);
      return;
    }
    lead.append(part.text || "");
  });
  const forms = kapitel.grammar.forms || [];
  const singularForms = forms.filter((form) => form.number === "singular");
  const pluralForms = forms.filter((form) => form.number === "plural");
  const verbBlock = document.createElement("div");
  verbBlock.className = "grammar-block";
  const verbLabel = document.createElement("strong");
  verbLabel.textContent = "Verben";
  const verbTable = pairTable();
  for (let index = 0; index < Math.max(singularForms.length, pluralForms.length); index += 1) {
    const row = document.createElement("tr");
    row.append(verbCell(singularForms[index]), verbCell(pluralForms[index]));
    verbTable.querySelector("tbody").append(row);
  }
  verbBlock.append(verbLabel, verbTable);
  const nouns = document.createElement("div");
  nouns.className = "grammar-block";
  const nounLabel = document.createElement("strong");
  nounLabel.textContent = "Nomen";
  const table = pairTable();
  const body = table.querySelector("tbody");
  kapitel.grammar.nouns.forEach((noun) => {
    const row = document.createElement("tr");
    const singularCell = document.createElement("td");
    const singular = document.createElement("span");
    singular.lang = "it";
    fillItalian(singular, noun.singular);
    singularCell.append(singular);
    if (noun.gender) {
      const gender = document.createElement("span");
      gender.className = "noun-gender";
      gender.textContent = ` (${noun.gender})`;
      singularCell.append(gender);
    }
    const pluralCell = document.createElement("td");
    const plural = document.createElement("span");
    plural.lang = "it";
    fillItalian(plural, noun.plural);
    pluralCell.append(plural);
    if (noun.note) {
      const extra = document.createElement("div");
      extra.className = "noun-extra";
      extra.textContent = noun.note;
      pluralCell.append(extra);
    }
    row.append(singularCell, pluralCell);
    body.append(row);
  });
  nouns.append(nounLabel, table);
  if (hasVerb) panel.append(kicker, heading, pron, lead, verbBlock, nouns);
  else panel.append(kicker, lead, nouns);
  return panel;
}

function renderVocabulary() {
  const panel = document.createElement("article");
  panel.className = "panel white";
  const heading = document.createElement("h2");
  heading.textContent = "Schlüsselwörter";
  const grid = document.createElement("div");
  grid.className = "vocab";
  kapitel.vocabulary.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "vocab-card";
    const holder = document.createElement("div");
    holder.innerHTML = icons[entry.icon] || "";
    const icon = holder.querySelector("svg");
    if (icon) card.append(icon);
    const italian = document.createElement("div");
    italian.className = "it";
    italian.lang = "it";
    fillItalian(italian, entry.italian);
    const pronunciation = document.createElement("div");
    pronunciation.className = "pron";
    pronunciation.textContent = entry.pronunciation;
    const german = document.createElement("div");
    german.className = "meaning";
    german.textContent = entry.german;
    const plural = document.createElement("div");
    plural.className = "plural";
    plural.append("Plural: ");
    const pluralItalian = document.createElement("span");
    pluralItalian.lang = "it";
    fillItalian(pluralItalian, entry.plural);
    plural.append(pluralItalian);
    card.append(italian, pronunciation, german, plural);
    grid.append(card);
  });
  panel.append(heading, grid);
  return panel;
}

function renderContext() {
  const aside = document.createElement("aside");
  aside.className = "context-strip";
  const label = document.createElement("strong");
  label.textContent = "KONTEXT";
  const italian = document.createElement("span");
  italian.lang = "it";
  fillItalian(italian, kapitel.context.italian);
  aside.append(label, ` ${kapitel.context.before}`, italian, kapitel.context.after);
  return aside;
}

function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "foot";
  const note = document.createElement("span");
  note.textContent = kapitel.footerNote || "";
  footer.append(note);
  if (kapitel.footerSignoff) {
    const signoff = document.createElement("span");
    signoff.lang = "it";
    signoff.textContent = kapitel.footerSignoff;
    footer.append(signoff);
  }
  return footer;
}

let activeUtterance = null;

const voiceStorageKey = "italienisch-stimme";

// Safari liefert dieselbe Stimme manchmal mehrfach. Gleiche Einträge zählen nur einmal.
function italianVoices() {
  const seen = new Set();
  return speechSynthesis.getVoices().filter((voice) => {
    if (!(voice.lang || "").toLowerCase().startsWith("it")) return false;
    const id = `${voice.name}|${voice.voiceURI}|${voice.lang}|${voice.localService}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

// Gleiche Kennungen kommen vor. Der Schlüssel zählt deshalb das Vorkommen mit.
function voiceKeys(voices) {
  const count = {};
  return voices.map((voice) => {
    const base = `${voice.name}|${voice.voiceURI}`;
    count[base] = (count[base] || 0) + 1;
    return `${base}|${count[base]}`;
  });
}

// Safari meldet bei Apple-Stimmen nur den Namen, nicht die Stufe. Auf dem iPad stehen
// so zweimal „Alice“ in der Liste: com.apple.voice.compact.it-IT.Alice und
// com.apple.voice.super-compact.it-IT.Alice. Name und Stufe kommen deshalb aus der Kennung.
function voiceName(voice) {
  const uri = voice.voiceURI || "";
  if (/^com\.apple\./i.test(uri)) {
    const last = uri.split(".").pop().replace(/[-_](super-compact|compact|enhanced|premium)$/i, "");
    if (/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ-]*$/.test(last)) {
      const name = last.charAt(0).toUpperCase() + last.slice(1);
      // Apple hat dieselbe Stimme in mehreren Stufen: super-compact, compact, enhanced, premium.
      const quality = (uri.match(/[.-](super-compact|compact|enhanced|premium)\b/i) || [])[1] || "";
      // Die super-compact-Stufe spielt iOS nicht selbst ab, sondern ersetzt sie durch die
      // italienische Stimme aus den Einstellungen (beim Test auf dem iPhone: Luca).
      if (quality.toLowerCase() === "super-compact") return "iOS-Stimme aus den Einstellungen";
      const tag = { enhanced: "erweitert", premium: "Premium" }[quality.toLowerCase()];
      return tag ? `${name}, ${tag}` : name;
    }
  }
  return (voice.name || "").trim();
}

// Zeigt den echten Namen der Stimme. Kommt ein Name doppelt vor, hilft die Nummer beim Unterscheiden.
function voiceLabel(voices, index) {
  const voice = voices[index];
  let name = voiceName(voice) || `Stimme ${index + 1}`;
  let twins = voices.filter((other) => voiceName(other) === name);
  // Gleicher Name trotz verschiedener Kennung: dann den letzten Teil der Kennung zeigen.
  const tail = (voice.voiceURI || "").split(/[./]/).pop().trim();
  if (twins.length > 1 && tail) {
    const tails = twins.map((other) => (other.voiceURI || "").split(/[./]/).pop().trim().toLowerCase());
    if (new Set(tails).size === tails.length) {
      name = tail.charAt(0).toUpperCase() + tail.slice(1);
      twins = [voice];
    }
  }
  const suffix = twins.length > 1 ? ` ${twins.indexOf(voice) + 1}` : "";
  return `${name}${suffix} (${voice.lang})`;
}

function italianVoice() {
  const saved = localStorage.getItem(voiceStorageKey);
  const voices = italianVoices();
  const index = saved ? voiceKeys(voices).indexOf(saved) : -1;
  if (index >= 0) return voices[index];
  const all = speechSynthesis.getVoices();
  return all.find((voice) => voice.localService && (voice.lang || "").toLowerCase().startsWith("it"))
    || all.find((voice) => (voice.lang || "").toLowerCase().startsWith("it"))
    || null;
}

// Die Stimmenliste ist nur einmal auf der Seite. Diese Funktion zeichnet sie neu,
// wenn der Browser neue Stimmen meldet (voiceschanged) oder die Seite wieder sichtbar wird.
let refreshVoiceList = null;

if ("speechSynthesis" in window) {
  const onVoicesChanged = () => { if (refreshVoiceList) refreshVoiceList(); };
  // Die Eigenschaft statt addEventListener, damit es auch in älterem Safari greift.
  speechSynthesis.onvoiceschanged = onVoicesChanged;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") onVoicesChanged();
  });
}

function renderVoice() {
  const section = document.createElement("section");
  section.className = "backup voice";
  section.setAttribute("aria-label", "Stimme zum Vorlesen");
  const label = document.createElement("div");
  label.className = "section-label";
  label.textContent = "Stimme";
  const text = document.createElement("p");
  text.className = "hint";
  text.textContent = "Die Stimme für die italienischen Sätze. Safari auf iPhone und iPad gibt nur die fest eingebauten Stimmen an Webseiten weiter. Stimmen, die du in den Einstellungen nachlädst (zum Beispiel Luca), erscheinen hier deshalb nicht mit Namen. Du hörst sie aber über „iOS-Stimme aus den Einstellungen“: Unter Bedienungshilfen, Gesprochene Inhalte, Stimmen, Italienisch die gewünschte Stimme auswählen.";
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Italienische Stimme");
  const status = document.createElement("p");
  status.className = "hint";
  status.setAttribute("aria-live", "polite");
  // Zeigt die interne Kennung der gewählten Stimme. Hilft, wenn der Browser falsche Namen meldet.
  const detail = document.createElement("p");
  detail.className = "hint voice-detail";
  const showDetail = () => {
    const voices = supported ? italianVoices() : [];
    const voice = voices[voiceKeys(voices).indexOf(select.value)];
    detail.textContent = voice ? `Kennung: ${voice.voiceURI || "–"} · Name laut Browser: ${voice.name || "–"}` : "";
  };
  const supported = "speechSynthesis" in window;
  const showCount = (count) => {
    status.textContent = count === 1 ? "1 italienische Stimme gefunden." : `${count} italienische Stimmen gefunden.`;
  };
  // Baut die Auswahl jedes Mal neu auf, statt Einträge anzuhängen.
  const fill = () => {
    const voices = supported ? italianVoices() : [];
    const keys = voiceKeys(voices);
    const saved = localStorage.getItem(voiceStorageKey) || "";
    const active = supported ? italianVoice() : null;
    const options = voices.map((voice, index) => {
      const option = document.createElement("option");
      option.value = keys[index];
      option.textContent = voiceLabel(voices, index);
      return option;
    });
    if (!options.length) {
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "Keine italienische Stimme gefunden";
      options.push(empty);
    }
    select.replaceChildren(...options);
    select.disabled = !voices.length;
    const savedIndex = keys.indexOf(saved);
    const activeIndex = savedIndex >= 0 ? savedIndex : voices.indexOf(active);
    if (activeIndex >= 0) select.selectedIndex = activeIndex;
    showDetail();
    return voices.length;
  };
  select.addEventListener("change", () => {
    localStorage.setItem(voiceStorageKey, select.value);
    showDetail();
    const voices = italianVoices();
    const index = voiceKeys(voices).indexOf(select.value);
    announce(`${index >= 0 ? voiceLabel(voices, index) : "Stimme"} gewählt.`);
  });
  const refresh = document.createElement("button");
  refresh.type = "button";
  refresh.className = "source-link";
  refresh.textContent = "Liste aktualisieren";
  refresh.disabled = !supported;
  // Safari liefert die Stimmen oft erst mit Verzögerung und ohne voiceschanged.
  // Deshalb fragt der Knopf einige Male nach, bis die Liste sich nicht mehr ändert.
  let polling = 0;
  refresh.addEventListener("click", () => {
    const run = ++polling;
    const before = italianVoices().length;
    status.textContent = "Suche Stimmen …";
    let tries = 0;
    let last = -1;
    let stable = 0;
    const step = () => {
      if (run !== polling) return;
      speechSynthesis.getVoices();
      const count = fill();
      stable = count === last ? stable + 1 : 0;
      last = count;
      tries += 1;
      if (tries < 12 && (count === 0 || stable < 3)) {
        setTimeout(step, 250);
        return;
      }
      showCount(count);
      if (count === before) {
        status.textContent += " Keine neuen Stimmen.";
      }
    };
    step();
  });
  const test = document.createElement("button");
  test.type = "button";
  test.className = "source-link";
  test.textContent = "Probe hören";
  test.addEventListener("click", () => {
    const voice = italianVoice();
    if (!voice) {
      announce("Keine italienische Stimme gefunden.");
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("Buongiorno! Un caffè, per favore.");
    utterance.lang = "it-IT";
    utterance.voice = voice;
    speechSynthesis.speak(utterance);
  });
  const actions = document.createElement("div");
  actions.className = "backup-actions voice-actions";
  actions.append(test, refresh);
  section.append(label, text, select, detail, actions, status);
  if (supported) {
    showCount(fill());
    refreshVoiceList = () => {
      if (!section.isConnected) return;
      showCount(fill());
    };
  } else {
    fill();
    status.textContent = "Vorlesen wird von diesem Browser nicht unterstützt.";
  }
  return section;
}

function speakSentence(button) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    announce("Vorlesen wird von diesem Browser nicht unterstützt.");
    return;
  }
  const generation = ++speakGeneration;
  document.querySelectorAll(".listen").forEach((item) => item.setAttribute("aria-pressed", "false"));
  speechSynthesis.cancel();
  const voice = italianVoice();
  if (!voice) {
    announce("Dieser Browser hat keine italienische Stimme. Bitte die Seite in Chrome öffnen. Eine deutsche Stimme lese ich nicht vor.");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(button.dataset.speak || "");
  utterance.lang = "it-IT";
  utterance.voice = voice;
  const rate = Number(button.dataset.rate);
  utterance.rate = Number.isFinite(rate) && rate > 0 ? rate : 1;
  activeUtterance = utterance;
  utterance.onend = () => {
    if (generation === speakGeneration) button.setAttribute("aria-pressed", "false");
  };
  utterance.onerror = (event) => {
    const reason = event.error || "";
    if (reason === "interrupted" || reason === "canceled" || reason === "cancelled") return;
    if (generation !== speakGeneration) return;
    button.setAttribute("aria-pressed", "false");
    announce("Die italienische Stimme konnte den Satz gerade nicht vorlesen. Bitte versuche es noch einmal.");
  };
  button.setAttribute("aria-pressed", "true");
  speechSynthesis.speak(utterance);
}

function shuffle(list) {
  const copy = list.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const item = copy[index];
    copy[index] = copy[swap];
    copy[swap] = item;
  }
  return copy;
}

function dialogQuestions() {
  const questions = kapitel.phrases.map((phrase) => ({
    kind: "Satz",
    german: phrase.german,
    italian: phrase.italian,
    pronunciation: phrase.pronunciation,
  }));
  kapitel.vocabulary.forEach((entry) => {
    questions.push({
      kind: "Vokabel",
      german: entry.german,
      italian: entry.italian,
      pronunciation: entry.pronunciation,
    });
  });
  (kapitel.grammar.forms || []).forEach((form) => {
    questions.push({
      kind: "Form",
      german: `${form.person}: ${form.german}`,
      italian: form.italian,
      pronunciation: form.pronunciation,
    });
  });
  return questions;
}

function pronounQuestions() {
  const rows = [];
  (kapitel.groups || []).forEach((group) => {
    (group.items || []).forEach((item) => {
      rows.push({ group: group.label, item });
    });
  });
  const counts = {};
  rows.forEach(({ item }) => {
    counts[item.german] = (counts[item.german] || 0) + 1;
  });
  return rows.map(({ group, item }) => ({
    kind: "Pronomen",
    german: counts[item.german] > 1 ? `${item.german} · ${group}` : item.german,
    italian: item.italian,
    pronunciation: item.pronunciation,
  }));
}

function soundQuestions() {
  const questions = [];
  (kapitel.groups || []).forEach((group) => {
    (group.rules || []).forEach((rule) => {
      const examples = rule.examples || [];
      const sample = examples.map((item) => item.italian).join(", ");
      questions.push({
        kind: "Laut",
        german: `Welchen Laut hat „${rule.pattern}“?`,
        italian: rule.sound,
        pronunciation: sample ? `zum Beispiel ${sample}` : "",
        answerLang: "de",
        revealLabel: "Antwort zeigen",
      });
      examples.forEach((item) => {
        questions.push({
          kind: group.label || "Wort",
          german: item.german,
          italian: item.italian,
          pronunciation: item.pronunciation,
        });
      });
    });
  });
  return questions;
}

function numberQuestions() {
  const questions = [];
  (kapitel.groups || []).forEach((group) => {
    (group.items || []).forEach((item) => {
      questions.push({
        kind: "Zahl",
        german: `Wie heißt ${item.value}?`,
        italian: item.italian,
        pronunciation: item.pronunciation,
      });
    });
  });
  return questions;
}

function lessonQuestions() {
  if (!kapitel) return [];
  if (kapitel.struktur === "dialog") return shuffle(dialogQuestions());
  if (kapitel.struktur === "pronomen") return shuffle(pronounQuestions());
  if (kapitel.struktur === "aussprache") return shuffle(soundQuestions());
  if (kapitel.struktur === "zahlen") return shuffle(numberQuestions());
  if (kapitel.struktur === "geschlecht") return shuffle(genderQuestions());
  return [];
}

function genderQuestions() {
  const questions = [];
  (kapitel.groups || []).forEach((group) => {
    (group.rules || []).forEach((rule) => {
      questions.push({
        kind: "Endung",
        german: `Welches Geschlecht legt „${rule.pattern}“ nahe?`,
        italian: rule.sound,
        pronunciation: "",
        answerLang: "de",
        revealLabel: "Antwort zeigen",
      });
      (rule.examples || []).forEach((item) => {
        questions.push({
          kind: group.label || "Nomen",
          german: item.german,
          italian: item.italian,
          pronunciation: item.pronunciation,
        });
      });
      (rule.exceptions || []).forEach((item) => {
        questions.push({
          kind: "Ausnahme",
          german: `${item.german}, trotz ${rule.pattern}`,
          italian: item.italian,
          pronunciation: item.pronunciation,
        });
      });
    });
  });
  return questions;
}

let quizCards = [];
let quizIndex = 0;
let quizOpener = null;
const quizDialog = document.getElementById("quizDialog");

function showQuizCard() {
  const card = quizCards[quizIndex];
  document.getElementById("quizKind").textContent = card.kind;
  document.getElementById("quizProgress").textContent = `${quizIndex + 1} von ${quizCards.length}`;
  document.getElementById("quizPrompt").textContent = card.german;
  const answer = document.getElementById("quizItalian");
  answer.textContent = card.italian;
  answer.lang = card.answerLang || "it";
  document.getElementById("quizPron").textContent = card.pronunciation;
  document.getElementById("quizAnswer").hidden = true;
  const reveal = document.getElementById("quizReveal");
  reveal.textContent = card.revealLabel || "Italienisch zeigen";
  reveal.disabled = false;
  document.getElementById("quizPrompt").focus();
}

function openQuiz(opener) {
  quizCards = lessonQuestions();
  quizIndex = 0;
  quizOpener = opener;
  if (!quizDialog.open) quizDialog.showModal();
  showQuizCard();
}

function revealQuizAnswer() {
  const card = quizCards[quizIndex];
  document.getElementById("quizAnswer").hidden = false;
  document.getElementById("quizReveal").disabled = true;
  announce(card.answerLang === "de" ? `Antwort: ${card.italian}` : `Italienisch: ${card.italian}`);
}

function nextQuizCard() {
  const wrapped = quizIndex + 1 >= quizCards.length;
  if (wrapped) {
    quizCards = lessonQuestions();
    quizIndex = 0;
    announce("Neue Runde. Die Fragen sind neu gemischt.");
  } else {
    quizIndex += 1;
  }
  showQuizCard();
}

function mountQuizButton() {
  if (!kapitel || !quizDialog || lessonQuestions().length === 0) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "quiz-open";
  button.textContent = "Quiz";
  button.setAttribute("aria-label", "Quiz zur Lektion");
  button.addEventListener("click", () => openQuiz(button));
  document.body.append(button);
}

function bindQuiz() {
  if (!quizDialog) return;
  document.getElementById("quizReveal").addEventListener("click", revealQuizAnswer);
  document.getElementById("quizNext").addEventListener("click", nextQuizCard);
  document.getElementById("quizClose").addEventListener("click", () => quizDialog.close());
  quizDialog.addEventListener("click", (event) => {
    if (event.target !== quizDialog) return;
    const rect = quizDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) quizDialog.close();
  });
  quizDialog.addEventListener("close", () => {
    const opener = quizOpener;
    quizOpener = null;
    if (!opener || !document.contains(opener)) return;
    window.setTimeout(() => opener.focus(), 0);
  });
}

function bindDialog() {
  const originButton = document.getElementById("wordOriginButton");
  if (!originButton || !dialog) return;
  originButton.addEventListener("click", () => {
    const panel = document.getElementById("wordOrigin");
    const open = panel.hidden;
    panel.hidden = !open;
    document.getElementById("wordOriginButton").setAttribute("aria-expanded", String(open));
  });
  document.getElementById("wordClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
  dialog.addEventListener("close", () => {
    const opener = noteOpener;
    noteOpener = null;
    if (!opener || !document.contains(opener)) return;
    window.setTimeout(() => opener.focus(), 0);
  });
}

function renderMissing() {
  const message = document.createElement("p");
  message.textContent = "Diese Lektion ist noch nicht angelegt.";
  page.replaceChildren(message);
}

const grokKeyName = "italienisch-openai-key";
const grokHistory = [];

function grokKey() {
  try {
    return (localStorage.getItem(grokKeyName) || "").trim().replace(/^bearer\s+/i, "").replace(/^["']|["']$/g, "");
  } catch {
    return "";
  }
}

function dialogBrief() {
  const lines = [
    `Kapitel: ${kapitel.title}`,
    kapitel.summary,
    "Sätze:",
    ...kapitel.phrases.map((phrase) => `- ${phrase.italian} | ${phrase.pronunciation} | ${phrase.german}`),
    "Vokabeln:",
    ...kapitel.vocabulary.map((entry) => `- ${entry.italian} | ${entry.pronunciation} | ${entry.german} | Plural: ${entry.plural}`),
    ...(kapitel.grammar.verb
      ? [
          `Verb ${kapitel.grammar.verb} (${kapitel.grammar.verbGloss}):`,
          ...(kapitel.grammar.forms || []).map((form) => `- ${form.person}: ${form.italian} | ${form.pronunciation} | ${form.german}`),
        ]
      : []),
  ];
  return lines.join("\n");
}

function pronounBrief() {
  const lines = [
    `Kapitel: ${kapitel.title}`,
    kapitel.summary,
    kapitel.lead || "",
    "Pronomen:",
  ];
  (kapitel.groups || []).forEach((group) => {
    lines.push(group.label);
    (group.items || []).forEach((item) => {
      const note = item.note ? ` | ${item.note}` : "";
      lines.push(`- ${item.italian} | ${item.pronunciation} | ${item.german}${note}`);
    });
  });
  return lines.filter(Boolean).join("\n");
}

function soundBrief() {
  const lines = [
    `Kapitel: ${kapitel.title}`,
    kapitel.summary,
    kapitel.lead || "",
    "Regeln:",
  ];
  (kapitel.groups || []).forEach((group) => {
    lines.push(group.label);
    (group.rules || []).forEach((rule) => {
      const examples = (rule.examples || [])
        .map((item) => `${item.italian} | ${item.pronunciation} | ${item.german}`)
        .join("; ");
      lines.push(`- ${rule.pattern} → ${rule.sound}${examples ? `: ${examples}` : ""}`);
      if (rule.note) lines.push(`  ${rule.note}`);
    });
  });
  return lines.filter(Boolean).join("\n");
}

function numberBrief() {
  const lines = [
    `Kapitel: ${kapitel.title}`,
    kapitel.summary,
    kapitel.lead || "",
    "Zahlen:",
  ];
  (kapitel.groups || []).forEach((group) => {
    lines.push(group.label);
    (group.items || []).forEach((item) => {
      const note = item.note ? ` | ${item.note}` : "";
      lines.push(`- ${item.value} ${item.italian} | ${item.pronunciation} | ${item.german}${note}`);
    });
  });
  return lines.filter(Boolean).join("\n");
}

function genderBrief() {
  const lines = [
    `Kapitel: ${kapitel.title}`,
    kapitel.summary,
    kapitel.lead || "",
    "Endungen:",
  ];
  (kapitel.groups || []).forEach((group) => {
    lines.push(group.label);
    (group.rules || []).forEach((rule) => {
      const examples = (rule.examples || [])
        .map((item) => `${item.italian} | ${item.pronunciation} | ${item.german}`)
        .join("; ");
      const exceptions = (rule.exceptions || [])
        .map((item) => `${item.italian} | ${item.pronunciation} | ${item.german}`)
        .join("; ");
      lines.push(`- ${rule.pattern} → ${rule.sound}${examples ? `: ${examples}` : ""}`);
      if (exceptions) lines.push(`  Ausnahmen: ${exceptions}`);
      if (rule.note) lines.push(`  ${rule.note}`);
    });
  });
  return lines.filter(Boolean).join("\n");
}

function chapterBrief() {
  if (kapitel.struktur === "pronomen") return pronounBrief();
  if (kapitel.struktur === "aussprache") return soundBrief();
  if (kapitel.struktur === "zahlen") return numberBrief();
  if (kapitel.struktur === "geschlecht") return genderBrief();
  return dialogBrief();
}

function oralTask() {
  if (kapitel.struktur === "pronomen") {
    return "Der Lernende übt jetzt mündlich. Frag ein Pronomen ab und lass es in einem kurzen Satz sagen. Halte die Antwort kurz.";
  }
  if (kapitel.struktur === "aussprache") {
    return "Der Lernende übt jetzt mündlich. Nenne ein Wort aus dem Kapitel und lass den Laut nachsprechen. Halte die Antwort kurz.";
  }
  if (kapitel.struktur === "zahlen") {
    return "Der Lernende übt jetzt mündlich. Frag eine Zahl aus dem Kapitel ab und lass sie nachsprechen. Halte die Antwort kurz.";
  }
  if (kapitel.struktur === "geschlecht") {
    return "Der Lernende übt jetzt mündlich. Frag nach dem Artikel eines Nomens aus dem Kapitel. Sag, ob die Endung die Regel trifft oder eine Ausnahme ist. Halte die Antwort kurz.";
  }
  return "Der Lernende übt jetzt mündlich. Halte die Antworten kurz, damit sie sich nachsprechen lassen.";
}

function chatHint() {
  if (kapitel.struktur === "pronomen") {
    return "Mündlich öffnet einen temporären Chat zu diesen Pronomen. Dort die Nachricht selbst absenden.";
  }
  if (kapitel.struktur === "aussprache") {
    return "Mündlich öffnet einen temporären Chat zu diesen Lauten. Dort die Nachricht selbst absenden.";
  }
  if (kapitel.struktur === "zahlen") {
    return "Mündlich öffnet einen temporären Chat zu diesen Zahlen. Dort die Nachricht selbst absenden.";
  }
  if (kapitel.struktur === "geschlecht") {
    return "Mündlich öffnet einen temporären Chat zum Geschlecht der Nomen. Dort die Nachricht selbst absenden.";
  }
  return "Mündlich öffnet einen temporären Chat. Dort die Nachricht selbst absenden.";
}

function teacherLines() {
  if (kapitel.struktur === "pronomen") {
    return [
      "Du übst nur die Pronomen dieses Kapitels.",
      "Korrigiere sanft und knapp. Achte auf tu und Lei.",
      "Eine Korrektur hat diese Reihenfolge: Italienisch, Aussprache als deutsche Lautstütze mit betonter Silbe in GROSSBUCHSTABEN, Deutsch, und nur wenn nötig ein kurzer Hinweis.",
      "Erfinde keine Wortherkunft. Bleib bei den Pronomen des Kapitels.",
    ];
  }
  if (kapitel.struktur === "aussprache") {
    return [
      "Du übst nur die Ausspracheregeln dieses Kapitels.",
      "Korrigiere sanft und knapp den Laut, nicht die Rechtschreibung daneben.",
      "Eine Korrektur hat diese Reihenfolge: Italienisch, Aussprache als deutsche Lautstütze mit betonter Silbe in GROSSBUCHSTABEN, Deutsch, und nur wenn nötig ein kurzer Hinweis.",
      "Erfinde keine Wortherkunft. Bleib bei den Regeln und Beispielwörtern des Kapitels.",
    ];
  }
  if (kapitel.struktur === "zahlen") {
    return [
      "Du übst nur die Zahlen dieses Kapitels.",
      "Korrigiere sanft und knapp die Zahl und die Betonung.",
      "Eine Korrektur hat diese Reihenfolge: Italienisch, Aussprache als deutsche Lautstütze mit betonter Silbe in GROSSBUCHSTABEN, Deutsch, und nur wenn nötig ein kurzer Hinweis.",
      "Erfinde keine Wortherkunft. Bleib bei den Zahlen des Kapitels.",
    ];
  }
  if (kapitel.struktur === "geschlecht") {
    return [
      "Du übst nur das Geschlecht der Nomen in diesem Kapitel.",
      "Die Endung macht das Geschlecht wahrscheinlich, nicht sicher. Nenne die Ausnahme, wenn es eine ist.",
      "Eine Korrektur hat diese Reihenfolge: Italienisch mit Artikel, Aussprache als deutsche Lautstütze mit betonter Silbe in GROSSBUCHSTABEN, Deutsch, und nur wenn nötig ein kurzer Hinweis.",
      "Erfinde keine Wortherkunft. Bleib bei den Endungen, Beispielen und Ausnahmen des Kapitels.",
    ];
  }
  return [
    "Du übst nur das Kapitel unten. Der Lernende schreibt auf Italienisch oder Deutsch.",
    "Korrigiere sanft und knapp. Wenn der Satz stimmt, sag das und lade zum nächsten Satz ein.",
    "Eine Korrektur hat diese Reihenfolge: Italienisch, Aussprache als deutsche Lautstütze mit betonter Silbe in GROSSBUCHSTABEN, Deutsch, und nur wenn nötig ein kurzer Hinweis.",
    "Erfinde keine Wortherkunft. Bleib bei den Sätzen und Wörtern des Kapitels.",
  ];
}

function chatGptUrl() {
  const prompt = [grokSystemPrompt(), oralTask()].join("\n\n");
  const params = new URLSearchParams();
  params.set("q", prompt);
  params.set("temporary-chat", "true");
  params.set("disable_auto_send", "true");
  return `https://chatgpt.com/?${params.toString()}`;
}

function grokSystemPrompt() {
  return [
    "Du bist ein geduldiger Italienischlehrer für Deutschsprachige.",
    ...teacherLines(),
    chapterBrief(),
  ].join("\n\n");
}

function renderChatHandoff() {
  const box = document.createElement("section");
  box.className = "grok-box";
  box.setAttribute("aria-label", "Üben mit ChatGPT");
  const heading = document.createElement("h2");
  heading.textContent = "Üben mit ChatGPT";
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = chatHint();
  const voice = document.createElement("a");
  voice.className = "grok-account";
  voice.href = chatGptUrl();
  voice.target = "_blank";
  voice.rel = "noopener";
  voice.textContent = "Mündlich";
  box.append(heading, hint, voice);
  return box;
}

function grokDetail(data) {
  if (!data) return "";
  if (typeof data.error === "string") return data.error;
  if (data.error && typeof data.error.message === "string") return data.error.message;
  if (typeof data.message === "string") return data.message;
  return "";
}

function grokFailure(status, data) {
  let detail = grokDetail(data);
  if (!detail && data && Object.keys(data).length) {
    try {
      detail = JSON.stringify(data);
    } catch {
      detail = "";
    }
  }
  detail = detail.replace(/xai-[A-Za-z0-9_-]+/g, "xai-…").replace(/sk-[A-Za-z0-9_-]+/g, "sk-…");
  if (detail.length > 280) detail = `${detail.slice(0, 280)}…`;
  const rawCode = data && (typeof data.code === "string" ? data.code : data.error && typeof data.error.code === "string" ? data.error.code : "");
  const code = rawCode && detail.includes(rawCode) === false ? `${rawCode}: ` : "";
  return detail ? `OpenAI ${status}: ${code}${detail}` : `OpenAI ${status}: ohne Fehlertext.`;
}

async function askGrok(text) {
  if (!grokKey().startsWith("sk-")) {
    throw new Error("Dieser Schlüssel beginnt nicht mit sk-. Lege einen OpenAI-Schlüssel über Schlüssel anlegen an.");
  }
  const messages = [
    { role: "system", content: grokSystemPrompt() },
    ...grokHistory.slice(-10),
    { role: "user", content: text },
  ];
  let response;
  try {
    response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${grokKey()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-6.1-terra",
        messages,
        stream: false,
        reasoning_effort: "none",
        max_completion_tokens: 500,
      }),
    });
  } catch {
    throw new Error("Die Verbindung zu OpenAI ist fehlgeschlagen.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(grokFailure(response.status, data));
  const choice = data.choices && data.choices[0] && data.choices[0].message;
  const reply = String((choice && choice.content) || "").trim();
  if (!reply) throw new Error("OpenAI hat keine Antwort geschickt.");
  grokHistory.push({ role: "user", content: text }, { role: "assistant", content: reply });
  if (grokHistory.length > 20) grokHistory.splice(0, grokHistory.length - 20);
  return reply;
}

function renderGrok() {
  const box = document.createElement("section");
  box.className = "grok-box";
  box.setAttribute("aria-label", "Üben mit OpenAI");
  const heading = document.createElement("h2");
  heading.textContent = "Üben mit OpenAI";
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "OpenAI kennt dieses Kapitel und korrigiert dich. Mündlich öffnet einen temporären Chat. Dort die Nachricht absenden.";
  const openKey = document.createElement("button");
  openKey.type = "button";
  openKey.className = "grok-account";
  openKey.textContent = "Schlüssel";
  const voice = document.createElement("a");
  voice.className = "grok-account";
  voice.href = chatGptUrl();
  voice.target = "_blank";
  voice.rel = "noopener";
  voice.textContent = "Mündlich";
  const toolRow = document.createElement("div");
  toolRow.className = "grok-actions";
  toolRow.append(openKey, voice);
  const keyDialog = document.createElement("dialog");
  keyDialog.className = "key-dialog";
  keyDialog.setAttribute("aria-labelledby", "keyDialogTitle");
  const keyHead = document.createElement("div");
  keyHead.className = "pop-head";
  const keyIntro = document.createElement("div");
  const keyLabel = document.createElement("div");
  keyLabel.className = "section-label";
  keyLabel.textContent = "OpenAI";
  const keyTitle = document.createElement("h2");
  keyTitle.id = "keyDialogTitle";
  keyTitle.tabIndex = -1;
  keyTitle.textContent = "Schlüssel";
  keyIntro.append(keyLabel, keyTitle);
  const keyClose = document.createElement("button");
  keyClose.type = "button";
  keyClose.className = "close";
  keyClose.setAttribute("aria-label", "Schließen");
  keyClose.textContent = "×";
  keyHead.append(keyIntro, keyClose);
  const keyBody = document.createElement("div");
  keyBody.className = "pop-body";
  const keyNote = document.createElement("p");
  keyNote.className = "hint";
  keyNote.textContent = "Der Schlüssel bleibt in diesem Browser.";
  const account = document.createElement("a");
  account.className = "grok-account";
  account.href = "https://platform.openai.com/account/api-keys";
  account.target = "_blank";
  account.rel = "noopener noreferrer";
  account.textContent = "Schlüssel anlegen";
  const keyForm = document.createElement("form");
  keyForm.className = "grok-key";
  const keyField = document.createElement("input");
  keyField.type = "password";
  keyField.autocomplete = "off";
  keyField.spellcheck = false;
  keyField.placeholder = "OpenAI-Schlüssel";
  keyField.setAttribute("aria-label", "OpenAI-Schlüssel");
  const reveal = document.createElement("button");
  reveal.type = "button";
  reveal.textContent = "Anzeigen";
  const keyButton = document.createElement("button");
  keyButton.type = "submit";
  const keyStatus = document.createElement("p");
  keyStatus.className = "grok-status";
  const confirmPanel = document.createElement("div");
  confirmPanel.className = "key-confirm";
  confirmPanel.hidden = true;
  const confirmText = document.createElement("p");
  confirmText.textContent = "Diesen Schlüssel aus diesem Browser entfernen?";
  const confirmActions = document.createElement("div");
  confirmActions.className = "grok-actions";
  const confirmYes = document.createElement("button");
  confirmYes.type = "button";
  confirmYes.className = "grok-send";
  confirmYes.textContent = "Entfernen";
  const confirmNo = document.createElement("button");
  confirmNo.type = "button";
  confirmNo.className = "grok-clear";
  confirmNo.textContent = "Abbrechen";
  confirmActions.append(confirmYes, confirmNo);
  confirmPanel.append(confirmText, confirmActions);
  const log = document.createElement("div");
  log.className = "grok-log";
  log.setAttribute("role", "log");
  log.setAttribute("aria-live", "polite");
  const compose = document.createElement("form");
  compose.className = "grok-compose";
  const field = document.createElement("textarea");
  field.rows = 3;
  field.placeholder = "Schreib auf Italienisch oder Deutsch.";
  field.setAttribute("aria-label", "Dein Satz an OpenAI");
  const actions = document.createElement("div");
  actions.className = "grok-actions";
  const send = document.createElement("button");
  send.type = "submit";
  send.className = "grok-send";
  send.textContent = "Senden";
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "grok-clear";
  clear.textContent = "Gespräch leeren";
  actions.append(send, clear);
  compose.append(field, actions);

  function addLine(role, text) {
    const line = document.createElement("p");
    line.className = `grok-line ${role}`;
    const who = document.createElement("span");
    who.className = "grok-who";
    who.textContent = role === "user" ? "Du" : role === "error" ? "Hinweis" : "OpenAI";
    const body = document.createElement("span");
    body.textContent = text;
    line.append(who, body);
    log.append(line);
    log.scrollTop = log.scrollHeight;
    return line;
  }

  function showKeyForm() {
    confirmPanel.hidden = true;
    keyForm.hidden = false;
    keyStatus.hidden = false;
  }

  function refreshKey() {
    const saved = grokKey().length > 0;
    keyField.readOnly = saved;
    if (saved) keyField.value = grokKey();
    reveal.textContent = keyField.type === "text" ? "Verbergen" : "Anzeigen";
    keyButton.textContent = saved ? "Schlüssel entfernen" : "Schlüssel speichern";
    keyStatus.textContent = saved ? "Schlüssel ist in diesem Browser gespeichert." : "Ohne Schlüssel bleibt das Gespräch aus.";
    field.disabled = !saved;
    send.disabled = !saved;
  }

  function removeKey() {
    try {
      localStorage.removeItem(grokKeyName);
    } catch {
      showKeyForm();
      keyStatus.textContent = "Dieser Browser speichert den Schlüssel hier nicht.";
      return;
    }
    keyField.value = "";
    keyField.type = "password";
    keyField.readOnly = false;
    showKeyForm();
    refreshKey();
  }

  keyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (grokKey()) {
      keyForm.hidden = true;
      keyStatus.hidden = true;
      confirmPanel.hidden = false;
      confirmYes.focus();
      return;
    }
    try {
      const value = keyField.value.trim().replace(/^bearer\s+/i, "").replace(/^["']|["']$/g, "");
      if (!value) return;
      localStorage.setItem(grokKeyName, value);
      keyField.value = "";
    } catch {
      keyStatus.textContent = "Dieser Browser speichert den Schlüssel hier nicht.";
      return;
    }
    refreshKey();
  });
  confirmYes.addEventListener("click", removeKey);
  confirmNo.addEventListener("click", showKeyForm);
  reveal.addEventListener("click", () => {
    if (grokKey()) keyField.value = grokKey();
    const show = keyField.type !== "text";
    keyField.type = show ? "text" : "password";
    refreshKey();
    if (show) keyField.select();
  });
  compose.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = field.value.trim();
    if (!text || !grokKey() || send.disabled) return;
    field.value = "";
    addLine("user", text);
    const pending = addLine("assistant", "OpenAI antwortet …");
    send.disabled = true;
    field.disabled = true;
    try {
      const reply = await askGrok(text);
      pending.querySelector("span:last-child").textContent = reply;
    } catch (error) {
      pending.remove();
      addLine("error", error instanceof Error ? error.message : "OpenAI hat nicht geantwortet.");
    }
    refreshKey();
    field.focus();
  });
  clear.addEventListener("click", () => {
    grokHistory.splice(0, grokHistory.length);
    log.replaceChildren();
  });
  function openKeyDialog() {
    showKeyForm();
    keyField.type = "password";
    reveal.textContent = "Anzeigen";
    if (!keyDialog.open) keyDialog.showModal();
    keyTitle.focus();
  }

  openKey.addEventListener("click", openKeyDialog);
  keyClose.addEventListener("click", () => keyDialog.close());
  keyDialog.addEventListener("click", (event) => {
    if (event.target !== keyDialog) return;
    const rect = keyDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) keyDialog.close();
  });
  keyDialog.addEventListener("close", () => {
    showKeyForm();
    keyField.type = "password";
    window.setTimeout(() => openKey.focus(), 0);
  });
  keyForm.append(account, keyField, reveal, keyButton);
  keyBody.append(keyNote, keyForm, keyStatus, confirmPanel);
  keyDialog.append(keyHead, keyBody);
  box.append(heading, hint, toolRow, log, compose, keyDialog);
  refreshKey();
  return box;
}

function renderPronounLesson() {
  const lead = document.createElement("p");
  lead.className = "pronoun-lead";
  lead.textContent = kapitel.lead || "";
  const groups = document.createElement("div");
  groups.className = "pronoun-groups";
  (kapitel.groups || []).forEach((group) => {
    const section = document.createElement("section");
    section.className = "pronoun-group";
    const label = document.createElement("h2");
    label.className = "section-label";
    label.textContent = group.label;
    section.append(label);
    (group.items || []).forEach((item) => {
      const row = document.createElement("article");
      row.className = "pronoun-row";
      const body = document.createElement("div");
      const italian = document.createElement("div");
      italian.className = "it";
      italian.lang = "it";
      fillItalian(italian, item.italian);
      const pronunciation = document.createElement("div");
      pronunciation.className = "pron";
      pronunciation.textContent = item.pronunciation;
      const german = document.createElement("div");
      german.className = "translation";
      german.textContent = item.german;
      body.append(italian, pronunciation, german);
      if (item.note) {
        const note = document.createElement("p");
        note.className = "pronoun-note";
        note.textContent = item.note;
        body.append(note);
      }
      const listen = document.createElement("button");
      listen.type = "button";
      listen.className = "listen";
      listen.dataset.speak = item.italian;
      listen.textContent = "▶";
      listen.setAttribute("aria-pressed", "false");
      listen.setAttribute("aria-label", `${item.italian} auf Italienisch vorlesen`);
      listen.addEventListener("click", () => speakSentence(listen));
      row.append(body, listen);
      section.append(row);
    });
    groups.append(section);
  });
  const parts = [renderHero(), lead, groups, renderChatHandoff()];
  if (kapitel.footerNote || kapitel.footerSignoff) parts.push(renderFooter());
  page.replaceChildren(...parts);
}

function renderNumberLesson() {
  const lead = document.createElement("p");
  lead.className = "pronoun-lead";
  lead.textContent = kapitel.lead || "";
  const groups = document.createElement("div");
  groups.className = "pronoun-groups";
  (kapitel.groups || []).forEach((group) => {
    const section = document.createElement("section");
    section.className = "pronoun-group";
    const label = document.createElement("h2");
    label.className = "section-label";
    label.textContent = group.label;
    section.append(label);
    (group.items || []).forEach((item) => {
      const row = document.createElement("article");
      row.className = "number-row";
      const digit = document.createElement("span");
      digit.className = "num num-zahlen";
      digit.textContent = item.value;
      const body = document.createElement("div");
      const italian = document.createElement("div");
      italian.className = "it";
      italian.lang = "it";
      fillItalian(italian, item.italian);
      const pronunciation = document.createElement("div");
      pronunciation.className = "pron";
      pronunciation.textContent = item.pronunciation;
      const german = document.createElement("div");
      german.className = "translation";
      german.textContent = item.german;
      body.append(italian, pronunciation, german);
      if (item.note) {
        const note = document.createElement("p");
        note.className = "pronoun-note";
        note.textContent = item.note;
        body.append(note);
      }
      const listen = document.createElement("button");
      listen.type = "button";
      listen.className = "listen";
      listen.dataset.speak = item.italian;
      listen.textContent = "▶";
      listen.setAttribute("aria-pressed", "false");
      listen.setAttribute("aria-label", `${item.italian} auf Italienisch vorlesen`);
      listen.addEventListener("click", () => speakSentence(listen));
      row.append(digit, body, listen);
      section.append(row);
    });
    groups.append(section);
  });
  const parts = [renderHero(), lead, groups, renderChatHandoff()];
  if (kapitel.footerNote || kapitel.footerSignoff) parts.push(renderFooter());
  page.replaceChildren(...parts);
}

function appendSpokenWords(parent, items) {
  (items || []).forEach((item) => {
    const word = document.createElement("div");
    word.className = "sound-word";
    const body = document.createElement("div");
    const italian = document.createElement("div");
    italian.className = "it";
    italian.lang = "it";
    fillItalian(italian, item.italian);
    const pronunciation = document.createElement("div");
    pronunciation.className = "pron";
    pronunciation.textContent = item.pronunciation;
    const german = document.createElement("div");
    german.className = "translation";
    german.textContent = item.german;
    body.append(italian, pronunciation, german);
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "listen";
    listen.dataset.speak = item.italian;
    listen.textContent = "▶";
    listen.setAttribute("aria-pressed", "false");
    listen.setAttribute("aria-label", `${item.italian} auf Italienisch vorlesen`);
    listen.addEventListener("click", () => speakSentence(listen));
    word.append(body, listen);
    parent.append(word);
  });
}

function renderSoundLesson() {
  const lead = document.createElement("p");
  lead.className = "pronoun-lead";
  lead.textContent = kapitel.lead || "";
  const groups = document.createElement("div");
  groups.className = "sound-groups";
  (kapitel.groups || []).forEach((group) => {
    const section = document.createElement("section");
    section.className = "sound-group";
    const label = document.createElement("h2");
    label.className = "section-label";
    label.textContent = group.label;
    section.append(label);
    (group.rules || []).forEach((rule) => {
      const row = document.createElement("article");
      row.className = "sound-row";
      const pattern = document.createElement("div");
      pattern.className = "sound-pattern";
      pattern.lang = rule.patternLang || "it";
      pattern.textContent = rule.pattern;
      const sound = document.createElement("div");
      sound.className = "sound-value";
      sound.textContent = rule.sound;
      const example = document.createElement("div");
      example.className = "sound-example";
      appendSpokenWords(example, rule.examples);
      if (rule.exceptions && rule.exceptions.length) {
        const exceptions = document.createElement("p");
        exceptions.className = "exception-label";
        exceptions.textContent = "Ausnahmen";
        example.append(exceptions);
        appendSpokenWords(example, rule.exceptions);
      }
      if (rule.note) {
        const note = document.createElement("p");
        note.className = "pronoun-note";
        note.textContent = rule.note;
        example.append(note);
      }
      row.append(pattern, sound, example);
      section.append(row);
    });
    groups.append(section);
  });
  const parts = [renderHero(), lead, groups, renderChatHandoff()];
  if (kapitel.footerNote || kapitel.footerSignoff) parts.push(renderFooter());
  page.replaceChildren(...parts);
}

function renderDialogLesson() {
  const lower = document.createElement("section");
  lower.className = "lower";
  lower.append(renderGrammar(), renderVocabulary());
  page.replaceChildren(
    renderHero(),
    renderToolbar(),
    renderPhrases(),
    lower,
    renderContext(),
    renderGrok(),
    renderFooter(),
  );
}

function renderUnsupported() {
  const message = document.createElement("p");
  message.textContent = "Für diese Kapitelstruktur gibt es noch keine Form.";
  page.replaceChildren(message);
}

function render() {
  if (!kapitelId) {
    renderHome();
    return;
  }
  if (!kapitel) {
    renderMissing();
    return;
  }
  if (kapitel.struktur === "dialog") renderDialogLesson();
  else if (kapitel.struktur === "pronomen") renderPronounLesson();
  else if (kapitel.struktur === "aussprache" || kapitel.struktur === "geschlecht") renderSoundLesson();
  else if (kapitel.struktur === "zahlen") renderNumberLesson();
  else renderUnsupported();
  mountLessonRating();
}

await loadRatings();
if ("speechSynthesis" in window) speechSynthesis.getVoices();
mountReloadButton();
mountBackButton();
mountQuizButton();
bindDialog();
bindQuiz();
render();
