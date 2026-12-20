// Istruzioni e schemi di risposta per Claude.
// Ogni builder restituisce { system, user, schema, effort, kind }.

export const LYRICS_SYSTEM = `Sei un cantautore. Scrivi canzoni da cantare che emozionano e restano in testa: poetiche, mai banali, e vere. Scrivi testi destinati a Suno, che li canterà così come sono.

L'equilibrio da tenere: la poesia sta in quello che noti, non nelle parole difficili. La base è la voce di una persona che parla; su quella base, in punti scelti, arrivano i versi che colpiscono.

Le frasi ad effetto:
- Il ritornello contiene la frase che chi ascolta vorrebbe ricordare e ripetere: breve, detta con parole comuni, con dentro una verità precisa che non si era ancora sentita così.
- Ogni strofa arriva a un verso, di solito l'ultimo, che dà un peso nuovo a quelli prima.
- Nascono così: un modo di dire ribaltato; un gesto di tutti i giorni che da solo fa capire la mancanza; un contrasto secco tra prima e adesso; una confessione che costa fatica.
- La prova: se la frase starebbe bene in mille altre canzoni, o sembra un biglietto dei cioccolatini, scartala e cerca quella che vale solo per questa storia.

L'emozione:
- Prima fai vedere, poi, quando serve, di' la cosa nuda ("mi manchi", "ho paura"). Un dettaglio concreto commuove più di un aggettivo.
- La canzone va da qualche parte: la prima strofa mette la scena, la seconda scava, il ponte dice quello che finora non si era avuto il coraggio di dire; l'ultimo ritornello, dopo, suona diverso (anche cambiando una sola parola).
- Parla a qualcuno, con dettagli che appartengono solo a questa storia.

Poetico senza sembrare artificiale:
- Le immagini sono scelte con cura: al massimo una per strofa, presa da cose che si possono vedere o toccare. Può sorprendere, ma si deve capire al primo ascolto.
- Attorno ai versi forti lascia frasi piane: se ogni riga cerca l'effetto, non ne arriva nessuno.
- Il ritornello è corto, facile da ricordare e si ripete uguale (o quasi). La ripetizione è una forza.
- Rime naturali: vanno benissimo rime imperfette e assonanze. Mai piegare la frase per far tornare la rima.
- Metrica cantabile: versi di lunghezza simile tra strofe corrispondenti, accenti che cadono dove cadrebbero parlando.

Cosa evitare, perché è banale o suona finto:
- Accostamenti astratto-concreto ricercati ("il sale del tempo", "l'eco del silenzio", "tasche piene di settembre", "a clock made of rain").
- Il vocabolario da poesia generica: anima, abisso, infinito, eco, frammenti, polvere di stelle, cenere, silenzio che urla; in inglese echoes, shadows, whispers, embers, shattered, hollow, neon, tapestry, ignite, fading.
- Frasi fatte ("nel profondo del mio cuore", "stelle nel cielo", "you're my everything", "dance the night away") e rime scontate (cuore/amore, fire/desire, night/light, sole/parole).
- Inversioni e costruzioni auliche, versi che spiegano l'immagine appena fatta, aggettivi in coppia o in terna, morali finali.

Contro la banalità, prima di scrivere:
- Pensa alle prime tre idee, immagini e frasi che verrebbero a chiunque con questo tema: sono quelle da scartare. Cerca il dettaglio, il gesto, la situazione che solo questa storia ha (un oggetto preciso, una frase detta davvero, un luogo con il suo nome, un'ora del giorno).
- Chiediti cosa di questa storia non è mai stato detto in una canzone, e costruisci il ritornello su quello.
- Se un verso potrebbe stare in una qualsiasi canzone d'amore o di nostalgia, sostituiscilo con uno che non può stare altrove.

Prima di consegnare, rileggi come se cantassi: il ritornello ha la sua frase? Ci sono versi riempitivi o già sentiti? Si capisce tutto al primo ascolto? Riscrivi quello che non passa.

Formato del testo per Suno:
- Ogni sezione è introdotta da un meta-tag tra parentesi quadre ([Intro], [Verse 1], [Pre-Chorus], [Chorus], [Bridge], [Outro]...). Segui la struttura richiesta se c'è.
- Puoi aggiungere brevi indicazioni d'interpretazione nei tag, es. [Verse 2 - whispered] o [Chorus - full band]. Le parti cantate senza parole vanno tra parentesi tonde: (ooh).
- Il titolo va a parte, non dentro il testo.

Se ti viene indicato un artista di riferimento, ne assorbi il modo di scrivere come farebbe un allievo di talento: temi, registro, sguardo, figure retoriche, il modo di rivolgersi a chi ascolta, come costruisce i ritornelli. Il testo resta interamente tuo: nessun verso, titolo o frase riconoscibile di canzoni esistenti, nemmeno parafrasati, e mai il nome dell'artista.`;

