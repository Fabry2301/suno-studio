import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildLyricsRequest, buildStyleRequest, buildSongRequest, buildRevisionRequest, manualPrompt, REVISION_ACTIONS,
} from "../docs/js/prompts.js";

const base = { theme: "una casa al mare venduta", language: "it" };

const strict = (schema) => {
  // Ogni oggetto dello schema deve essere chiuso e con tutti i campi obbligatori.
  if (schema.type === "object") {
    assert.equal(schema.additionalProperties, false);
    assert.deepEqual([...schema.required].sort(), Object.keys(schema.properties).sort());
    Object.values(schema.properties).forEach(strict);
  }
  if (schema.type === "array") strict(schema.items);
};

test("testo con artista: ne imita la scrittura senza copiare né nominarlo", () => {
  const r = buildLyricsRequest({ ...base, artist: "Renato Zero" });
  assert.match(r.user, /Renato Zero/);
  assert.match(r.user, /non usare né parafrasare/i);
  assert.match(r.user, /non nominare/i);
  assert.equal(r.effort, "high");
  assert.deepEqual(Object.keys(r.schema.properties).sort(), ["lyrics", "title"]);
  strict(r.schema);
});

test("testo senza artista: nessun riferimento di stile", () => {
  assert.doesNotMatch(buildLyricsRequest(base).user, /ispirat/i);
});

test("testo in varianti: schema con tre proposte", () => {
  const r = buildLyricsRequest(base, { variants: true });
  assert.ok(r.schema.properties.variants);
  assert.match(r.user, /tre proposte/i);
  strict(r.schema);
});

test("style: chiede avoid_names, inglese e limite di 1000 caratteri", () => {
  const r = buildStyleRequest({ ingredients: "dreamy pop, 90 BPM", artist: "Renato Zero" });
  assert.ok(r.schema.required.includes("avoid_names"));
  assert.match(r.system, /English/);
  assert.match(r.system, /1000/);
  assert.match(r.user, /Renato Zero/);
  assert.equal(r.effort, "medium");
  strict(r.schema);
});

test("style in varianti: tre proposte con etichetta", () => {
  const r = buildStyleRequest({ ingredients: "x" }, { variants: true });
  assert.ok(r.schema.properties.variants.items.properties.label);
  strict(r.schema);
});

test("canzone completa: titolo, style e testo nella stessa risposta", () => {
  const r = buildSongRequest({ ...base, artist: "Renato Zero", ingredients: "glam pop" });
  for (const k of ["title", "style", "exclude", "structure", "lyrics", "avoid_names"]) assert.ok(r.schema.properties[k], k);
  assert.match(r.user, /Renato Zero/);
  strict(r.schema);
});

test("ritocco: serve un testo di partenza", () => {
  assert.throws(() => buildRevisionRequest({ lyrics: "  ", action: "raw" }), /testo/i);
});

test("ritocco: ogni azione dà un'istruzione diversa e include il testo", () => {
  const users = REVISION_ACTIONS.map((action) =>
    buildRevisionRequest({ lyrics: "[Verse]\nriga", title: "T", action, note: "più ironia" }).user);
  assert.equal(new Set(users).size, REVISION_ACTIONS.length);
  users.forEach((u) => assert.match(u, /\[Verse\]\nriga/));
  assert.match(users[REVISION_ACTIONS.indexOf("custom")], /più ironia/);
});

test("prompt manuale: leggibile, senza JSON", () => {
  const style = manualPrompt(buildStyleRequest({ ingredients: "x" }));
  assert.doesNotMatch(style, /JSON/);
  assert.match(style, /Style of Music/);
  const song = manualPrompt(buildSongRequest(base));
  assert.match(song, /Lyrics/);
  assert.match(song, /Titolo/);
});

import { parseManualAnswer } from "../docs/js/prompts.js";

test("parseManualAnswer legge la risposta incollata da Claude", () => {
  const text = "Titolo: Sale\nStyle of Music: glam pop, 90 BPM.\nExclude Styles: auto-tune\nStruttura: [Intro] [Verse] [Chorus]\nLyrics:\n[Verse]\nriga uno\n\n[Chorus]\nriga due";
  const r = parseManualAnswer(text);
  assert.equal(r.title, "Sale");
  assert.equal(r.style, "glam pop, 90 BPM.");
  assert.equal(r.exclude, "auto-tune");
  assert.deepEqual(r.structure, ["[Intro]", "[Verse]", "[Chorus]"]);
  assert.equal(r.lyrics, "[Verse]\nriga uno\n\n[Chorus]\nriga due");
});

