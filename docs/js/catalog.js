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

// ---------------------------------------------------------------- formato "ricco"
// Concept sonori: un nome inventato e cosa significa in musica.
export const CONCEPTS = {
  malinconico: [
    ["Salt Clock", "time measured by tides instead of beats"],
    ["Paper Harbor", "a port where every sound arrives already faded"],
    ["Last Tram Home", "a melody that keeps leaving before it resolves"],
    ["Rain Archive", "old phrases replayed softer each time they return"],
  ],
  euforico: [
    ["Glass Sunrise", "every section opens brighter than the last"],
    ["Kite Engine", "a groove that keeps lifting off the downbeat"],
    ["Open Window City", "the mix widens as if the walls were removed"],
    ["Gold Static", "sparkling noise that turns into harmony"],
  ],
  oscuro: [
    ["Iron Lullaby", "a tender melody trapped inside a mechanical pulse"],
    ["Low Tide Engine", "the bass slowly swallows everything above it"],
    ["Basement Choir", "voices heard through concrete, close and muffled"],
    ["Red Signal", "a single repeated note that never stops warning"],
  ],
  intimo: [
    ["Kitchen Light", "sounds of one small room, close enough to touch"],
    ["Two Chairs", "two instruments talking quietly, never at once"],
    ["Pencil Sketch", "a bare arrangement where every detail is audible"],
    ["Breath Map", "phrases shaped by breathing rather than bars"],
  ],
  sognante: [
    ["Cloud Cartography", "harmonies that drift slowly, like weather"],
    ["Velvet Satellite", "a melody orbiting a fixed drone"],
    ["Half Asleep Radio", "music tuned in and out of focus"],
    ["Mirror Garden", "motifs that return reversed and reflected"],
  ],
  rabbioso: [
    ["Broken Metronome", "a pulse that lurches and refuses to settle"],
    ["Wire Fence", "tight, serrated riffs pulled taut against the beat"],
    ["Static Riot", "noise bursts that break into every phrase"],
    ["Hammer and Match", "short percussive hits followed by sudden fire"],
  ],
  romantico: [
    ["Slow Lantern", "a warm glow that grows one instrument at a time"],
    ["Velvet Letter", "a melody written like a long sentence never finished"],
    ["Midnight Waltz Room", "a gentle sway everyone leans into"],
    ["Candle Orbit", "two voices circling the same note"],
  ],
};