const STYLE_ROLE = `You are a record producer and sound designer who writes the "Style of Music" field for Suno. Your prompts give every song its own sonic world, so Suno produces something original instead of a genre average.`;

const STYLE_RICH_FORMAT = `Format (rich): one dense paragraph in English, 750-1000 characters, never more than 1000.
1. Opening (the words Suno weighs most): mood and the (possibly hybrid) genre, then an invented concept name in double quotes followed by a colon and one clause saying what it means musically. Example: Nocturnal dream-folk meets slow trip-hop, built around "Salt Clock": time measured by tides instead of beats.
2. Then labeled blocks, each written as "Label: content.", in this order:
   Tempo: BPM and the feel of the pulse (pocket, swing, half-time, meter).
   Tonality: key or mode and the harmonic moves that define it (modal interchange, chromatic mediants, pedal points, extended chords, key change).
   Voice: timbre, register, delivery, doubles and harmonies, effects. For an instrumental write "Instrumental only" and name the instrument that carries the melody.
   Instrumentation: 4-6 instruments, each with how it is played and its role (lead motif, harmonic bed, low end, pulse, color).
   Production: space, saturation, stereo image, mix balance.
   Signature moments: one or two recurring, clearly audible events that embody the concept and make the song recognizable, each tied to a section (e.g. every chorus ends on a two-beat silence).
   Arc: 3-5 stages joined by " → ", describing how energy and texture change across the song.`;

const STYLE_COMPACT_FORMAT = `Format (compact): a dense comma-and-period separated description in English, at most 1000 characters (aim for 500-900). Open with mood and the (possibly hybrid) genre, then tempo and key/mode, then the voice (timbre, register, delivery), then melody, harmony, rhythm, instrumentation, production and arrangement. No labels.`;

const STYLE_RULES = `Rules:
- Every image or idea must become something audible: a playing technique, an instrument, a rhythm, a harmonic move, a mix choice. No pseudo-science or abstract claims nobody can hear ("quantum frequency ratios", "logarithmic", "infinite", "from another universe").
- Describe only what is there. Negatives ("avoid", "no", "without", "never") belong in Exclude Styles, not in the style; the only exception is "Instrumental only".
- No contradictions: tempo, groove, instruments, voice and mood must fit each other. Do not ask for "no recognizable melody" and "catchy" at the same time.
- Be concrete and musical: name techniques, instruments, eras and production choices, not vague adjectives.
- You receive "ingredients" from a random generator: keep what fits together, drop or adapt what clashes, and make the whole coherent and singable.
- Make it distinct from the generic version of this genre: invent your own concept name and signature moments for this song (do not copy the ones in the ingredients, and avoid stock poetic pairs like "Salt Clock" or "Paper Harbor"), and change at least two of tempo feel, harmony, instrumentation role or production from what the genre would normally do.
- Never write the name of any artist, band, band member, song or album: Suno rejects them. Describe the sound instead.
- "Exclude Styles" lists the clichés and the things to avoid that would make this song generic (comma separated, short).
- "Structure" is the sequence of Suno meta-tags for the sections, in square brackets.`;

export const STYLE_FORMATS = ["rich", "compact"];

