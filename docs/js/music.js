// Generatore a regole dei prompt di stile (funziona offline).
import {
  STYLE_MAX_CHARS, GENRES, MOODS, MELODY, HARMONY, RHYTHM, VOCALS, VOCAL_DETAILS,
  PRODUCTION, ARRANGEMENT, ERAS, CLICHES_BY_GENRE, CLICHES_COMMON,
  CONCEPTS, TECHNIQUES, SIGNATURE_MOMENTS, ARCS, PRODUCTION_STYLES, KEYS,
  CONCEPTS_ANY, ARCS_ANY, SIGNATURE_MOMENTS_MORE, SIGNATURE_MOMENTS_VOCAL, VOCAL_DETAILS_MORE,
  MELODY_MORE, HARMONY_MORE, RHYTHM_MORE, PRODUCTION_MORE, ARRANGEMENT_MORE, ADJECTIVES_MORE,
} from "./catalog.js";

// Generatore pseudo-casuale con seed (mulberry32): stesso seed = stesso prompt.
export function makeRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    choice: (arr) => arr[Math.floor(next() * arr.length)],
    sample(arr, k) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, Math.min(k, copy.length));
    },
  };
}

const uniq = (arr) => [...new Set(arr)];

function structureFor(rng, boldness, instrumental) {
  const v = instrumental ? "[Instrumental Section]" : "[Verse]";
  const c = instrumental ? "[Main Theme]" : "[Chorus]";
  const templates = [
    ["[Intro]", v, "[Pre-Chorus]", c, v, c, "[Bridge]", c, "[Outro]"],
    ["[Intro]", c, v, "[Pre-Chorus]", c, "[Breakdown]", "[Bridge]", c, "[Outro]"],
    ["[Intro]", v, v, c, "[Interlude]", v, c, "[Coda]"],
    ["[Intro]", v, c, "[Instrumental Break]", v, c, "[Bridge]", "[Final Chorus]", "[Fade Out]"],
    ["[Cold Open]", v, "[Pre-Chorus]", c, "[Post-Chorus]", v, c, "[Bridge]", "[Breakdown]", c, "[Outro]"],
  ];
  return rng.choice(boldness === 1 ? templates.slice(0, 2) : templates);
}

/** Impronta delle scelte dell'utente: cambia se cambia qualcosa che altera gli ingredienti. */
export function rulesKey(req) {
  return JSON.stringify([
    req.genre, req.mood, req.vocals, req.era || "", req.boldness,
    req.bpm ?? null, req.seed ?? null, (req.extra || "").trim(), req.format || "compact",
    req.lead || "", req.second || "", req.production || "", req.key || "",
  ]);
}

function fitTo(parts, dropOrder) {
  // parts: [{ key, text }]. Se sfora il limite, toglie le parti meno importanti secondo dropOrder.
  const live = parts.filter((p) => p.text);
  const join = () => live.map((p) => p.text).join(". ") + ".";
  let style = join();
  for (const key of dropOrder) {
    if (style.length <= STYLE_MAX_CHARS) break;
    const i = live.findIndex((p) => p.key === key);
    if (i >= 0) { live.splice(i, 1); style = join(); }
  }
  if (style.length > STYLE_MAX_CHARS) style = style.slice(0, STYLE_MAX_CHARS - 1) + ".";
  return style;
}

function compactStyle(c) {
  // Ordine pensato per Suno: le prime parole pesano di piu.
  const parts = [
    `${c.adjectives.join(", ")} ${c.genreLine}` + (c.era ? `, ${c.era} influence` : ""),
    `${c.bpm} BPM, ${c.mode} mode`,
    c.voiceLine,
    c.melody.join(", "),
    c.harmony.join(", "),
    c.rhythm.join(", "),
    c.instruments.map((i) => (i === c.lead ? `${i} as the lead instrument` : i)).join(", "),
    c.production.join(", "),
    c.arrangement[0],
  ];
  if (c.extra && c.extra.trim()) parts.splice(1, 0, c.extra.trim());

  const join = () => parts.filter(Boolean).join(". ") + ".";
  let style = join();
  // Se sfora il limite, togli i dettagli meno importanti dalla coda.
  while (style.length > STYLE_MAX_CHARS && parts.length > 4) { parts.splice(-2, 1); style = join(); }
  if (style.length > STYLE_MAX_CHARS) style = style.slice(0, STYLE_MAX_CHARS - 1) + ".";
  return style;
}