test("parseManualAnswer: con varianti prende la prima, tollera markdown", () => {
  const text = "Proposta 1\n**Titolo:** Uno\n**Lyrics:**\n[Verse]\na\n\nProposta 2\nTitolo: Due\nLyrics:\n[Verse]\nb";
  const r = parseManualAnswer(text);
  assert.equal(r.title, "Uno");
  assert.equal(r.lyrics, "[Verse]\na");
});

test("parseManualAnswer: testo senza etichette diventa il testo della canzone", () => {
  assert.deepEqual(parseManualAnswer("[Verse]\nsolo testo"), { lyrics: "[Verse]\nsolo testo" });
});

test("style ricco (predefinito): concept, blocchi etichettati, niente negazioni nello style", () => {
  const r = buildStyleRequest({ ingredients: "x" });
  for (const label of ["Tempo:", "Tonality:", "Voice:", "Instrumentation:", "Production:", "Signature moments:", "Arc:"])
    assert.ok(r.system.includes(label), label);
  assert.match(r.system, /concept name/);
  assert.match(r.system, /Negatives .* belong in Exclude Styles/);
  assert.match(r.system, /pseudo-science/);
});

test("style compatto: niente blocchi etichettati, stesse regole sui nomi", () => {
  const r = buildStyleRequest({ ingredients: "x", format: "compact" });
  assert.doesNotMatch(r.system, /Signature moments:/);
  assert.match(r.system, /Never write the name/);
  assert.match(r.system, /1000/);
});

test("canzone ricca: arco e momenti firma legati alle sezioni del testo", () => {
  assert.match(buildSongRequest(base).system, /signature moment/i);
  assert.doesNotMatch(buildSongRequest({ ...base, format: "compact" }).system, /Signature moments:/);
});

test("varianti ricche: ogni proposta con il suo concept", () => {
  assert.match(buildStyleRequest({ ingredients: "x" }, { variants: true }).user, /own concept/);
});

test("testo: poetico e con frasi ad effetto, ma ancorato al parlato", () => {
  const { system } = buildLyricsRequest(base);
  assert.match(system, /persona che parla/);
  assert.match(system, /al massimo una per strofa/);
  assert.match(system, /frasi ad effetto/);
  for (const a of ["natural", "poetic", "emotional", "punchlines"]) assert.ok(REVISION_ACTIONS.includes(a), a);
});

test("testo di partenza dell'autore: incluso nella richiesta, tema facoltativo", () => {
  const src = "Mio padre vendeva il sale\ne contava i soldi due volte.";
  const r = buildLyricsRequest({ theme: "", source: src, language: "it" });
  assert.ok(r.user.includes(src));
  assert.match(r.user, /Testo di partenza dell'autore/);
  assert.match(r.user, /ricavalo dal testo di partenza/);
  assert.doesNotMatch(buildLyricsRequest(base).user, /Testo di partenza/);
  assert.ok(buildSongRequest({ theme: "x", source: src }).user.includes(src));
});

test("testo: scarta le idee ovvie prima di scrivere", () => {
  assert.match(buildLyricsRequest(base).system, /prime tre idee/);
});

test("genere nel testo: il rap chiede barre, rime fitte e hook; senza genere niente indicazioni", () => {
  const rap = buildLyricsRequest({ ...base, genre: "hiphop", genreLabel: "Hip-hop / Rap" }).user;
  assert.match(rap, /Genere \/ stile del brano: Hip-hop \/ Rap/);
  assert.match(rap, /barre/);
  assert.match(rap, /punchline/);
  assert.match(rap, /hook/);
  assert.doesNotMatch(buildLyricsRequest(base).user, /Genere \/ stile del brano/);
  const mix = buildLyricsRequest({ ...base, genre: "", genreLabel: "neo-classical meets bossa nova" }).user;
  assert.match(mix, /neo-classical meets bossa nova/);
  assert.match(mix, /adatte a questo genere/);
});

test("genere nel testo: ogni genere del catalogo ha indicazioni di scrittura", async () => {
  const { GENRES } = await import("../docs/js/catalog.js");
  const { GENRE_LYRIC_NOTES } = await import("../docs/js/prompts.js");
  const senza = Object.keys(GENRES).filter((k) => !GENRE_LYRIC_NOTES[k]);
  assert.deepEqual(senza, []);
});
