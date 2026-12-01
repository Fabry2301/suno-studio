// Catalogo musicale curato: gli "ingredienti" del generatore a regole.

export const STYLE_MAX_CHARS = 1000;

export const GENRES = {
  pop: { label: "Pop", bpm: [92, 124],
    fusions: ["chamber pop", "art pop", "baroque pop", "sophisti-pop", "dream pop", "hyperpop textures"],
    instruments: ["felt piano", "Juno-60 pads", "palm-muted electric guitar", "upright bass", "string quartet"] },
  indie: { label: "Indie / Alternative", bpm: [84, 132],
    fusions: ["math rock", "slowcore", "post-punk", "shoegaze", "midwest emo", "krautrock motorik"],
    instruments: ["chorus-drenched guitars", "baritone guitar", "Wurlitzer", "brushed drums", "lap steel"] },
  cantautorato: { label: "Cantautorato italiano", bpm: [66, 104],
    fusions: ["Italian cantautore", "chanson", "bossa nova", "chamber jazz", "Mediterranean folk", "1970s Italian orchestral pop"],
    instruments: ["fingerpicked classical guitar", "upright piano", "accordion", "pizzicato strings", "clarinet"] },
  elettronica: { label: "Elettronica", bpm: [100, 140],
    fusions: ["IDM", "UK garage", "ambient techno", "glitch", "minimal house", "footwork"],
    instruments: ["modular synth arpeggios", "granular vocal chops", "TR-808", "FM bells", "tape-delayed Rhodes"] },
  rnb: { label: "R&B / Neo-soul", bpm: [68, 98],
    fusions: ["neo-soul", "alt-R&B", "jazz fusion", "lo-fi soul", "gospel"],
    instruments: ["Rhodes with tremolo", "fretless bass", "Moog bass", "muted trumpet", "Hammond B3"] },
  rock: { label: "Rock", bpm: [96, 150],
    fusions: ["stoner", "post-rock", "desert rock", "garage", "progressive rock", "noise rock"],
    instruments: ["fuzz bass", "Mellotron flutes", "12-string Rickenbacker", "baritone sax", "tom-heavy drums"] },
  hiphop: { label: "Hip-hop", bpm: [78, 98],
    fusions: ["jazz rap", "boom bap", "cloud rap", "drumless rap", "abstract hip-hop", "trap soul"],
    instruments: ["dusty sampled strings", "SP-1200 drums", "upright bass loop", "vibraphone", "detuned choir sample"] },
  folk: { label: "Folk / Acustico", bpm: [70, 116],
    fusions: ["freak folk", "Appalachian", "Celtic", "nordic folk", "psych folk", "fado"],
    instruments: ["nylon guitar", "banjo clawhammer", "hurdy-gurdy", "cello", "harmonium"] },
  cinematic: { label: "Cinematico / Orchestrale", bpm: [60, 110],
    fusions: ["neo-classical", "minimalism", "dark ambient", "spaghetti western", "chamber orchestra"],
    instruments: ["prepared piano", "low brass", "celesta", "solo viola", "taiko ensemble"] },
  jazz: { label: "Jazz", bpm: [72, 180],
    fusions: ["modal jazz", "spiritual jazz", "nu jazz", "ECM-style chamber jazz", "Ethio-jazz"],
    instruments: ["tenor sax", "double bass", "ride cymbal with rivets", "flugelhorn", "vibraphone"] },
};

export const MOODS = {
  malinconico: { label: "Malinconico", adjectives: ["bittersweet", "wistful", "rain-soaked", "nostalgic but unsentimental"], modes: ["Dorian", "Aeolian", "Mixolydian b6"] },
  euforico: { label: "Euforico", adjectives: ["luminous", "ecstatic", "sun-bleached", "weightless"], modes: ["Lydian", "Ionian", "Mixolydian"] },
  oscuro: { label: "Oscuro / Teso", adjectives: ["brooding", "nocturnal", "claustrophobic", "smoldering"], modes: ["Phrygian", "Locrian-tinged minor", "Harmonic minor", "Phrygian dominant"] },
  intimo: { label: "Intimo", adjectives: ["hushed", "close-mic'd", "confessional", "tender"], modes: ["Ionian", "Dorian", "Lydian"] },
  sognante: { label: "Sognante", adjectives: ["hazy", "floating", "half-remembered", "iridescent"], modes: ["Lydian", "Whole-tone colored major", "Mixolydian"] },
  rabbioso: { label: "Rabbioso / Ribelle", adjectives: ["serrated", "defiant", "restless", "combustible"], modes: ["Phrygian", "Blues-inflected minor", "Aeolian"] },
  romantico: { label: "Romantico", adjectives: ["candlelit", "aching", "slow-burning", "velvet"], modes: ["Ionian with borrowed iv", "Dorian", "Lydian"] },
};

