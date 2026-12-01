// Pulizia del prompt di stile: niente nomi di artisti (Suno li blocca) e limite di caratteri.

const isWordChar = (ch) => /[\p{L}\p{N}]/u.test(ch || "");
const stripAccents = (s) => s.normalize("NFD").replace(/\p{M}/gu, "");

// Parole di collegamento che restano "appese" quando si toglie un nome.
const DANGLING = /\b(?:like|and|of|by|a la|à la|in the style of|in the vein of|inspired by|reminiscent of)\s*(?=[,.;]|$)/giu;

function tidy(text) {
  let t = text;
  for (let i = 0; i < 3; i++) {
    t = t
      .replace(DANGLING, "")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\s+([,.;])/g, "$1")
      .replace(/,(\s*[,.;])/g, "$1")
      .replace(/([.;])\s*,/g, "$1")
      .replace(/^\s*[,.;]\s*/, "")
      .replace(/\(\s*\)/g, "");
  }
  return t.trim();
}

/**
 * Rimuove i nomi indicati (ignorando accenti e, salvo matchCase, maiuscole)
 * e sistema la punteggiatura.
 */
export function stripNames(text, names, { matchCase = false } = {}) {
  const fold = (s) => (matchCase ? stripAccents(s) : stripAccents(s).toLowerCase());
  const targets = [...new Set((names || []).map((n) => fold(String(n).trim())).filter(Boolean))];
  if (!targets.length) return text;

  // Versione "piegata" del testo con la mappa verso le posizioni originali.
  let folded = "";
  const map = [];
  for (let i = 0; i < text.length; i++) {
    const f = fold(text[i]);
    for (let k = 0; k < f.length; k++) { folded += f[k]; map.push(i); }
  }
  map.push(text.length);

  const remove = new Array(text.length).fill(false);
  for (const name of targets) {
    let from = 0;
    for (;;) {
      const at = folded.indexOf(name, from);
      if (at === -1) break;
      let end = at + name.length;
      from = at + 1;
      if (isWordChar(folded[at - 1]) || isWordChar(folded[end])) continue;
      const poss = /^['’]s\b/.exec(folded.slice(end));
      if (poss) end += poss[0].length;
      for (let i = map[at]; i < map[end]; i++) remove[i] = true;
    }
  }
  if (!remove.includes(true)) return text;
  return tidy(text.split("").filter((_, i) => !remove[i]).join(""));
}

/**
 * Toglie dallo style il nome dell'artista di riferimento (in qualsiasi forma) e
 * i nomi segnalati da Claude. I nomi di una sola parola (spesso titoli come
 * "Time" o "Echoes") si tolgono solo se scritti con la stessa maiuscola, per non
 * cancellare parole comuni.
 */
export function cleanStyleText(text, artist, avoidNames = []) {
  const avoid = (avoidNames || []).map((n) => String(n || "").trim()).filter(Boolean);
  const multi = [String(artist || "").trim(), ...avoid.filter((n) => /\s/.test(n))].filter(Boolean);
  const single = avoid.filter((n) => !/\s/.test(n));
  return stripNames(stripNames(text, multi), single, { matchCase: true });
}

/**
 * Porta il testo entro `max` caratteri: taglia all'ultima frase completa se ne
 * resta abbastanza, altrimenti all'ultima virgola o all'ultimo spazio.
 */
export function clampStyle(text, max = 1000) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const enough = max * 0.6;
  const dot = cut.lastIndexOf(".");
  if (dot >= enough) return cut.slice(0, dot + 1);
  const comma = cut.lastIndexOf(",");
  if (comma >= enough) return cut.slice(0, comma).trimEnd() + ".";
  const space = cut.lastIndexOf(" ", max - 2);
  if (space > 0) return cut.slice(0, space).replace(/[,;\s]+$/, "") + ".";
  return cut.slice(0, max - 1) + ".";
}
