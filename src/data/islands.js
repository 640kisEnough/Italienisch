/**
 * Lektionen.
 * Neue Lektion: Objekt mit ready: true und href ergänzen, dann eine HTML-Seite
 * mit passendem data-island anlegen. Ohne ready bleibt sie auf der Übersicht unsichtbar.
 */
const TRECCANI = {
  tavolo: "https://www.treccani.it/vocabolario/tavolo/",
  caffe: "https://www.treccani.it/vocabolario/caffe/",
  cornetto: "https://www.treccani.it/vocabolario/cornetto/",
  conto: "https://www.treccani.it/vocabolario/conto/",
};

const icons = {
  tavolo: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="10" width="25" height="8" rx="2" fill="#d6a36b" stroke="currentColor" stroke-width="1.5"/><path d="M8 18 6 29M24 18l2 11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  caffe: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="12" ry="10" fill="#9a6145" stroke="currentColor" stroke-width="1.5"/><path d="M9 22c8-2 7-10 15-12" fill="none" stroke="#f3d8b5" stroke-width="2"/></svg>',
  cornetto: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 25C6 10 18 4 29 6c1 10-7 19-26 19Z" fill="#e6b77d" stroke="currentColor" stroke-width="1.5"/><path d="m9 22 13-12" stroke="#c96f4a" stroke-width="1.5"/></svg>',
  conto: '<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="8" width="21" height="17" rx="4" fill="#e6f0ea" stroke="currentColor" stroke-width="1.5"/><path d="M24 12h3a4 4 0 0 1 0 9h-3M7 5V2m6 3V1m6 4V2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

export const islands = [
  {
    id: "al-bar",
    href: "ordinare-un-caffe.html",
    ready: true,
    number: "01",
    title: "Ordinare un caffè",
    eyebrow: "Italiano per il viaggio",
    summary: "Eine Lektion zum Bestellen von Espresso und Gebäck",
    phrasesLabel: "Sätze für den Cafébesuch",
    phrases: [
      {
        italian: "Buongiorno! Un tavolo per due, per favore.",
        pronunciation: "buon-DJOR-no! un TA-vo-lo per DU-e, per fa-VO-re",
        german: "Guten Tag! Einen Tisch für zwei, bitte.",
      },
      {
        italian: "Vorrei un caffè e un cornetto.",
        pronunciation: "vor-REI un kaf-FE e un kor-NET-to",
        german: "Ich hätte gern einen Espresso und ein Cornetto.",
      },
      {
        italian: "E per me un caffè macchiato, per favore.",
        pronunciation: "e per me un kaf-FE mak-KYA-to, per fa-VO-re",
        german: "Und für mich einen Caffè macchiato, bitte.",
      },
      {
        italian: "Un bicchiere d’acqua, per favore.",
        pronunciation: "un bi-KYE-re DAK-kwa, per fa-VO-re",
        german: "Ein Glas Wasser, bitte.",
      },
      {
        italian: "Che cosa mi consiglia?",
        pronunciation: "ke KOH-sa mi kon-SIL-ya",
        german: "Was empfehlen Sie mir?",
      },
      {
        italian: "Il conto, per favore.",
        pronunciation: "il KON-to, per fa-VO-re",
        german: "Die Rechnung, bitte.",
      },
    ],
    grammar: {
      verb: "volere",
      verbPronunciation: "vo-LE-re",
      verbGloss: "möchten / wollen",
      forms: [
        { person: "ich", italian: "vorrei", pronunciation: "vor-REI", german: "ich hätte gern / möchte" },
        { person: "du", italian: "vorresti", pronunciation: "vor-RES-ti", german: "du hättest gern" },
        { person: "er / sie / höflich Lei", italian: "vorrebbe", pronunciation: "vor-REB-be", german: "er/sie hätte gern; Sie hätten gern" },
        { person: "wir", italian: "vorremmo", pronunciation: "vor-REM-mo", german: "wir hätten gern" },
        { person: "ihr", italian: "vorreste", pronunciation: "vor-RES-te", german: "ihr hättet gern" },
        { person: "sie", italian: "vorrebbero", pronunciation: "vor-REB-be-ro", german: "sie hätten gern" },
      ],
      nouns: [
        { singular: "il conto", plural: "i conti", gender: "maskulin" },
        { singular: "il tavolo", plural: "i tavoli", gender: "maskulin" },
        { singular: "il caffè", plural: "i caffè", gender: "maskulin", note: "Schreibweise im Plural gleich" },
        { singular: "il cornetto", plural: "i cornetti", gender: "maskulin" },
      ],
    },
    vocabulary: [
      { svg: icons.tavolo, italian: "il tavolo", pronunciation: "il TA-vo-lo", german: "der Tisch", plural: "i tavoli" },
      { svg: icons.caffe, italian: "il caffè", pronunciation: "il kaf-FE", german: "der Espresso / Kaffee", plural: "i caffè" },
      { svg: icons.cornetto, italian: "il cornetto", pronunciation: "il kor-NET-to", german: "das Hörnchen", plural: "i cornetti" },
      { svg: icons.conto, italian: "il conto", pronunciation: "il KON-to", german: "die Rechnung", plural: "i conti" },
    ],
    context: {
      before: "In Italien bedeutet ",
      italian: "un caffè",
      after: " im Alltag meist einen Espresso.",
    },
    sources: [
      { label: "tavolo", href: TRECCANI.tavolo },
      { label: "caffè", href: TRECCANI.caffe },
      { label: "cornetto", href: TRECCANI.cornetto },
      { label: "conto", href: TRECCANI.conto },
    ],
    footerNote: "Aussprache als deutsche Lautstütze; Betonung in GROSSBUCHSTABEN.",
    footerSignoff: "Buona ordinazione!",
  },
];

export const wordNotes = {
  buongiorno: {
    pronunciation: "buon-DJOR-no",
    meaning: "Guten Morgen / Guten Tag.",
    grammar: "Grußformel, zusammengesetzt aus buon(o) („gut“) und giorno („Tag“).",
    note: "Tagsüber der übliche Gruß.",
  },
  un: {
    pronunciation: "un",
    meaning: "ein.",
    grammar: "Unbestimmter Artikel, maskulin Singular.",
    note: "Steht hier vor männlichen Nomen: un tavolo, un caffè, un cornetto, un bicchiere.",
  },
  tavolo: {
    pronunciation: "TA-vo-lo",
    meaning: "der Tisch.",
    grammar: "Substantiv, maskulin, Singular. Artikel il oder un. Plural: i tavoli.",
    origin: "Tavolo ist vom verwandten tavola abgeleitet; beide gehen auf lateinisch tabula („Brett, Tafel“) zurück.",
    source: TRECCANI.tavolo,
  },
  tavoli: {
    pronunciation: "TA-vo-li",
    meaning: "die Tische.",
    grammar: "Substantiv, maskulin, Plural von tavolo. Artikel: i.",
    origin: "Tavolo geht über tavola auf lateinisch tabula („Brett, Tafel“) zurück.",
    source: TRECCANI.tavolo,
  },
  per: {
    pronunciation: "per",
    meaning: "für.",
    grammar: "Präposition.",
    note: "per due = für zwei. In per favore gehört per zur festen Bitte „bitte“.",
  },
  due: {
    pronunciation: "DU-e",
    meaning: "zwei.",
    grammar: "Zahlwort.",
    note: "Hier die Personenzahl: un tavolo per due.",
  },
  favore: {
    pronunciation: "fa-VO-re",
    meaning: "bitte, in der Wendung per favore.",
    grammar: "Substantiv, maskulin. per favore ist eine feste Höflichkeitsformel.",
    note: "Wörtlich etwa „aus Freundlichkeit“.",
  },
  vorrei: {
    pronunciation: "vor-REI",
    meaning: "ich hätte gern; ich möchte.",
    grammar: "Konditional Präsens, 1. Person Singular von volere.",
    note: "Die höfliche Form beim Bestellen. Wörtlich etwa „ich würde wollen“.",
  },
  caffè: {
    pronunciation: "kaf-FE",
    meaning: "der Kaffee; beim Bestellen meist ein Espresso.",
    grammar: "Substantiv, maskulin. Artikel il. Plural i caffè, gleiche Schreibweise. Der Akzent markiert die Betonung auf der letzten Silbe.",
    origin: "Das Wort kam über türkisch kahve aus arabisch qahwa.",
    source: TRECCANI.caffe,
  },
  e: {
    pronunciation: "e",
    meaning: "und.",
    grammar: "Konjunktion.",
    note: "Vor einem Vokal bleibt e unverändert: caffè e un cornetto.",
  },
  cornetto: {
    pronunciation: "kor-NET-to",
    meaning: "das Hörnchen, ein süßes Gebäck.",
    grammar: "Substantiv, maskulin, Singular. Artikel il. Plural: i cornetti.",
    note: "Das Doppel-t deutlich sprechen.",
    origin: "Verkleinerungsform von corno („Horn“); der Name erinnert an die gebogene Form.",
    source: TRECCANI.cornetto,
  },
  me: {
    pronunciation: "me",
    meaning: "mich.",
    grammar: "Betontes Personalpronomen, 1. Person Singular.",
    note: "Nach per: per me = für mich. Anders als das unbetonte mi steht me, wenn die Person betont ist.",
  },
  macchiato: {
    pronunciation: "mak-KYA-to",
    meaning: "mit einem Schuss Milch.",
    grammar: "Adjektiv, maskulin Singular, hier bei caffè. Partizip von macchiare, „einen Fleck machen“: die Milch ist nur ein kleiner Fleck im Espresso.",
    note: "Ein caffè macchiato bleibt ein Espresso. Die Milch wird nur angetupft, nicht aufgegossen.",
  },
  bicchiere: {
    pronunciation: "bi-KYE-re",
    meaning: "das Glas.",
    grammar: "Substantiv, maskulin, Singular. Artikel il oder un. Plural: i bicchieri.",
    note: "Zum Espresso bittet man oft um ein Glas Wasser.",
  },
  "d'acqua": {
    pronunciation: "DAK-kwa",
    meaning: "Wasser, in der Wendung un bicchiere d’acqua.",
    grammar: "di („von“) plus acqua („das Wasser“, feminin). Vor dem Vokal wird di zu d’.",
    note: "Zum Kaffee genügt diese Bitte. Am Tisch ist acqua naturale meist eine Flasche stilles Wasser, kein einzelnes Glas.",
  },
  cornetti: {
    pronunciation: "kor-NET-ti",
    meaning: "die Hörnchen.",
    grammar: "Substantiv, maskulin, Plural von cornetto. Artikel: i.",
    origin: "Diminutiv zu corno („Horn“).",
    source: TRECCANI.cornetto,
  },
  che: {
    pronunciation: "ke",
    meaning: "was.",
    grammar: "Fragewort. Zusammen mit cosa: che cosa = was.",
    note: "In diesem Satz Teil der Frage Che cosa mi consiglia?",
  },
  cosa: {
    pronunciation: "KOH-sa",
    meaning: "was.",
    grammar: "Hier Fragewort in che cosa. Als Nomen bedeutet cosa „die Sache“ und ist feminin.",
    note: "che cosa heißt zusammen „was“.",
  },
  mi: {
    pronunciation: "mi",
    meaning: "mir.",
    grammar: "Unbetontes Objektpronomen, 1. Person Singular, Dativ.",
    note: "Steht vor dem Verb: mi consiglia = empfehlen Sie mir.",
  },
  consiglia: {
    pronunciation: "kon-SIL-ya",
    meaning: "empfehlen Sie.",
    grammar: "Indikativ Präsens, 3. Person Singular von consigliare. Höfliche Anrede mit Lei.",
    note: "Die Frage richtet sich an das Personal, nicht an ein du.",
  },
  il: {
    pronunciation: "il",
    meaning: "der.",
    grammar: "Bestimmter Artikel, maskulin Singular.",
    note: "Passt zum grammatischen Geschlecht: il tavolo, il caffè, il cornetto, il conto.",
  },
  i: {
    pronunciation: "i",
    meaning: "die.",
    grammar: "Bestimmter Artikel, maskulin Plural.",
    note: "i tavoli, i caffè, i cornetti, i conti.",
  },
  conto: {
    pronunciation: "KON-to",
    meaning: "die Rechnung.",
    grammar: "Substantiv, maskulin, Singular. Artikel il. Plural: i conti.",
    origin: "Aus spätlateinisch computus („Berechnung“). Ein conto ist ursprünglich etwas, das berechnet wird.",
    source: TRECCANI.conto,
  },
  conti: {
    pronunciation: "KON-ti",
    meaning: "die Rechnungen.",
    grammar: "Substantiv, maskulin, Plural von conto. Artikel: i.",
    origin: "Wie conto aus spätlateinisch computus („Berechnung“).",
    source: TRECCANI.conto,
  },
  volere: {
    pronunciation: "vo-LE-re",
    meaning: "wollen; möchten.",
    grammar: "Infinitiv. Unregelmäßiges Verb. Vorrei ist die höfliche Konditionalform.",
    note: "Beim Bestellen klingt vorrei freundlicher als ein bloßes voglio.",
  },
  vorresti: {
    pronunciation: "vor-RES-ti",
    meaning: "du hättest gern.",
    grammar: "Konditional Präsens, 2. Person Singular von volere.",
    note: "Die du-Form. Für Personal bleibt vorrei oder die Lei-Form vorrebbe passender.",
  },
  vorrebbe: {
    pronunciation: "vor-REB-be",
    meaning: "er/sie hätte gern; Sie hätten gern.",
    grammar: "Konditional Präsens, 3. Person Singular von volere. Dieselbe Form gilt für die höfliche Anrede Lei.",
    note: "Lei vorrebbe un caffè? heißt „Möchten Sie einen Espresso?“.",
  },
  vorremmo: {
    pronunciation: "vor-REM-mo",
    meaning: "wir hätten gern.",
    grammar: "Konditional Präsens, 1. Person Plural von volere.",
    note: "Zum Beispiel, wenn die Bestellung für mehrere Personen gemeinsam kommt.",
  },
  vorreste: {
    pronunciation: "vor-RES-te",
    meaning: "ihr hättet gern.",
    grammar: "Konditional Präsens, 2. Person Plural von volere.",
    note: "Die ihr-Form unter Vertrauten.",
  },
  vorrebbero: {
    pronunciation: "vor-REB-be-ro",
    meaning: "sie hätten gern.",
    grammar: "Konditional Präsens, 3. Person Plural von volere.",
    note: "Für eine Gruppe, über die in der dritten Person gesprochen wird.",
  },
};