function richStyle(c) {
  // Estrazioni proprie (seed derivato): il formato compatto resta identico a parità di seed.
  const rng = makeRng(c.seed ^ 0x5EED);
  // Concept dell'atmosfera (peso doppio) più quelli validi per tutte.
  const [name, idea] = rng.choice([...CONCEPTS[c.moodKey], ...CONCEPTS[c.moodKey], ...CONCEPTS_ANY]);
  const moments = [...SIGNATURE_MOMENTS, ...SIGNATURE_MOMENTS_MORE, ...(c.instrumental ? [] : SIGNATURE_MOMENTS_VOCAL)];
  let moment = rng.choice(moments);
  if (c.instrumental) moment = moment.replace(/chorus/g, "main theme");
  const arc = rng.choice([...ARCS[c.moodKey], ...ARCS_ANY]);
  const played = c.instruments.map((i) => (i === c.lead ? `${TECHNIQUES[i] || i}, up front as the lead` : TECHNIQUES[i] || i));
  const lead = c.lead || c.instruments.find((i) => !/low end|pulse|drums|bed|keeping time/.test(TECHNIQUES[i] || "")) || c.instruments[0];
  const voice = c.instrumental ? `Instrumental only, the ${lead} carries the melody` : c.voiceLine;

  const parts = [
    { key: "open", text: `${c.adjectives.join(", ")} ${c.genreLine}` + (c.era ? `, ${c.era} influence` : "") + `, built around "${name}": ${idea}` },
    { key: "extra", text: (c.extra || "").trim() },
    { key: "tempo", text: `Tempo: ${c.bpm} BPM, ${c.rhythm.join(", ")}` },
    { key: "tonality", text: `Tonality: ${c.mode} mode, ${c.harmony.join(", ")}` },
    { key: "voice", text: `Voice: ${voice}` },
    { key: "melody", text: `Melody: ${c.melody.join(", ")}` },
    { key: "instruments", text: `Instrumentation: ${played.join(", ")}` },
    { key: "production", text: `Production: ${c.production.join(", ")}` },
    { key: "moment", text: `Signature moments: ${moment}` },
    { key: "arc", text: `Arc: ${arc}` },
  ];
  return fitTo(parts, ["melody", "production", "tonality", "tempo", "moment", "instruments", "arc", "extra"]);
}

export function generateMusicPrompt(req) {
  const seed = Number.isInteger(req.seed) ? req.seed : 1 + Math.floor(Math.random() * 999999);
  const rng = makeRng(seed);
  // Genere o atmosfera vuoti = "Casuale": li sceglie il seed (stesso seed, stessa scelta).
  const genreKey = GENRES[req.genre] ? req.genre : req.genre === "" ? rng.choice(Object.keys(GENRES)) : "pop";
  const genre = GENRES[genreKey];
  const moodKey = MOODS[req.mood] ? req.mood : req.mood === "" ? rng.choice(Object.keys(MOODS)) : "malinconico";
  const mood = MOODS[moodKey];
  const boldness = Math.max(1, Math.min(3, req.boldness || 2));
  const instrumental = req.vocals === "strumentale";
  const others = Object.entries(GENRES).filter(([k]) => k !== genreKey).map(([, g]) => g);

  // Genere ibrido: piu audacia = piu fusioni, anche da altri generi.
  const fusions = rng.sample(genre.fusions, 1);
  if (boldness >= 2) fusions.push(rng.choice(rng.choice(others).fusions));
  if (boldness === 3) fusions.push(rng.choice(rng.choice(others).fusions));
  const genreLine = uniq(fusions).join(" meets ");

  const era = req.era || rng.choice(ERAS);
  const bpm = req.bpm || rng.int(...genre.bpm);
  const key = KEYS.includes(req.key) ? req.key : "";
  const mode = (key ? `${key} ` : "") + rng.choice(mood.modes);
  const adjectives = rng.sample([...mood.adjectives, ...(ADJECTIVES_MORE[moodKey] || [])], 2);

  // Strumentazione: base del genere + un elemento "estraneo" per sorprendere.
  const instruments = rng.sample(genre.instruments, 2 + (boldness >= 2 ? 1 : 0));
  if (boldness >= 2) instruments.push(rng.choice(rng.choice(others).instruments));
  // Strumenti scelti dall'utente: vanno in testa, la lista resta della stessa lunghezza.
  const picked = uniq([req.lead, req.second].filter((i) => TECHNIQUES[i]));
  const size = Math.max(uniq(instruments).length, picked.length + 1);
  const finalInstruments = uniq([...picked, ...instruments]).slice(0, size);
  const lead = TECHNIQUES[req.lead] ? req.lead : "";

  const n = boldness === 1 ? 1 : 2;
  const melody = rng.sample([...MELODY, ...MELODY_MORE], n);
  const harmony = rng.sample([...HARMONY, ...HARMONY_MORE], n);
  const rhythm = rng.sample([...RHYTHM, ...RHYTHM_MORE], boldness < 3 ? 1 : 2);
  const preset = PRODUCTION_STYLES[req.production];
  const production = rng.sample(preset ? preset.items : [...PRODUCTION, ...PRODUCTION_MORE], 2);
  const arrangement = rng.sample([...ARRANGEMENT, ...ARRANGEMENT_MORE], 1);

  const voiceLine = instrumental
    ? "instrumental, no vocals"
    : `${rng.choice(VOCALS[req.vocals] || VOCALS.femminile)}, ${rng.choice([...VOCAL_DETAILS, ...VOCAL_DETAILS_MORE])}`;

  const style = req.format === "rich"
    ? richStyle({ seed, moodKey, instrumental, adjectives, genreLine, era, bpm, mode,
      voiceLine, melody, harmony, rhythm, instruments: finalInstruments, lead, production, extra: req.extra })
    : compactStyle({ adjectives, genreLine, era, bpm, mode, voiceLine, melody, harmony, rhythm,
      instruments: finalInstruments, lead, production, arrangement, extra: req.extra });

  return {
    style,
    exclude: uniq([...(CLICHES_BY_GENRE[genreKey] || []), ...CLICHES_COMMON]).join(", "),
    structure: structureFor(rng, boldness, instrumental),
    details: { genreKey, moodKey, genre: genreLine, era, bpm, mode, mood: mood.label, vocals: voiceLine },
    seed,
  };
}
