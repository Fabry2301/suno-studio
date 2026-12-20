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
  hiphop: { label: "Hip-hop / Rap", bpm: [78, 98],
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
  funk: { label: "Funk / Disco", bpm: [96, 124],
    fusions: ["P-funk", "nu-disco", "boogie", "Italo disco", "jazz-funk", "Afro-funk"],
    instruments: ["slap bass", "clavinet", "wah-wah rhythm guitar", "horn section", "disco strings"] },
  latin: { label: "Latin", bpm: [88, 128],
    fusions: ["cumbia", "salsa", "tropicália", "bolero", "Afro-Cuban son", "tango nuevo"],
    instruments: ["congas", "tres cubano", "bandoneón", "güiro", "timbales"] },
  reggae: { label: "Reggae / Dub", bpm: [66, 90],
    fusions: ["roots reggae", "dub", "rocksteady", "lovers rock", "ska", "digital dub"],
    instruments: ["offbeat skank guitar", "melodica", "deep dub bass", "bubbling organ", "one-drop drums"] },
  metal: { label: "Metal", bpm: [90, 180],
    fusions: ["doom metal", "post-metal", "sludge", "progressive metal", "blackgaze", "djent"],
    instruments: ["drop-tuned 7-string guitar", "double-kick drums", "distorted bass", "gothic organ", "clean arpeggiated guitar"] },
  blues: { label: "Blues / Soul", bpm: [64, 120],
    fusions: ["Delta blues", "Chicago blues", "Southern soul", "Northern soul", "swamp blues", "desert blues"],
    instruments: ["bottleneck slide guitar", "blues harp", "honky-tonk piano", "horn stabs", "hollow-body electric guitar"] },
  country: { label: "Country / Americana", bpm: [70, 130],
    fusions: ["Americana", "alt-country", "bluegrass", "outlaw country", "cosmic country", "Tex-Mex"],
    instruments: ["pedal steel", "fiddle", "dobro", "mandolin", "twangy Telecaster"] },
  ambient: { label: "Ambient / Downtempo", bpm: [60, 100],
    fusions: ["ambient", "downtempo", "trip-hop", "drone", "new age revival", "dub techno"],
    instruments: ["tape loops", "glass harmonica", "bowed vibraphone", "field recordings", "granular pads"] },
  world: { label: "World / Afro", bpm: [90, 130],
    fusions: ["Afrobeat", "highlife", "Ethio-groove", "Gnawa trance", "Balkan brass", "Tuareg desert rock"],
    instruments: ["talking drum", "kora", "balafon", "oud", "gimbri"] },
  synthwave: { label: "Synthwave / Retro", bpm: [84, 118],
    fusions: ["synthwave", "darkwave", "vaporwave", "coldwave", "city pop", "new wave"],
    instruments: ["gated-reverb drums", "DX7 electric piano", "LinnDrum", "analog brass synth", "arpeggiated bass synth"] },
};