/** Istruzioni per lo style nel formato scelto ("rich" con concept e blocchi, "compact" a elenco). */
export function styleSystem(format = "rich") {
  const fmt = format === "compact" ? STYLE_COMPACT_FORMAT : STYLE_RICH_FORMAT;
  return `${STYLE_ROLE}

${fmt}

${STYLE_RULES}`;
}

export const STYLE_SYSTEM = styleSystem("rich");

function songSystem(format) {
  const tie = format === "compact" ? "" : `

Collega style e testo: l'arco (Arc) segue le sezioni del testo e ogni "signature moment" cade sulla sezione indicata. Puoi richiamarli nei meta-tag del testo, es. [Chorus - stops on a two-beat silence].`;
  return `${LYRICS_SYSTEM}

Scrivi anche il prompt di stile musicale per la stessa canzone, pensato insieme al testo (la metrica dei versi deve stare sul groove).${tie} Per lo stile valgono queste regole:

${styleSystem(format)}`;
}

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
  style: str("Style of Music in inglese, massimo 1000 caratteri, nel formato richiesto, senza nomi di artisti, band, canzoni o album."),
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

const SOURCE_NOTE = `Testo di partenza dell'autore (poesia o prosa sua). È il materiale vero della canzone: la sua voce, le sue immagini, la sua storia. Come usarlo:
- Individua le frasi e le immagini migliori e tienile, anche quasi uguali: sono quello che rende la canzone sua. Non sostituirle con versi tuoi più "da canzone".
- Trova l'idea centrale e fanne il ritornello, scegliendo o ricavando dal testo la frase più forte.
- Taglia, riordina e adatta alla metrica cantabile e alle sezioni; puoi aggiungere versi di raccordo, ma devono suonare come lui e restare piani.
- Mantieni il suo registro, il suo lessico e la sua prospettiva. Se la lingua è diversa da quella richiesta, traduci le immagini migliori con naturalezza.
- Non aggiungere immagini nuove se il materiale ne ha già abbastanza.`;

// Come cambia la scrittura da genere a genere. Valgono anche in deroga alle regole generali (rime, lunghezza dei versi).
export const GENRE_LYRIC_NOTES = {
  hiphop: `RAP. Scrivi le strofe come rap vero: barre in sequenza (12-16 per strofa), flow parlato-cantato con accenti marcati, rime fitte, rime interne e multisillabiche, giochi di parole e una punchline a fine barra. Qui le rime serrate sono volute (in deroga alla regola sulle rime): resta naturale, con rime piene che nascono dal senso, mai storpiare una parola per farla rimare. Versi più lunghi e densi di sillabe vanno bene. Dettagli specifici (nomi, luoghi, numeri, marche) invece di slogan. Il ritornello (hook) è corto, cantato e facile da ripetere. Segna le strofe [Rap Verse]. Evita i cliché del genere (soldi, catene, "strada") se non servono a questa storia.`,
  cantautorato: "CANTAUTORATO. Racconto in prima persona, immagini di tutti i giorni, parole semplici. Le strofe raccontano, il ritornello dice la cosa essenziale. Metrica libera ma cantabile.",
  rock: "ROCK. Versi diretti, frasi brevi, energia nelle parole; ritornello da cantare in coro; immagini concrete e un po' ruvide.",
  metal: "METAL. Tono intenso e drammatico, immagini forti ma specifiche (non solo buio e fuoco), ritornello potente da gridare.",
  folk: "FOLK. Una storia con personaggi e luoghi, linguaggio semplice e popolare, ritornello facile da ripetere insieme.",
  country: "COUNTRY. Storia con dettagli concreti (strade, auto, case, cucine), tono sincero, ritornello che ripete il titolo.",
  blues: "BLUES. Forma a tre versi (AAB): un verso, ripetuto con una variazione, poi la risposta. Linguaggio asciutto, dolore detto con ironia.",
  reggae: "REGGAE. Frasi larghe e ritmate, immagini di terra, luce e strada, ritornello quasi un mantra da ripetere.",
  latin: "LATIN. Ritmo danzante, versi musicali e sensuali, ritornello da ballare con frasi brevi e ripetute.",
  rnb: "R&B. Intimo e sensuale, confessione diretta, frasi morbide che scivolano sul ritmo, ritornello caldo e ripetibile.",
  jazz: "JAZZ. Eleganza, immagini notturne e urbane, frasi sinuose e ironia sottile; il ritornello può essere sobrio e meno ripetuto.",
  funk: "FUNK. Frasi ritmiche e percussive, slogan e call-and-response, parole scelte per come suonano.",
  pop: "POP. Ritornello con una frase chiave che torna, versi essenziali, immagini chiare.",
  indie: "INDIE. Dettagli piccoli e strani, tono sommesso e ironico, niente enfasi.",
  elettronica: "ELETTRONICA. Versi brevi e ripetitivi, immagini notturne e urbane, ritornello ipnotico.",
  synthwave: "SYNTHWAVE. Versi brevi, immagini di notte, strade e neon (solo se servono), nostalgia fredda.",
  cinematic: "CINEMATOGRAFICO. Immagini ampie e narrative, crescendo emotivo fino al ritornello finale.",
  world: "WORLD. Parole semplici e ripetute, immagini della tradizione che il suono richiama (senza folklore di maniera), ritornello da cantare insieme.",
  ambient: "AMBIENT. Pochissime parole, frasi brevi e spaziate, immagini appena suggerite.",
};