// Come si suona ogni strumento e che ruolo ha nel brano.
export const TECHNIQUES = {
  "felt piano": "felt piano with soft repeated chords as the harmonic bed",
  "Juno-60 pads": "slow-attack Juno-60 pads breathing under the verses",
  "palm-muted electric guitar": "palm-muted electric guitar ticking out the eighth-note pulse",
  "upright bass": "upright bass with round, plucked notes carrying the low end",
  "string quartet": "string quartet with close-voiced sustains and short pizzicato answers",
  "chorus-drenched guitars": "chorus-drenched guitars shimmering on arpeggiated chords",
  "baritone guitar": "twangy baritone guitar doubling the bass line",
  "Wurlitzer": "slightly overdriven Wurlitzer comping off the beat",
  "brushed drums": "brushed drums with a soft swishing pulse",
  "lap steel": "lap steel sliding long notes between phrases",
  "fingerpicked classical guitar": "fingerpicked classical guitar carrying the main motif",
  "upright piano": "slightly detuned upright piano with soft-pedal chords",
  "accordion": "accordion swelling only between vocal phrases",
  "pizzicato strings": "pizzicato strings as a gentle rhythmic counterpoint",
  "clarinet": "low-register clarinet weaving a counter-melody",
  "modular synth arpeggios": "modular synth arpeggios slowly opening their filter",
  "granular vocal chops": "granular vocal chops as a stuttering rhythmic color",
  "TR-808": "TR-808 with a long decaying kick as the low end",
  "FM bells": "glassy FM bells answering the melody",
  "tape-delayed Rhodes": "tape-delayed Rhodes chords echoing off the grid",
  "Rhodes with tremolo": "Rhodes with slow tremolo holding extended chords",
  "fretless bass": "singing fretless bass with slides between notes",
  "Moog bass": "warm Moog bass locked tight to the kick",
  "muted trumpet": "Harmon-muted trumpet answering the vocal lines",
  "Hammond B3": "Hammond B3 with Leslie swirl swelling into the choruses",
  "fuzz bass": "fuzz bass grinding under the riffs",
  "Mellotron flutes": "Mellotron flutes as a wobbly vintage color",
  "12-string Rickenbacker": "jangly 12-string electric ringing open chords",
  "baritone sax": "honking baritone sax doubling the riff",
  "tom-heavy drums": "tom-heavy tribal drums driving the pulse",
  "dusty sampled strings": "dusty sampled strings looped as the harmonic bed",
  "SP-1200 drums": "crunchy 12-bit sampled drums with a lazy swing",
  "upright bass loop": "looped upright bass phrase as the low end",
  "vibraphone": "soft-mallet vibraphone with motor vibrato",
  "detuned choir sample": "detuned choir sample hovering in the background",
  "nylon guitar": "nylon guitar with fingertip harmonics as the lead motif",
  "banjo clawhammer": "clawhammer banjo rolling a hypnotic pattern",
  "hurdy-gurdy": "droning hurdy-gurdy holding a pedal tone",
  "cello": "bowed cello with long, expressive lines",
  "harmonium": "breathy harmonium chords pumping under the voice",
  "prepared piano": "prepared piano with muted, percussive notes",
  "low brass": "low brass chorales swelling at section changes",
  "celesta": "celesta sprinkling high, delicate figures",
  "solo viola": "solo viola carrying a dark lyrical counter-melody",
  "taiko ensemble": "distant taiko ensemble marking the big moments",
  "tenor sax": "breathy tenor sax with expressive bends",
  "double bass": "walking double bass carrying the low end",
  "ride cymbal with rivets": "sizzling riveted ride cymbal keeping time",
  "flugelhorn": "warm flugelhorn with long, soft phrases",
};

// Momenti firma: eventi ricorrenti e udibili legati a una sezione.
export const SIGNATURE_MOMENTS = [
  "every chorus ends on a two-beat silence before the band crashes back in",
  "the intro motif returns in the outro slowed down with a tape-stop",
  "a single sustained note rises through the bridge until the final chorus",
  "the drums drop out for one bar before each chorus, leaving the lead exposed",
  "the last chorus modulates up a whole step with a sudden swell",
  "a reversed cymbal swell leads into every new section",
  "the lead motif is echoed by a different instrument each time it returns",
  "the bridge switches to half-time and the bass plays alone for two bars",
  "one unexpected chord colors the end of every chorus",
  "a filtered, radio-like version of the main theme appears in the intro",
];

// Archi emotivi: come cambiano energia e tessitura lungo il brano.
export const ARCS = {
  malinconico: ["hushed memory → swaying confession → open-hearted release → single instrument and breath",
    "grey stillness → slow-building ache → bittersweet lift → quiet acceptance"],
  euforico: ["spark → rising pulse → full-band lift-off → radiant final chorus",
    "morning hum → bouncing groove → weightless breakdown → euphoric peak"],
  oscuro: ["cold drone → creeping pulse → crushing climax → ringing aftermath",
    "whispered threat → tightening groove → violent eruption → hollow silence"],
  intimo: ["one voice in a room → second instrument joins → gentle swell → back to the room",
    "close whisper → warm conversation → quiet confession → fading breath"],
  sognante: ["drifting haze → slow focus → floating peak → dissolve into reverb",
    "half-asleep → gentle current → iridescent bloom → weightless fade"],
  rabbioso: ["restless tension → serrated build → explosive release → defiant final stomp",
    "low growl → pressure builds → all-out eruption → abrupt stop"],
  romantico: ["candlelit intro → slow-burning verses → aching climax → tender coda",
    "first glance → growing warmth → full embrace → lingering last note"],
};