export const MOODS = {
  malinconico: { label: "Malinconico", adjectives: ["bittersweet", "wistful", "rain-soaked", "nostalgic but unsentimental"], modes: ["Dorian", "Aeolian", "Mixolydian b6"] },
  euforico: { label: "Euforico", adjectives: ["luminous", "ecstatic", "sun-bleached", "weightless"], modes: ["Lydian", "Ionian", "Mixolydian"] },
  oscuro: { label: "Oscuro / Teso", adjectives: ["brooding", "nocturnal", "claustrophobic", "smoldering"], modes: ["Phrygian", "Locrian-tinged minor", "Harmonic minor", "Phrygian dominant"] },
  intimo: { label: "Intimo", adjectives: ["hushed", "close-mic'd", "confessional", "tender"], modes: ["Ionian", "Dorian", "Lydian"] },
  sognante: { label: "Sognante", adjectives: ["hazy", "floating", "half-remembered", "iridescent"], modes: ["Lydian", "Whole-tone colored major", "Mixolydian"] },
  rabbioso: { label: "Rabbioso / Ribelle", adjectives: ["serrated", "defiant", "restless", "combustible"], modes: ["Phrygian", "Blues-inflected minor", "Aeolian"] },
  romantico: { label: "Romantico", adjectives: ["candlelit", "aching", "slow-burning", "velvet"], modes: ["Ionian with borrowed iv", "Dorian", "Lydian"] },
  nostalgico: { label: "Nostalgico", adjectives: ["sepia-toned", "faded", "warm-hearted", "homesick"], modes: ["Mixolydian", "Ionian with borrowed iv", "Dorian"] },
  sereno: { label: "Sereno / Rilassato", adjectives: ["unhurried", "sunlit", "easygoing", "gently swaying"], modes: ["Ionian", "Lydian", "Mixolydian"] },
  epico: { label: "Epico", adjectives: ["towering", "heroic", "widescreen", "triumphant"], modes: ["Aeolian", "Dorian", "Ionian with borrowed bVI"] },
  misterioso: { label: "Misterioso", adjectives: ["shadowy", "enigmatic", "fog-bound", "whispering"], modes: ["Phrygian", "Whole-tone colored minor", "Harmonic minor"] },
  giocoso: { label: "Giocoso / Ironico", adjectives: ["playful", "mischievous", "bouncy", "tongue-in-cheek"], modes: ["Ionian", "Mixolydian", "Lydian"] },
  sensuale: { label: "Sensuale", adjectives: ["sultry", "slow-rolling", "late-night", "silky"], modes: ["Dorian", "Aeolian", "Mixolydian"] },
  spirituale: { label: "Spirituale", adjectives: ["reverent", "luminous", "meditative", "uplifting"], modes: ["Dorian", "Mixolydian", "Lydian"] },
  inquieto: { label: "Inquieto / Ansioso", adjectives: ["jittery", "uneasy", "flickering", "breathless"], modes: ["Locrian-tinged minor", "Phrygian", "Harmonic minor"] },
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

export const ERAS = ["", "1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "future-retro"];

export const ERA_LABELS = {
  "1950s": "Anni '50", "1960s": "Anni '60", "1970s": "Anni '70", "1980s": "Anni '80",
  "1990s": "Anni '90", "2000s": "Anni 2000", "2010s": "Anni 2010", "future-retro": "Retrofuturo",
};

// Suono / produzione scelto dall'utente (al posto della produzione casuale).
export const PRODUCTION_STYLES = {
  lofi: { label: "Lo-fi / casalingo", items: ["lo-fi cassette warble", "bedroom-recorded intimacy with tape hiss", "bit-crushed drums", "warped vinyl crackle"] },
  analog: { label: "Analogico vintage", items: ["analog tape saturation", "room mics capturing the space", "vintage ribbon-mic warmth", "narrow 1960s-style stereo"] },
  modern: { label: "Moderno pulito", items: ["crisp, polished modern mix", "punchy compressed drums", "wide stereo field with mono low end", "sidechained pads breathing with the kick"] },
  live: { label: "Live in studio", items: ["live band recorded in one room", "natural bleed between instruments", "raw takes with minimal overdubs", "audible room ambience"] },
  cinematic: { label: "Ampio cinematico", items: ["huge hall reverb", "slow-building dynamics", "wide cinematic stereo image", "deep sub swells under the climaxes"] },
  minimal: { label: "Minimale / spoglio", items: ["sparse arrangement with lots of negative space", "dry, upfront mix with very little reverb", "only three or four elements at a time", "silence used as an instrument"] },
  experimental: { label: "Sperimentale", items: ["glitchy stutter edits as transitions", "reversed textures", "granular time-stretching", "sudden dropouts and tape-stops"] },
};

// Tonalità (nota di base): si combina con il modo scelto dall'atmosfera.
export const KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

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
  funk: ["generic disco loop", "cheesy slap-bass solo"],
  latin: ["generic reggaeton beat", "auto-tune"],
  reggae: ["generic tropical house", "cheesy steel drums"],
  metal: ["generic chugging breakdown", "cookie-cutter metalcore"],
  blues: ["generic 12-bar shuffle", "bar-band cliche"],
  country: ["bro-country", "generic stomp-clap"],
  ambient: ["generic chillout", "spa music"],
  world: ["generic tribal drums", "stock world-music chants"],
  synthwave: ["generic 80s pastiche", "cheesy saxophone solo"],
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
  nostalgico: [
    ["Polaroid Summer", "warm, slightly washed-out colors that never fully sharpen"],
    ["Old Jukebox", "familiar shapes heard through worn speakers"],
    ["Postcard Static", "a memory arriving with a little noise around it"],
    ["Bicycle Evenings", "an easy loop that feels like a road you know by heart"],
  ],
  sereno: [
    ["Slow Harbor", "everything moves at the pace of small waves"],
    ["Sunday Window", "light, open space between every instrument"],
    ["Linen Breeze", "soft textures gently lifting on each phrase"],
    ["Garden Clock", "a relaxed groove that never hurries the melody"],
  ],
  epico: [
    ["Mountain Engine", "layers stack like rock strata into a towering peak"],
    ["Northern Banner", "a melody that marches forward and never retreats"],
    ["Storm Cathedral", "huge spaces filled one wall at a time"],
    ["Last Horizon", "a theme that keeps climbing toward one final summit"],
  ],
  misterioso: [
    ["Locked Lighthouse", "a signal repeating from a place no one can reach"],
    ["Fog Alphabet", "half-hidden motifs that only reveal themselves later"],
    ["Hidden Stair", "harmonies stepping somewhere unexpected"],
    ["Moth Radio", "faint voices drifting in from the edges of the mix"],
  ],
  giocoso: [
    ["Rubber Parade", "bouncy figures tripping over each other on purpose"],
    ["Pocket Circus", "tiny instruments playing a big show"],
    ["Wink Machine", "rhythmic jokes that land just off the beat"],
    ["Lemonade Riot", "sweet hooks with a cheeky sour twist"],
  ],
  sensuale: [
    ["Velvet Hour", "a slow groove that leans back and takes its time"],
    ["Silk Smoke", "notes that curl and linger in the air"],
    ["Low Lamp", "warm, close sounds in a dim room"],
    ["Midnight Pulse", "a heartbeat bass under breathy phrases"],
  ],
  spirituale: [
    ["Open Sky Chapel", "voices and drones rising into a wide, bright space"],
    ["River Prayer", "a repeated phrase that grows deeper with each pass"],
    ["Lantern Procession", "a slow, steady walk toward the light"],
    ["Quiet Bell", "one resonant tone that everything gathers around"],
  ],
  inquieto: [
    ["Flicker Corridor", "a pulse that keeps changing lanes"],
    ["Paper Thin Walls", "every small sound feels too close"],
    ["Ticking Lungs", "short, breathless phrases chasing a nervous beat"],
    ["Elevator Fault", "harmony that drops a step when you least expect it"],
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
  "slap bass": "popping slap bass locked to the kick as the low end",
  "clavinet": "funky clavinet stabs syncopated against the groove",
  "wah-wah rhythm guitar": "scratchy wah-wah rhythm guitar chopping sixteenths",
  "horn section": "tight horn section punching short riffs",
  "disco strings": "sweeping disco strings rising into the choruses",
  "congas": "interlocking congas driving the pulse",
  "tres cubano": "bright tres cubano playing a repeating montuno",
  "bandoneón": "breathy bandoneón with dramatic swells",
  "güiro": "scraping güiro keeping time",
  "timbales": "crackling timbale fills between sections",
  "offbeat skank guitar": "choppy offbeat skank guitar on every upbeat",
  "melodica": "reedy melodica playing the lead melody",
  "deep dub bass": "deep round dub bass as the low end",
  "bubbling organ": "bubbling organ shuffle on the offbeats",
  "one-drop drums": "one-drop drums with rimshots keeping time",
  "drop-tuned 7-string guitar": "drop-tuned 7-string guitar with crushing low riffs",
  "double-kick drums": "relentless double-kick drums driving the pulse",
  "distorted bass": "distorted bass grinding as the low end",
  "gothic organ": "gothic pipe organ chords looming in the background",
  "clean arpeggiated guitar": "clean arpeggiated guitar ringing between the heavy parts",
  "bottleneck slide guitar": "bottleneck slide guitar crying between vocal lines",
  "blues harp": "wailing blues harp bending notes",
  "honky-tonk piano": "rolling honky-tonk piano with barrelhouse fills",
  "horn stabs": "punchy horn stabs accenting the chorus",
  "hollow-body electric guitar": "warm hollow-body electric guitar with sparse licks",
  "pedal steel": "weeping pedal steel gliding between chords",
  "fiddle": "fiddle weaving a lively counter-melody",
  "dobro": "resonant dobro slide answering the melody",
  "mandolin": "tremolo-picked mandolin sparkling on top",
  "twangy Telecaster": "twangy Telecaster with chicken-picked licks",
  "tape loops": "slowly degrading tape loops as the harmonic bed",
  "glass harmonica": "ethereal glass harmonica tones floating above",
  "bowed vibraphone": "bowed vibraphone shimmering with endless sustain",
  "field recordings": "field recordings of rain and distant streets as the bed",
  "granular pads": "granular pads slowly morphing under everything",
  "talking drum": "talking drum bending pitch in conversation with the voice",
  "kora": "cascading kora patterns carrying the main motif",
  "balafon": "woody balafon riffs interlocking with the rhythm",
  "oud": "ornamented oud phrases in the gaps",
  "gimbri": "hypnotic gimbri bass as the low end",
  "gated-reverb drums": "huge gated-reverb drums keeping time",
  "DX7 electric piano": "glassy DX7 electric piano chords",
  "LinnDrum": "punchy LinnDrum machine pulse",
  "analog brass synth": "bold analog brass synth playing the hook",
  "arpeggiated bass synth": "pulsing arpeggiated bass synth as the low end",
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
  nostalgico: ["faded snapshot → warm recollection → bittersweet swell → gentle fade",
    "old radio hum → familiar groove → heart-tugging chorus → last look back"],
  sereno: ["soft morning → easy sway → open-hearted chorus → calm landing",
    "still water → gentle current → sunny lift → quiet shore"],
  epico: ["distant call → gathering forces → colossal climax → triumphant afterglow",
    "lone voice → marching build → full-scale summit → ringing finale"],
  misterioso: ["fog → a hidden pulse → revelation → the question remains",
    "faint signal → growing suspicion → shadowy climax → unresolved silence"],
  giocoso: ["cheeky intro → bouncing verses → silly-big chorus → playful button ending",
    "tiptoe start → mischievous build → full-band romp → surprise stop"],
  sensuale: ["low light → slow approach → simmering peak → lingering afterglow",
    "whispered intro → rolling groove → heated chorus → soft exhale"],
  spirituale: ["single drone → rising chant → radiant peak → quiet blessing",
    "solitude → gathering voices → uplifting release → stillness"],
  inquieto: ["nervous tick → tightening loop → frantic burst → uneasy calm",
    "shallow breath → racing pulse → overload → abrupt cut"],
};

// ---------------------------------------------------------------- varietà aggiuntiva
// Concept validi per qualsiasi atmosfera (si sommano a quelli dell'atmosfera scelta).
export const CONCEPTS_ANY = [
  ["Tide Table", "the groove swells and recedes in long breaths"],
  ["Night Bus", "a steady pulse with passing sounds panning by"],
  ["Second Skin", "the voice doubled so closely it sounds like one person and a shadow"],
  ["Slow Fuse", "one rhythmic cell that tightens by a tiny step each verse"],
  ["Attic Radio", "everything sounds heard from the room below, opening up in the chorus"],
  ["Loose Thread", "one melodic line left unresolved until the final bar"],
  ["Cold Coffee Hours", "a sparse, patient groove with long spaces between notes"],
  ["Mirror Room", "each phrase is answered by its own inversion"],
  ["Borrowed Light", "major chords tinted by a single minor note"],
  ["Highway Hymn", "a road-song pulse carrying a choir-like refrain"],
  ["Ghost Piano", "a piano that appears only in the spaces between the vocal lines"],
  ["Small Hours Waltz", "a three-beat sway that slips into four for the chorus"],
  ["Wet Paint", "bright layers added one by one, each slightly out of tune with the last"],
  ["Quiet Riot", "a restrained verse that carries all the tension of a loud chorus"],
  ["Long Goodbye", "the final chorus keeps extending, losing an instrument each time"],
  ["Postcard Static", "short sampled-sounding phrases looped under a live band"],
  ["Hollow Drum", "a single low drum carries the pulse while everything else floats"],
  ["Salt and Smoke", "a warm, dusty rhythm section against a clean, bright lead"],
  ["Pocket Thunder", "a tight small groove that swells into a huge room sound"],
  ["Stairwell Choir", "voices stacked in tight harmonies with a big natural echo"],
  ["Kitchen Table", "a close, acoustic, unpolished sound, as if recorded in one take"],
  ["Reverse Hook", "the main hook returns played backwards in the bridge"],
  ["Lantern Walk", "a steady walking tempo with a bright motif that appears and disappears"],
  ["Broken Metronome", "a pulse that drifts off the grid and snaps back in the chorus"],
];

export const ARCS_ANY = [
  "solo voice → rhythm enters → everything at once → one held chord",
  "steady groove → gradual thinning → sudden full-band return → quiet last line",
  "false calm → slow tension → release at the bridge → warm afterglow",
  "sparse and dry → layered and wide → stripped back → one last wide chorus",
  "mid-tempo walk → key lift → breathless sprint → slow exhale",
  "intimate verse → big chorus → intimate bridge → huge final chorus",
  "pulse alone → melody arrives → harmony blooms → everything dissolves into the pulse",
  "quiet start → two contrasting halves → reprise of the opening in a new key",
  "restrained throughout → one unexpected swell → return to restraint",
  "loud opening → progressively quieter verses → whispered final chorus",
];

export const SIGNATURE_MOMENTS_MORE = [
  "the second verse repeats the first melody on a different instrument",
  "a single handclap pattern appears only in the last two choruses",
  "a low drone enters in the bridge and stays until the end",
  "a bar of 5/4 breaks up the last phrase of each verse",
  "the outro keeps looping one phrase while instruments leave one by one",
  "a short key lift happens only on the second chorus",
  "a brief stop-time break leaves just a click and the lead before the last chorus",
];

// Solo se c'è una voce.
export const SIGNATURE_MOMENTS_VOCAL = [
  "the instrumental solo plays the same notes as the vocal hook",
  "the pre-chorus is a cappella before the beat returns",
  "the vocal drops to a spoken whisper for the last line of the final chorus",
  "the last time, the chorus is sung unaccompanied",
  "background voices answer the lead only in the bridge",
  "the last note of every verse is held until the band catches up",
];

export const VOCAL_DETAILS_MORE = [
  "audible breath between phrases", "close harmony a third above, only in the chorus",
  "half-sung, half-spoken verses", "one cracked high note left unpolished",
  "whispered double under the lead in the verses", "falsetto flip on the last word of each chorus",
  "dry, unprocessed voice with no reverb", "call-and-response backing vocals",
  "conversational phrasing slightly behind the beat", "choir-like layered stack in the final chorus",
];

export const MELODY_MORE = [
  "hook built on repeated notes that only changes on the last repetition",
  "melody that climbs in small steps and falls in one big leap",
  "chorus hook that is mostly rests, with the words landing on the off-beats",
  "counter-melody in the low register under a high lead",
  "hook that is first hummed, then sung with words in the second chorus",
  "verse and chorus share one melodic cell, played at different speeds",
  "stepwise melody with one blue note on the key word",
  "vocal line that follows the bass instead of the chords",
];

export const HARMONY_MORE = [
  "parallel chords moving in thirds over a static bass note",
  "minor chorus after major verses",
  "drone on the tonic throughout, with chords shifting over it",
  "plagal cadence ('amen' ending) at the close of each chorus",
  "chord changes that land half a beat early",
  "bass walking down in half steps under held chords",
  "open fifths and no thirds in the verses, full chords in the chorus",
  "relative minor reached through a sudden bVI chord",
];

export const RHYTHM_MORE = [
  "swung sixteenth-note feel with a light, floating kick",
  "four-on-the-floor pulse that only appears in the last chorus",
  "percussion built from found objects and hand claps",
  "slow 12/8 sway",
  "double-time hi-hats over a half-time snare",
  "stop-start groove with a bar of silence every eight bars",
  "brushed snare with a loose, walking pulse",
  "mid-tempo shuffle that straightens out in the chorus",
];

export const PRODUCTION_MORE = [
  "close, dry vocal with a long ambient tail on the last word",
  "tape-delay throws on the last word of each line",
  "parallel compression on the drums for a big, punchy room",
  "bit-crushed texture in the verses, clean and wide in the chorus",
  "overdriven small-amp guitars panned hard left and right",
  "mono verses that open to stereo in the chorus",
  "subtle tape wobble on the keys",
  "live-in-the-room feel with audible breath and fingers on strings",
];

export const ARRANGEMENT_MORE = [
  "verse 2 adds one new instrument and takes one away",
  "the third chorus is half the length of the first",
  "intro starts mid-phrase, as if the song was already playing",
  "ends abruptly on the downbeat instead of fading",
];

export const ADJECTIVES_MORE = {
  malinconico: ["grey-blue", "slow-fading", "quietly aching", "autumnal"],
  euforico: ["glittering", "wide-open", "fizzing", "sky-high"],
  oscuro: ["cavernous", "gritty", "midnight-black", "tense"],
  intimo: ["bare", "whispered", "fireside", "handwritten"],
  sognante: ["soft-focus", "drifting", "pastel", "gauzy"],
  rabbioso: ["raw", "snarling", "fist-up", "abrasive"],
  romantico: ["slow-dance", "honeyed", "longing", "moonlit"],
  nostalgico: ["tape-worn", "golden-hour", "dusty", "old-photograph"],
  sereno: ["breezy", "still", "calm", "open-air"],
  epico: ["monumental", "sweeping", "stormy", "soaring"],
  misterioso: ["veiled", "uncanny", "twilit", "strange"],
  giocoso: ["cheeky", "skipping", "wry", "bright-eyed"],
  sensuale: ["smoky", "warm-lit", "languid", "slinky"],
  spirituale: ["hymn-like", "still-water", "prayerful", "glowing"],
  inquieto: ["nervy", "twitchy", "off-balance", "tightly wound"],
};
