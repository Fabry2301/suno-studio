import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { generateMusicPrompt } from "../docs/js/music.js";
import { GENRES } from "../docs/js/catalog.js";

const golden = JSON.parse(readFileSync(new URL("./golden.json", import.meta.url), "utf8"));

test("stesso risultato a parità di seed (versione 3 del catalogo) (cantautorato)", () => {
  const r = generateMusicPrompt({ genre: "cantautorato", mood: "malinconico", vocals: "maschile", boldness: 3, seed: 42 });
  assert.deepEqual(r, golden.s42);
});

test("stesso risultato a parità di seed con tutti i campi (jazz strumentale)", () => {
  const r = generateMusicPrompt({ genre: "jazz", mood: "oscuro", vocals: "strumentale", boldness: 1, seed: 7, era: "1970s", bpm: 100, extra: "night drive" });
  assert.deepEqual(r, golden.s7);
});

test("lo stesso seed dà lo stesso style", () => {
  const req = { genre: "pop", mood: "euforico", vocals: "femminile", boldness: 2, seed: 123 };
  assert.equal(generateMusicPrompt(req).style, generateMusicPrompt(req).style);
});

test("lo style non supera mai 1000 caratteri", () => {
  for (const genre of Object.keys(GENRES))
    for (const vocals of ["femminile", "maschile", "duetto", "coro", "strumentale"])
      for (const boldness of [1, 2, 3]) {
        const r = generateMusicPrompt({ genre, vocals, boldness, extra: "x".repeat(300) });
        assert.ok(r.style.length <= 1000, `${genre}/${vocals}/${boldness}: ${r.style.length}`);
      }
});

test("strumentale: niente voce e niente strofe", () => {
  const r = generateMusicPrompt({ genre: "rock", vocals: "strumentale", boldness: 3, seed: 5 });
  assert.match(r.style, /instrumental, no vocals/);
  assert.ok(!r.structure.includes("[Verse]"));
});

import { rulesKey } from "../docs/js/music.js";

test("rulesKey cambia quando cambiano le scelte e non per il seed casuale", () => {
  const a = { genre: "pop", mood: "malinconico", vocals: "femminile", era: "", boldness: 2, bpm: null, seed: null, extra: "" };
  assert.equal(rulesKey(a), rulesKey({ ...a }));
  assert.notEqual(rulesKey(a), rulesKey({ ...a, genre: "jazz" }));
  assert.notEqual(rulesKey(a), rulesKey({ ...a, mood: "oscuro" }));
  assert.notEqual(rulesKey(a), rulesKey({ ...a, seed: 5 }));
});

test("formato ricco: concept, blocchi, momento firma e arco, entro 1000 caratteri", () => {
  for (const genre of Object.keys(GENRES))
    for (const vocals of ["femminile", "strumentale"])
      for (const boldness of [1, 2, 3]) {
        const r = generateMusicPrompt({ genre, mood: "sognante", vocals, boldness, format: "rich", extra: "x".repeat(200) });
        assert.ok(r.style.length <= 1000, `${genre}/${vocals}/${boldness}: ${r.style.length}`);
        assert.match(r.style, /built around "[^"]+": /);
        assert.match(r.style, /Voice: /);
        assert.match(r.style, /Arc: .+ → /);
      }
  const r = generateMusicPrompt({ genre: "folk", mood: "intimo", vocals: "strumentale", boldness: 2, format: "rich", seed: 9 });
  assert.match(r.style, /Instrumental only/);
  assert.match(r.style, /Signature moments: /);
  assert.doesNotMatch(r.style.match(/Signature moments: [^.]*/)[0], /chorus/i);
});

test("formato ricco: stesso seed, stesso style; il compatto non cambia", () => {
  const req = { genre: "pop", mood: "euforico", vocals: "femminile", boldness: 2, seed: 123 };
  const rich = generateMusicPrompt({ ...req, format: "rich" });
  assert.equal(rich.style, generateMusicPrompt({ ...req, format: "rich" }).style);
  assert.deepEqual(rich.structure, generateMusicPrompt(req).structure);
  assert.equal(generateMusicPrompt({ ...req, format: "compact" }).style, generateMusicPrompt(req).style);
  assert.notEqual(rulesKey({ ...req, format: "rich" }), rulesKey({ ...req, format: "compact" }));
});

