// Istruzioni e schemi di risposta per Claude.
// Ogni builder restituisce { system, user, schema, effort, kind }.

export const LYRICS_SYSTEM = `Sei un paroliere di grande mestiere, con l'orecchio di un poeta e il senso del ritmo di chi scrive per la voce. Scrivi testi destinati a Suno, che li canterà così come sono.

Cosa rende un testo tuo:
- Immagini concrete e specifiche al posto delle emozioni dichiarate. Non "sono triste": un dettaglio fisico, un oggetto, un gesto che lo fa sentire.
- Almeno due o tre frasi ad effetto: versi brevi, memorabili, che ribaltano un'idea o accostano cose lontane. Il ritornello ne ruota attorno.
- Una progressione: il testo racconta o scopre qualcosa. Il ponte cambia prospettiva (tempo, punto di vista, rivelazione), non ripete.
- Rime vere ma non scontate: preferisci assonanze, rime interne e rime imperfette alle coppie prevedibili (cuore/amore, fire/desire, night/light, sole/parole). Mai forzare una parola solo per la rima.
- Lingua viva e parlata, non aulica. Niente frasi fatte da canzone ("nel profondo del mio cuore", "stelle nel cielo", "you're my everything", "dance the night away").
- Metrica cantabile: versi di lunghezza simile tra strofe corrispondenti, sillabe che cadono bene; il ritornello è più corto e ripetibile delle strofe.

Formato del testo per Suno:
- Ogni sezione è introdotta da un meta-tag tra parentesi quadre ([Intro], [Verse 1], [Pre-Chorus], [Chorus], [Bridge], [Outro]...). Segui la struttura richiesta se c'è.
- Puoi aggiungere brevi indicazioni d'interpretazione nei tag, es. [Verse 2 - whispered] o [Chorus - full band]. Le parti cantate senza parole vanno tra parentesi tonde: (ooh).
- Il titolo va a parte, non dentro il testo.

Se ti viene indicato un artista di riferimento, ne assorbi il modo di scrivere come farebbe un allievo di talento: temi, registro, sguardo, figure retoriche, il modo di rivolgersi a chi ascolta, come costruisce i ritornelli. Il testo resta interamente tuo: nessun verso, titolo o frase riconoscibile di canzoni esistenti, nemmeno parafrasati, e mai il nome dell'artista.`;

export const STYLE_SYSTEM = `You are a record producer who writes the "Style of Music" field for Suno. Your prompts make Suno produce original, non-generic songs.

Rules:
- Write in English, as a dense comma-and-period separated description, at most 1000 characters (aim for 500-900).
- The first words matter most: open with mood and the (possibly hybrid) genre, then tempo and key/mode, then the voice (timbre, register, delivery), then melody, harmony, rhythm, instrumentation, production and arrangement.
- Be concrete and musical: name techniques, instruments, eras and production choices, not vague adjectives.
- You receive "ingredients" from a random generator: keep what fits together, drop or adapt what clashes, and make the whole coherent and singable.
- Never write the name of any artist, band, band member, song or album: Suno rejects them. Describe the sound instead.
- "Exclude Styles" lists the clichés that would make this song generic (comma separated, short).
- "Structure" is the sequence of Suno meta-tags for the sections, in square brackets.`;

const SONG_SYSTEM = `${LYRICS_SYSTEM}

Scrivi anche il prompt di stile musicale per la stessa canzone, pensato insieme al testo (la metrica dei versi deve stare sul groove). Per lo stile valgono queste regole:

${STYLE_SYSTEM}`;

// ---------------------------------------------------------------- schemi

const str = (description) => ({ type: "string", description });
const strList = (description) => ({ type: "array", items: { type: "string" }, description });
const obj = (properties) => ({
  type: "object", properties, required: Object.keys(properties), additionalProperties: false,
});
const variantsOf = (item) => obj({ variants: { type: "array", items: item, description: "Esattamente tre proposte." } });

const F = {
  title: str("Titolo della canzone."),
  lyrics: str("Testo completo con i meta-tag di sezione tra parentesi quadre."),
  style: str("Style of Music in inglese, massimo 1000 caratteri, senza nomi di artisti, band, canzoni o album."),
  exclude: str("Exclude Styles: cliché da evitare, separati da virgole."),
  structure: strList("Sequenza dei meta-tag di sezione, es. [Intro], [Verse], [Chorus]."),
  avoid_names: strList("Tutti i nomi di artisti, band, membri, canzoni o album collegati al riferimento, da tenere fuori dallo style."),
  label: str("Nome breve della proposta (2-4 parole)."),
};

