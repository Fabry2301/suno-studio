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
