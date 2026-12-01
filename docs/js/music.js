// Generatore a regole dei prompt di stile (funziona offline).
import {
  STYLE_MAX_CHARS, GENRES, MOODS, MELODY, HARMONY, RHYTHM, VOCALS, VOCAL_DETAILS,
  PRODUCTION, ARRANGEMENT, ERAS, CLICHES_BY_GENRE, CLICHES_COMMON,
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
    req.bpm ?? null, req.seed ?? null, (req.extra || "").trim(),
  ]);
}

export function generateMusicPrompt(req) {
  const seed = Number.isInteger(req.seed) ? req.seed : 1 + Math.floor(Math.random() * 999999);
  const rng = makeRng(seed);
  const genreKey = GENRES[req.genre] ? req.genre : "pop";
  const genre = GENRES[genreKey];
  const mood = MOODS[req.mood] || MOODS.malinconico;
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
  const mode = rng.choice(mood.modes);
  const adjectives = rng.sample(mood.adjectives, 2);

  // Strumentazione: base del genere + un elemento "estraneo" per sorprendere.
  const instruments = rng.sample(genre.instruments, 2 + (boldness >= 2 ? 1 : 0));
  if (boldness >= 2) instruments.push(rng.choice(rng.choice(others).instruments));

  const n = boldness === 1 ? 1 : 2;
  const melody = rng.sample(MELODY, n);
  const harmony = rng.sample(HARMONY, n);
  const rhythm = rng.sample(RHYTHM, boldness < 3 ? 1 : 2);
  const production = rng.sample(PRODUCTION, 2);
  const arrangement = rng.sample(ARRANGEMENT, 1);

  const voiceLine = instrumental
    ? "instrumental, no vocals"
    : `${rng.choice(VOCALS[req.vocals] || VOCALS.femminile)}, ${rng.choice(VOCAL_DETAILS)}`;

  // Ordine pensato per Suno: le prime parole pesano di piu.
  const parts = [
    `${adjectives.join(", ")} ${genreLine}` + (era ? `, ${era} influence` : ""),
    `${bpm} BPM, ${mode} mode`,
    voiceLine,
    melody.join(", "),
    harmony.join(", "),
    rhythm.join(", "),
    uniq(instruments).join(", "),
    production.join(", "),
    arrangement[0],
  ];
  if (req.extra && req.extra.trim()) parts.splice(1, 0, req.extra.trim());

  const join = () => parts.filter(Boolean).join(". ") + ".";
  let style = join();
  // Se sfora il limite, togli i dettagli meno importanti dalla coda.
  while (style.length > STYLE_MAX_CHARS && parts.length > 4) { parts.splice(-2, 1); style = join(); }
  if (style.length > STYLE_MAX_CHARS) style = style.slice(0, STYLE_MAX_CHARS - 1) + ".";

  return {
    style,
    exclude: uniq([...(CLICHES_BY_GENRE[genreKey] || []), ...CLICHES_COMMON]).join(", "),
    structure: structureFor(rng, boldness, instrumental),
    details: { genre: genreLine, era, bpm, mode, mood: mood.label, vocals: voiceLine },
    seed,
  };
}
