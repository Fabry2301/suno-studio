import { test } from "node:test";
import assert from "node:assert/strict";
import { createArchive, ARCHIVE_KEY } from "../docs/js/archive.js";

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
    data,
  };
}

const song = { title: "Sale", style: "s", exclude: "e", structure: ["[Verse]"], lyrics: "l", artist: "Renato Zero", theme: "mare" };

test("usa la chiave suno-studio-archive", () => {
  assert.equal(ARCHIVE_KEY, "suno-studio-archive");
});

test("salva e ritrova una canzone con id e data", () => {
  const storage = memoryStorage();
  const a = createArchive(storage);
  const saved = a.save(song);
  assert.ok(saved.id && saved.savedAt);
  assert.equal(a.list()[0].title, "Sale");
  assert.ok(storage.data[ARCHIVE_KEY]);
});

test("la lista parte dalla più recente", async () => {
  const a = createArchive(memoryStorage());
  a.save({ ...song, title: "Prima" });
  await new Promise((r) => setTimeout(r, 5));
  a.save({ ...song, title: "Seconda" });
  assert.deepEqual(a.list().map((s) => s.title), ["Seconda", "Prima"]);
});

test("elimina una canzone", () => {
  const a = createArchive(memoryStorage());
  const { id } = a.save(song);
  a.remove(id);
  assert.equal(a.list().length, 0);
});

test("esporta e reimporta su un archivio vuoto", () => {
  const a = createArchive(memoryStorage());
  a.save(song);
  const b = createArchive(memoryStorage());
  assert.equal(b.importJson(a.exportJson()), 1);
  assert.equal(b.list()[0].title, "Sale");
});

test("importare due volte lo stesso file non duplica", () => {
  const a = createArchive(memoryStorage());
  a.save(song);
  const json = a.exportJson();
  const b = createArchive(memoryStorage());
  b.importJson(json);
  b.importJson(json);
  assert.equal(b.list().length, 1);
});

test("file d'importazione non valido", () => {
  const a = createArchive(memoryStorage());
  assert.throws(() => a.importJson("non è json"), /File non valido/);
  assert.throws(() => a.importJson('{"a":1}'), /File non valido/);
});

test("archivio corrotto: lista vuota", () => {
  const a = createArchive(memoryStorage({ [ARCHIVE_KEY]: "{rotto" }));
  assert.deepEqual(a.list(), []);
});

test("memoria del browser non disponibile: errore chiaro al salvataggio", () => {
  const broken = { getItem: () => { throw new Error("denied"); }, setItem: () => { throw new Error("quota"); }, removeItem() {} };
  const a = createArchive(broken);
  assert.deepEqual(a.list(), []);
  assert.throws(() => a.save(song), /Impossibile salvare/);
});