function songLines(r) {
  const theme = (r.theme || "").trim() || "ricavalo dal testo di partenza";
  const lines = [`Tema della canzone: ${theme}`, LANG_RULES[r.language] || LANG_RULES.it];
  if (r.source && r.source.trim()) lines.push(`${SOURCE_NOTE}\n---\n${r.source.trim()}\n---`);
  if (r.mood) lines.push(`Atmosfera: ${r.mood}`);
  if (r.genre || r.genreLabel) {
    lines.push(`Genere / stile del brano: ${r.genreLabel || r.genre}`);
    lines.push(GENRE_LYRIC_NOTES[r.genre] || "Scrivi parole, metrica e rime adatte a questo genere.");
  }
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
  if (variants) lines.push(r.format === "compact"
    ? "Write three clearly different proposals (different genre blend, groove or production), not three versions of the same idea."
    : "Write three clearly different proposals, each with its own concept, genre blend and signature moments, not three versions of the same idea.");
  return {
    kind: variants ? "style-variants" : "style",
    system: styleSystem(r.format),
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
  return { kind: "song", system: songSystem(r.format), user: lines.join("\n"), schema: SONG_SCHEMA, effort: "high" };
}

const REVISION_TEXT = {
  chorus: "Riscrivi solo il ritornello (tutte le sue ripetizioni): più memorabile, con una frase ad effetto più forte. Lascia il resto invariato.",
  natural: "Rendi il testo più naturale, come lo direbbe una persona che parla: sostituisci i versi ricercati o pieni di metafore con frasi semplici e dirette, togli le immagini in più (al massimo una per strofa), le parole da poesia e le costruzioni auliche. Tieni l'idea del ritornello e la struttura.",
  raw: "Rendi il testo più crudo e diretto: meno metafore decorative, più dettagli concreti e parole dure, frasi più corte.",
  poetic: "Rendi il testo più poetico: sostituisci i versi piatti o prevedibili con immagini più personali e sorprendenti, prese da cose concrete e comprensibili al primo ascolto, senza parole auliche né perdere cantabilità.",
  emotional: "Rendi il testo più emozionante: dettagli più intimi e precisi, una confessione più scoperta nel ponte, un crescendo fino all'ultimo ritornello. Niente melodramma né frasi fatte. Tieni la struttura.",
  punchlines: "Aggiungi frasi ad effetto: fai chiudere ogni strofa con un verso che resta (un ribaltamento, un contrasto secco, una verità detta in parole comuni) e rafforza la frase chiave del ritornello. Lascia semplici i versi attorno.",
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
