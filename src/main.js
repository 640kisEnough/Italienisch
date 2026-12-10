const reloadStamp = new URL(import.meta.url).searchParams.get("neu");
const islandDataUrl = new URL("./data/islands.js", import.meta.url);
if (reloadStamp) islandDataUrl.searchParams.set("neu", reloadStamp);
const { islands, wordNotes } = await import(islandDataUrl.href);

const page = document.getElementById("page");
const dialog = document.getElementById("wordDialog");
const live = document.getElementById("liveStatus");
const island = islands.find((item) => item.id === page.dataset.island && item.ready);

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
  const source = document.getElementById("wordSource");
  originPanel.hidden = true;
  originButton.setAttribute("aria-expanded", "false");
  originText.textContent = origin;
  if (origin) {
    originButton.hidden = false;
  } else {
    originButton.hidden = true;
  }
  if (info.source) {
    source.href = info.source;
    source.hidden = false;
  } else {
    source.hidden = true;
    source.removeAttribute("href");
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

function renderHero() {
  const hero = document.createElement("header");
  hero.className = "hero";
  const site = document.createElement("p");
  site.className = "site-name";
  site.textContent = "Italian Language Islands";
  const eyebrow = document.createElement("div");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = `${island.eyebrow} · ${island.number}`;
  const heading = document.createElement("h1");
  heading.lang = "it";
  heading.textContent = island.title;
  const summary = document.createElement("p");
  summary.textContent = island.summary;
  const sun = document.createElement("div");
  sun.className = "sun";
  sun.setAttribute("aria-hidden", "true");
  hero.append(site, eyebrow, heading, summary, sun);
  document.title = `${island.title} — Italian Language Islands`;
  return hero;
}

function renderNav() {
  const nav = document.createElement("nav");
  nav.className = "island-nav";
  nav.setAttribute("aria-label", "Sprachinseln");
  const label = document.createElement("span");
  label.className = "section-label";
  label.textContent = "Sprachinseln";
  const links = document.createElement("div");
  links.className = "island-links";
  islands.filter((item) => item.ready).forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.lang = "it";
    link.textContent = item.title;
    if (item.id === island.id) link.setAttribute("aria-current", "page");
    links.append(link);
  });
  nav.append(label, links);
  return nav;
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
      const number = button.dataset.sentenceNumber || "";
      const sentence = button.dataset.speak || "";
      button.setAttribute(
        "aria-label",
        visible
          ? `Satz ${number} auf Italienisch vorlesen: ${sentence}`
          : `Satz ${number} auf Italienisch vorlesen`,
      );
    });
    announce(visible
      ? "Italienische Dialogsätze eingeblendet."
      : "Italienische Dialogsätze ausgeblendet. Deutsch und Aussprache bleiben sichtbar.");
  });
  bar.append(copy, toggle);
  return bar;
}

function renderPhrases() {
  const section = document.createElement("section");
  section.className = "phrases";
  section.id = "dialogPhrases";
  section.setAttribute("aria-label", island.phrasesLabel);
  island.phrases.forEach((phrase, index) => {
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
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "listen";
    listen.dataset.speak = phrase.italian;
    listen.dataset.sentenceNumber = String(index + 1);
    listen.setAttribute("aria-pressed", "false");
    listen.setAttribute("aria-label", `Satz ${index + 1} auf Italienisch vorlesen: ${phrase.italian}`);
    listen.title = "Vorlesen";
    listen.textContent = "▶";
    listen.addEventListener("click", () => speakSentence(listen));
    article.append(num, text, listen);
    section.append(article);
  });
  return section;
}