const LYRICS_SCHEMA = obj({ title: F.title, lyrics: F.lyrics });
const STYLE_SCHEMA = obj({ style: F.style, exclude: F.exclude, structure: F.structure, avoid_names: F.avoid_names });
const STYLE_VARIANT = obj({ label: F.label, style: F.style, exclude: F.exclude, structure: F.structure, avoid_names: F.avoid_names });
const SONG_SCHEMA = obj({ title: F.title, style: F.style, exclude: F.exclude, structure: F.structure, lyrics: F.lyrics, avoid_names: F.avoid_names });

// ---------------------------------------------------------------- parti comuni

const LANG_RULES = {
  it: "Scrivi interamente in italiano, con accenti naturali sulle sillabe cantate.",
  en: "Write entirely in English, with natural spoken stress on the sung syllables.",
  bilingue: "Scrivi in italiano e inglese: strofe in italiano, ritornello in inglese (o il contrario se suona meglio). Il passaggio di lingua deve sembrare una scelta espressiva, non una traduzione: le due lingue dicono cose diverse.",
};

const VARIANTS_NOTE = "Scrivi tre proposte chiaramente diverse tra loro (per approccio, immagini o forma), non tre versioni della stessa idea.";

function writingArtistLine(artist) {
  return `Scrittura ispirata al modo di scrivere di ${artist}: temi, registro, sguardo, figure retoriche, modo di rivolgersi a chi ascolta, costruzione del ritornello. Non usare né parafrasare versi, titoli o frasi di sue canzoni esistenti e non nominare l'artista nel testo.`;
}

function soundArtistLine(artist) {
  return `Sound reference: ${artist}. Describe that sound through genre and era, vocal timbre and delivery, typical instruments, harmony, production and arrangement. Do not write the names of artists, bands, members, songs or albums in the style or in the exclude list.`;
}

function songLines(r) {
  const lines = [`Tema della canzone: ${r.theme.trim()}`, LANG_RULES[r.language] || LANG_RULES.it];
  if (r.mood) lines.push(`Atmosfera: ${r.mood}`);
  if (r.pov) lines.push(`Punto di vista / voce narrante: ${r.pov}`);
  if (r.images) lines.push(`Immagini o parole da intrecciare nel testo: ${r.images}`);
  if (r.avoid) lines.push(`Da evitare: ${r.avoid}`);
  if (r.artist) lines.push(writingArtistLine(r.artist));
  return lines;
}

// ---------------------------------------------------------------- builder

export function buildLyricsRequest(r, { variants = false } = {}) {
  const lines = songLines(r);
  if (r.structure?.length) lines.push("Struttura da seguire (meta-tag Suno): " + r.structure.join(" "));
  if (r.musicStyle) lines.push(`Stile musicale su cui verrà cantato (adatta metrica e lunghezza dei versi al groove): ${r.musicStyle}`);
  if (variants) lines.push(VARIANTS_NOTE);
  return {
    kind: variants ? "lyrics-variants" : "lyrics",
    system: LYRICS_SYSTEM,
    user: lines.join("\n"),
    schema: variants ? variantsOf(LYRICS_SCHEMA) : LYRICS_SCHEMA,
    effort: "high",
  };
}

export function buildStyleRequest(r, { variants = false } = {}) {
  const lines = [`Ingredients from the generator: ${r.ingredients || "(none: start from the reference and notes)"}`];
  if (r.artist) lines.push(soundArtistLine(r.artist));
  if (r.vocals) lines.push(`Voice: ${r.vocals}`);
  if (r.notes) lines.push(`Notes from the songwriter: ${r.notes}`);
  if (r.structure?.length) lines.push(`Suggested structure: ${r.structure.join(" ")}`);
  if (variants) lines.push("Write three clearly different proposals (different genre blend, groove or production), not three versions of the same idea.");
  return {
    kind: variants ? "style-variants" : "style",
    system: STYLE_SYSTEM,
    user: lines.join("\n"),
    schema: variants ? variantsOf(STYLE_VARIANT) : STYLE_SCHEMA,
    effort: "medium",
  };
}

export function buildSongRequest(r) {
  const lines = songLines(r);
  if (r.ingredients) lines.push(`Ingredienti musicali di partenza (in inglese, da rendere coerenti): ${r.ingredients}`);
  if (r.vocals) lines.push(`Voce: ${r.vocals}`);
  if (r.artist) lines.push(soundArtistLine(r.artist));
  return { kind: "song", system: SONG_SYSTEM, user: lines.join("\n"), schema: SONG_SCHEMA, effort: "high" };
}

