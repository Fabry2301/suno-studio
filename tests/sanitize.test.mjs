import { test } from "node:test";
import assert from "node:assert/strict";
import { stripNames, clampStyle } from "../docs/js/sanitize.js";

test("toglie il nome dell'artista senza lasciare virgole o spazi doppi", () => {
  const out = stripNames("warm vocals like Renato Zero, theatrical", ["Renato Zero"]);
  assert.ok(!/renato zero/i.test(out), out);
  assert.ok(!/,\s*,|  /.test(out), out);
});

test("ignora maiuscole e il genitivo inglese", () => {
  const out = stripNames("In the vein of RENATO ZERO's glam ballads.", ["Renato Zero"]);
  assert.ok(!/renato|zero/i.test(out), out);
  assert.match(out, /glam ballads/);
});

test("ignora gli accenti", () => {
  const out = stripNames("dreamy like Mina and Battiato.", ["Battiàto", "MINA"]);
  assert.ok(!/battiato|mina/i.test(out), out);
});

test("gestisce nomi con caratteri speciali", () => {
  const out = stripNames("riffs like AC/DC, attitude like P!nk.", ["AC/DC", "P!nk"]);
  assert.ok(!out.includes("AC/DC") && !out.includes("P!nk"), out);
});

test("non tocca parole che contengono il nome", () => {
  assert.equal(stripNames("cinematic strings.", ["Cinema"]), "cinematic strings.");
});

test("senza nomi il testo resta uguale", () => {
  const t = "lush strings, warm bass.";
  assert.equal(stripNames(t, []), t);
  assert.equal(stripNames(t, ["", "  "]), t);
});

test("clampStyle lascia invariato un testo corto", () => {
  assert.equal(clampStyle("short. text."), "short. text.");
});

test("clampStyle taglia all'ultima frase completa entro il limite", () => {
  const long = Array.from({ length: 40 }, (_, i) => `sentence number ${i} with words`).join(". ") + ".";
  const out = clampStyle(long, 1000);
  assert.ok(long.length > 1000);
  assert.ok(out.length <= 1000, String(out.length));
  assert.ok(out.endsWith("."));
  assert.ok(long.startsWith(out.slice(0, -1)));
});

test("clampStyle taglia anche un testo senza punti", () => {
  assert.ok(clampStyle("a".repeat(1500), 1000).length <= 1000);
});

import { cleanStyleText } from "../docs/js/sanitize.js";

test("clampStyle non butta via quasi tutto se l'unico punto è all'inizio", () => {
  const long = "Melancholic Italian cantautorato. " + Array.from({ length: 80 }, (_, i) => `descriptor number ${i}`).join(", ");
  const out = clampStyle(long, 1000);
  assert.ok(out.length <= 1000, String(out.length));
  assert.ok(out.length > 600, `troppo corto: ${out.length}`);
  assert.ok(!/\bdescriptor numb$|\w$/.test(out.slice(-1)) || out.endsWith("."), out.slice(-20));
});

test("clampStyle senza punti né virgole non taglia a metà parola", () => {
  const words = Array.from({ length: 300 }, () => "word").join(" ");
  const out = clampStyle(words, 1000);
  assert.ok(out.length <= 1000);
  assert.match(out, /word\.$/);
});

test("cleanStyleText: i titoli di una parola non cancellano parole comuni", () => {
  const out = cleanStyleText("psychedelic rock, odd time signatures, long echoes, slow tempo", "Pink Floyd", ["Pink Floyd", "Time", "Echoes"]);
  assert.equal(out, "psychedelic rock, odd time signatures, long echoes, slow tempo");
});

test("cleanStyleText: toglie i titoli scritti come nomi propri e l'artista in ogni forma", () => {
  const out = cleanStyleText("glam like RENATO ZERO's Triangolo era, The Wall-style choirs, Echoes vibe.", "Renato Zero", ["Triangolo", "The Wall", "Echoes"]);
  for (const bad of [/renato/i, /Triangolo/, /The Wall/, /Echoes/]) assert.doesNotMatch(out, bad, out);
});
