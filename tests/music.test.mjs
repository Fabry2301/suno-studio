import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { generateMusicPrompt } from "../docs/js/music.js";
import { GENRES } from "../docs/js/catalog.js";

const golden = JSON.parse(readFileSync(new URL("./golden.json", import.meta.url), "utf8"));

test("stesso risultato della versione precedente a parità di seed (cantautorato)", () => {
  const r = generateMusicPrompt({ genre: "cantautorato", mood: "malinconico", vocals: "maschile", boldness: 3, seed: 42 });
  assert.deepEqual(r, golden.s42);
});

test("stesso risultato della versione precedente con tutti i campi (jazz strumentale)", () => {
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