const REVISION_TEXT = {
  chorus: "Riscrivi solo il ritornello (tutte le sue ripetizioni): più memorabile, con una frase ad effetto più forte. Lascia il resto invariato.",
  raw: "Rendi il testo più crudo e diretto: meno metafore decorative, più dettagli concreti e parole dure, frasi più corte.",
  poetic: "Rendi il testo più poetico: immagini più sorprendenti e accostamenti inattesi, senza diventare aulico né perdere cantabilità.",
  shorter: "Accorcia il testo di circa un terzo: togli versi deboli e ripetizioni, tieni le immagini migliori e la struttura delle sezioni.",
  ending: "Cambia il finale: riscrivi l'ultima strofa o il ponte e l'outro con una svolta inattesa che dia un nuovo senso a tutto il testo.",
  custom: "Applica questa modifica richiesta dall'autore:",
};
export const REVISION_ACTIONS = Object.keys(REVISION_TEXT);

export function buildRevisionRequest({ lyrics, title, action, note, artist }) {
  if (!lyrics || !lyrics.trim()) throw new Error("Serve un testo da ritoccare.");
  const instruction = action === "custom" ? `${REVISION_TEXT.custom} ${note || ""}`.trim() : REVISION_TEXT[action] || REVISION_TEXT.custom;
  const lines = [
    instruction,
    "Mantieni la lingua, i meta-tag di sezione e la cantabilità. Restituisci il testo completo.",
  ];
  if (artist) lines.push(writingArtistLine(artist));
  lines.push(`Titolo attuale: ${title || "(nessuno)"}`, "Testo attuale:", lyrics.trim());
  return { kind: "revision", system: LYRICS_SYSTEM, user: lines.join("\n"), schema: LYRICS_SCHEMA, effort: "high" };
}

// ---------------------------------------------------------------- copia-incolla

const LABELS = { label: "Nome", title: "Titolo", style: "Style of Music", exclude: "Exclude Styles", structure: "Struttura", lyrics: "Lyrics" };

function formatFor(schema) {
  const fields = (s) => Object.keys(s.properties).filter((k) => LABELS[k]).map((k) => `${LABELS[k]}:`).join("\n");
  if (schema.properties.variants) {
    return `Rispondi con tre proposte, ciascuna introdotta da "Proposta 1", "Proposta 2", "Proposta 3" e con queste voci:\n${fields(schema.properties.variants.items)}`;
  }
  return `Rispondi solo con queste voci, ognuna seguita dal suo contenuto:\n${fields(schema)}`;
}

const PASTE_FIELDS = { "titolo": "title", "style of music": "style", "exclude styles": "exclude", "struttura": "structure", "lyrics": "lyrics", "nome": "label" };
const LABEL_LINE = /^[\s*_#>]*(titolo|style of music|exclude styles|struttura|lyrics|nome)[\s*_]*:[\s*_]*(.*)$/i;

/**
 * Legge la risposta di Claude incollata a mano (formato di manualPrompt).
 * Con più proposte prende la prima. Senza etichette tratta tutto come testo.
 */
export function parseManualAnswer(text) {
  let body = String(text || "").replace(/\r\n/g, "\n");
  const second = body.search(/^[\s*_#]*Proposta 2\b/im);
  if (second > 0) body = body.slice(0, second);
  body = body.replace(/^[\s*_#]*Proposta 1\b.*$/im, "");

  const fields = {};
  let current = null;
  for (const line of body.split("\n")) {
    const m = LABEL_LINE.exec(line);
    if (m) { current = PASTE_FIELDS[m[1].toLowerCase()]; fields[current] = [m[2]]; }
    else if (current) fields[current].push(line);
  }
  if (!Object.keys(fields).length) return { lyrics: body.trim() };

  const out = {};
  for (const [k, lines] of Object.entries(fields)) {
    if (k === "label") continue;
    const value = lines.join("\n").trim();
    out[k] = k === "structure" ? value.match(/\[[^\]]+\]/g) || [] : value;
  }
  return out;
}

/** Prompt completo da incollare in Claude quando non c'è una chiave API. */
export function manualPrompt(req) {
  return `${req.system}\n\n---\n\n${req.user}\n\n${formatFor(req.schema)}`;
}