export const MELODY = [
  "melody built on wide leaps (sixths and sevenths) resolving stepwise",
  "chorus hook that starts on an off-beat and lands on the 9th",
  "verse melody in a narrow range, chorus suddenly opens up an octave higher",
  "call-and-response between lead vocal and an instrumental counter-melody",
  "melodic line that avoids the tonic until the final chorus",
  "syncopated phrasing that pulls against the beat",
  "pentatonic hook bent with one unexpected chromatic passing note",
  "descending chromatic line hidden under the chorus",
  "motif introduced on an instrument in the intro, later sung as the hook",
  "asymmetric phrases (5-bar and 7-bar) instead of predictable 4-bar loops",
];

export const HARMONY = [
  "modal interchange with a borrowed bVII and iv minor",
  "chromatic mediant shift into the chorus",
  "key change up a minor third for the last chorus",
  "extended chords (maj9, m11, add13) instead of plain triads",
  "pedal point in the bass while chords move above it",
  "deceptive cadence before every chorus",
  "tritone substitution in the turnaround",
  "suspended chords that refuse to resolve until the outro",
  "Picardy third at the very end",
  "slow harmonic rhythm in verses, faster chord changes in the chorus",
];

export const RHYTHM = [
  "7/8 groove in the verses, straight 4/4 chorus",
  "half-time chorus feel",
  "3-against-2 polyrhythm between percussion and guitar",
  "shuffled hi-hats over a straight kick",
  "drums drop out completely in the second verse",
  "6/8 lilt",
  "ghost-note heavy snare with a lazy, behind-the-beat pocket",
  "breakbeat that slowly builds from a single rim click",
  "displaced kick pattern that feels like it is stumbling forward",
  "tempo slowdown (ritardando) into the bridge",
];

export const VOCALS = {
  femminile: ["breathy female alto", "female mezzo with a raw upper register", "smoky female contralto"],
  maschile: ["warm male baritone", "fragile male falsetto", "gravelly male tenor"],
  duetto: ["male and female duet with overlapping harmonies", "intertwined duet voices answering each other"],
  coro: ["small gospel-tinged choir", "stacked layered self-harmonies"],
  strumentale: [],
};

export const VOCAL_DETAILS = [
  "intimate close-mic'd delivery", "spoken-word passages in the bridge",
  "doubled vocals panned wide in the chorus", "subtle vocal fry on low notes",
  "wordless vocal hook (ooh/aah) as a counter-melody", "ad-libs only in the final chorus",
];

export const PRODUCTION = [
  "analog tape saturation", "dry, upfront mix with very little reverb", "huge plate reverb on the snare only",
  "lo-fi cassette warble in the intro", "room mics capturing the space", "sidechained pads breathing with the kick",
  "wide stereo field with mono low end", "vinyl crackle that disappears when the chorus hits",
  "sparse arrangement with lots of negative space", "glitchy stutter edits as transitions",
];

export const ARRANGEMENT = [
  "starts with solo voice and one instrument, builds layer by layer",
  "false ending followed by a quiet coda",
  "bridge strips everything back to voice and a single drone",
  "instrumental break featuring an unexpected solo",
  "outro that reprises the intro motif in a different key",
  "chorus arrives early, after only one short verse",
  "dynamic contrast: whispered verses, explosive choruses",
];

export const ERAS = ["", "1970s", "1980s", "1990s", "2000s", "future-retro"];

export const CLICHES_BY_GENRE = {
  pop: ["generic EDM drop", "four-chord loop", "auto-tune"],
  indie: ["generic acoustic strumming", "whistling hook"],
  cantautorato: ["melodramatic ballad", "generic Sanremo arrangement"],
  elettronica: ["generic EDM drop", "supersaw build-up"],
  rnb: ["generic trap hi-hats", "auto-tune"],
  rock: ["generic power chords", "arena rock cliche"],
  hiphop: ["generic trap beat", "auto-tune"],
  folk: ["generic acoustic strumming", "stomp-clap"],
  cinematic: ["epic trailer braams", "generic orchestral swell"],
  jazz: ["elevator jazz", "smooth jazz"],
};

export const CLICHES_COMMON = ["four-chord loop", "predictable chorus"];