function renderGrammar() {
  const panel = document.createElement("article");
  panel.className = "panel";
  const kicker = document.createElement("h2");
  kicker.textContent = "Formen zum Mitnehmen";
  const heading = document.createElement("h3");
  const verb = document.createElement("span");
  verb.lang = "it";
  fillItalian(verb, island.grammar.verb);
  heading.append(verb, ` · ${island.grammar.verbGloss}`);
  const pron = document.createElement("p");
  pron.className = "pron";
  pron.textContent = island.grammar.verbPronunciation;
  const lead = document.createElement("p");
  lead.className = "subtle";
  const vorrei = document.createElement("span");
  vorrei.lang = "it";
  fillItalian(vorrei, "Vorrei");
  const volere = document.createElement("span");
  volere.lang = "it";
  fillItalian(volere, "volere");
  lead.append(
    vorrei,
    " ist die höfliche Konditionalform von ",
    volere,
    " und entspricht beim Bestellen etwa „Ich hätte gern“.",
  );
  const forms = document.createElement("div");
  forms.className = "forms";
  island.grammar.forms.forEach((form) => {
    const card = document.createElement("div");
    card.className = "form";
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
    card.append(person, italian, pronunciation, german);
    forms.append(card);
  });
  const nouns = document.createElement("div");
  nouns.className = "noun-note";
  const nounLabel = document.createElement("strong");
  nounLabel.textContent = "Nomen";
  const list = document.createElement("ul");
  list.className = "noun-list";
  island.grammar.nouns.forEach((noun) => {
    const item = document.createElement("li");
    const singular = document.createElement("span");
    singular.lang = "it";
    fillItalian(singular, noun.singular);
    const plural = document.createElement("span");
    plural.lang = "it";
    fillItalian(plural, noun.plural);
    item.append(singular, ` (${noun.gender}) → `, plural);
    if (noun.note) item.append(` — ${noun.note}`);
    list.append(item);
  });
  nouns.append(nounLabel, list);
  panel.append(kicker, heading, pron, lead, forms, nouns);
  return panel;
}

function renderVocabulary() {
  const panel = document.createElement("article");
  panel.className = "panel white";
  const heading = document.createElement("h2");
  heading.textContent = "Parole chiave";
  const grid = document.createElement("div");
  grid.className = "vocab";
  island.vocabulary.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "vocab-card";
    const holder = document.createElement("div");
    holder.innerHTML = entry.svg;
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
  fillItalian(italian, island.context.italian);
  aside.append(label, ` ${island.context.before}`, italian, island.context.after);
  return aside;
}

function renderSources() {
  const paragraph = document.createElement("p");
  paragraph.className = "sources";
  paragraph.append("Wortherkünfte: ");
  island.sources.forEach((source, index) => {
    if (index > 0) paragraph.append(", ");
    const link = document.createElement("a");
    link.href = source.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.lang = "it";
    link.textContent = source.label;
    paragraph.append(link);
  });
  paragraph.append(" · Treccani, Vocabolario online.");
  return paragraph;
}

function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "foot";
  const note = document.createElement("span");
  note.textContent = island.footerNote;
  const signoff = document.createElement("span");
  signoff.lang = "it";
  signoff.textContent = island.footerSignoff;
  footer.append(note, signoff);
  return footer;
}

let activeUtterance = null;

function italianVoice() {
  const voices = speechSynthesis.getVoices();
  return voices.find((voice) => voice.localService && (voice.lang || "").toLowerCase().startsWith("it"))
    || voices.find((voice) => (voice.lang || "").toLowerCase().startsWith("it"))
    || null;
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

function bindDialog() {
  document.getElementById("wordOriginButton").addEventListener("click", () => {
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
  message.textContent = "Diese Sprachinsel ist noch nicht angelegt.";
  page.replaceChildren(message);
}

function render() {
  if (!island) {
    renderMissing();
    return;
  }
  const lower = document.createElement("section");
  lower.className = "lower";
  lower.append(renderGrammar(), renderVocabulary());
  page.replaceChildren(
    renderHero(),
    renderNav(),
    renderToolbar(),
    renderPhrases(),
    lower,
    renderContext(),
    renderSources(),
    renderFooter(),
  );
}

if ("speechSynthesis" in window) speechSynthesis.getVoices();
mountReloadButton();
bindDialog();
render();