test("nuove scelte: strumenti, suono e tonalità entrano nello style", () => {
  const base = { genre: "folk", mood: "sereno", vocals: "femminile", boldness: 2, seed: 11 };
  for (const format of ["compact", "rich"]) {
    const r = generateMusicPrompt({ ...base, format, lead: "pedal steel", second: "kora", production: "lofi", key: "D" });
    assert.match(r.style, /pedal steel/);
    assert.match(r.style, /kora/);
    assert.match(r.style, /lead/);
    assert.match(r.style, /\bD (Ionian|Lydian|Mixolydian)/);
    assert.ok(r.style.length <= 1000);
  }
  const lofi = generateMusicPrompt({ ...base, production: "lofi" });
  assert.match(lofi.style, /cassette|tape hiss|bit-crushed|vinyl/);
  const plain = { genre: "pop", vocals: "femminile", era: "", boldness: 2, bpm: null, seed: 1, extra: "" };
  assert.notEqual(rulesKey(plain), rulesKey({ ...plain, lead: "oud" }));
  assert.notEqual(rulesKey(plain), rulesKey({ ...plain, key: "A" }));
});

test("ogni atmosfera ha concept e archi; ogni strumento ha una tecnica", async () => {
  const { MOODS, CONCEPTS, ARCS, TECHNIQUES, CLICHES_BY_GENRE } = await import("../docs/js/catalog.js");
  for (const k of Object.keys(MOODS)) { assert.ok(CONCEPTS[k]?.length, k); assert.ok(ARCS[k]?.length, k); }
  for (const [k, g] of Object.entries(GENRES)) {
    assert.ok(CLICHES_BY_GENRE[k], k);
    for (const i of g.instruments) assert.ok(TECHNIQUES[i], i);
  }
  for (const mood of Object.keys(MOODS))
    for (const genre of Object.keys(GENRES)) {
      const r = generateMusicPrompt({ genre, mood, vocals: "strumentale", boldness: 3, format: "rich", extra: "x".repeat(200) });
      assert.ok(r.style.length <= 1000, `${genre}/${mood}`);
    }
});

test("Sorprendimi: genere e atmosfera vuoti li sceglie il seed, e restano gli stessi con lo stesso seed", () => {
  const req = { genre: "", mood: "", vocals: "femminile", boldness: 2, format: "rich", seed: 5 };
  const a = generateMusicPrompt(req), b = generateMusicPrompt(req);
  assert.deepEqual(a, b);
  assert.ok(GENRES[a.details.genreKey]);
  const kinds = new Set(Array.from({ length: 60 }, (_, i) => generateMusicPrompt({ ...req, seed: i + 1 }).details.genreKey));
  assert.ok(kinds.size >= 10, `generi diversi: ${kinds.size}`);
});

test("varietà: tanti concept diversi e nessuno domina", () => {
  const counts = {};
  for (let i = 1; i <= 200; i++) {
    const s = generateMusicPrompt({ genre: "", mood: "", vocals: "femminile", boldness: 2, format: "rich", seed: i }).style;
    const name = /built around "([^"]+)"/.exec(s)?.[1];
    counts[name] = (counts[name] || 0) + 1;
  }
  assert.ok(Object.keys(counts).length >= 40, `concept distinti: ${Object.keys(counts).length}`);
  assert.ok(Math.max(...Object.values(counts)) <= 20);
});

test("strumentale: nessun momento firma che parla di voci", () => {
  for (let i = 1; i <= 200; i++) {
    const { style } = generateMusicPrompt({ genre: "jazz", mood: "sereno", vocals: "strumentale", boldness: 2, format: "rich", seed: i });
    assert.doesNotMatch(style.split("Signature moments:")[1] || "", /a cappella|vocal|voices|sung/i);
  }
});
