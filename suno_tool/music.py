"""Generatore di prompt di stile per Suno.

Costruisce prompt articolati combinando un catalogo curato di elementi musicali
(genere, armonia, ritmo, melodia, strumenti, voce, produzione, arrangiamento)
con regole che spingono verso scelte originali e lontane dai cliche.

Il livello di "audacia" (1-3) controlla quanto ci si allontana dal genere di base:
1 = raffinato ma riconoscibile, 2 = ibrido, 3 = sperimentale.
"""

from __future__ import annotations

import random
from dataclasses import dataclass, field

# Limite pratico del campo "Style" di Suno (caratteri).
STYLE_MAX_CHARS = 1000

# ---------------------------------------------------------------------------
# Catalogo
# ---------------------------------------------------------------------------

GENRES: dict[str, dict] = {
    "pop": {
        "label": "Pop",
        "bpm": (92, 124),
        "fusions": ["chamber pop", "art pop", "baroque pop", "sophisti-pop", "dream pop", "hyperpop textures"],
        "instruments": ["felt piano", "Juno-60 pads", "palm-muted electric guitar", "upright bass", "string quartet"],
    },
    "indie": {
        "label": "Indie / Alternative",
        "bpm": (84, 132),
        "fusions": ["math rock", "slowcore", "post-punk", "shoegaze", "midwest emo", "krautrock motorik"],
        "instruments": ["chorus-drenched guitars", "baritone guitar", "Wurlitzer", "brushed drums", "lap steel"],
    },
    "cantautorato": {
        "label": "Cantautorato italiano",
        "bpm": (66, 104),
        "fusions": ["Italian cantautore", "chanson", "bossa nova", "chamber jazz", "Mediterranean folk", "1970s Italian orchestral pop"],
        "instruments": ["fingerpicked classical guitar", "upright piano", "accordion", "pizzicato strings", "clarinet"],
    },
    "elettronica": {
        "label": "Elettronica",
        "bpm": (100, 140),
        "fusions": ["IDM", "UK garage", "ambient techno", "glitch", "minimal house", "footwork"],
        "instruments": ["modular synth arpeggios", "granular vocal chops", "TR-808", "FM bells", "tape-delayed Rhodes"],
    },
    "rnb": {
        "label": "R&B / Neo-soul",
        "bpm": (68, 98),
        "fusions": ["neo-soul", "alt-R&B", "jazz fusion", "lo-fi soul", "gospel"],
        "instruments": ["Rhodes with tremolo", "fretless bass", "Moog bass", "muted trumpet", "Hammond B3"],
    },
    "rock": {
        "label": "Rock",
        "bpm": (96, 150),
        "fusions": ["stoner", "post-rock", "desert rock", "garage", "progressive rock", "noise rock"],
        "instruments": ["fuzz bass", "Mellotron flutes", "12-string Rickenbacker", "baritone sax", "tom-heavy drums"],
    },
    "hiphop": {
        "label": "Hip-hop",
        "bpm": (78, 98),
        "fusions": ["jazz rap", "boom bap", "cloud rap", "drumless rap", "abstract hip-hop", "trap soul"],
        "instruments": ["dusty sampled strings", "SP-1200 drums", "upright bass loop", "vibraphone", "detuned choir sample"],
    },
    "folk": {
        "label": "Folk / Acustico",
        "bpm": (70, 116),
        "fusions": ["freak folk", "Appalachian", "Celtic", "nordic folk", "psych folk", "fado"],
        "instruments": ["nylon guitar", "banjo clawhammer", "hurdy-gurdy", "cello", "harmonium"],
    },
    "cinematic": {
        "label": "Cinematico / Orchestrale",
        "bpm": (60, 110),
        "fusions": ["neo-classical", "minimalism", "dark ambient", "spaghetti western", "chamber orchestra"],
        "instruments": ["prepared piano", "low brass", "celesta", "solo viola", "taiko ensemble"],
    },
    "jazz": {
        "label": "Jazz",
        "bpm": (72, 180),
        "fusions": ["modal jazz", "spiritual jazz", "nu jazz", "ECM-style chamber jazz", "Ethio-jazz"],
        "instruments": ["tenor sax", "double bass", "ride cymbal with rivets", "flugelhorn", "vibraphone"],
    },
}

MOODS: dict[str, dict] = {
    "malinconico": {
        "label": "Malinconico",
        "adjectives": ["bittersweet", "wistful", "rain-soaked", "nostalgic but unsentimental"],
        "modes": ["Dorian", "Aeolian", "Mixolydian b6"],
    },
    "euforico": {
        "label": "Euforico",
        "adjectives": ["luminous", "ecstatic", "sun-bleached", "weightless"],
        "modes": ["Lydian", "Ionian", "Mixolydian"],
    },
    "oscuro": {
        "label": "Oscuro / Teso",
        "adjectives": ["brooding", "nocturnal", "claustrophobic", "smoldering"],
        "modes": ["Phrygian", "Locrian-tinged minor", "Harmonic minor", "Phrygian dominant"],
    },
    "intimo": {
        "label": "Intimo",
        "adjectives": ["hushed", "close-mic'd", "confessional", "tender"],
        "modes": ["Ionian", "Dorian", "Lydian"],
    },
    "sognante": {
        "label": "Sognante",
        "adjectives": ["hazy", "floating", "half-remembered", "iridescent"],
        "modes": ["Lydian", "Whole-tone colored major", "Mixolydian"],
    },
    "rabbioso": {
        "label": "Rabbioso / Ribelle",
        "adjectives": ["serrated", "defiant", "restless", "combustible"],
        "modes": ["Phrygian", "Blues-inflected minor", "Aeolian"],
    },
    "romantico": {
        "label": "Romantico",
        "adjectives": ["candlelit", "aching", "slow-burning", "velvet"],
        "modes": ["Ionian with borrowed iv", "Dorian", "Lydian"],
    },
}

# Tecniche per melodie non banali (il cuore del prompt).
MELODY = [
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
]

HARMONY = [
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
]

RHYTHM = [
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
]

VOCALS = {
    "femminile": ["breathy female alto", "female mezzo with a raw upper register", "smoky female contralto"],
    "maschile": ["warm male baritone", "fragile male falsetto", "gravelly male tenor"],
    "duetto": ["male and female duet with overlapping harmonies", "intertwined duet voices answering each other"],
    "coro": ["small gospel-tinged choir", "stacked layered self-harmonies"],
    "strumentale": [],
}

VOCAL_DETAILS = [
    "intimate close-mic'd delivery",
    "spoken-word passages in the bridge",
    "doubled vocals panned wide in the chorus",
    "subtle vocal fry on low notes",
    "wordless vocal hook (ooh/aah) as a counter-melody",
    "ad-libs only in the final chorus",
]

PRODUCTION = [
    "analog tape saturation",
    "dry, upfront mix with very little reverb",
    "huge plate reverb on the snare only",
    "lo-fi cassette warble in the intro",
    "room mics capturing the space",
    "sidechained pads breathing with the kick",
    "wide stereo field with mono low end",
    "vinyl crackle that disappears when the chorus hits",
    "sparse arrangement with lots of negative space",
    "glitchy stutter edits as transitions",
]

ARRANGEMENT = [
    "starts with solo voice and one instrument, builds layer by layer",
    "false ending followed by a quiet coda",
    "bridge strips everything back to voice and a single drone",
    "instrumental break featuring an unexpected solo",
    "outro that reprises the intro motif in a different key",
    "chorus arrives early, after only one short verse",
    "dynamic contrast: whispered verses, explosive choruses",
]

ERAS = ["", "1970s", "1980s", "1990s", "2000s", "future-retro"]

# Cliche da escludere (campo "Exclude styles" di Suno).
CLICHES_BY_GENRE = {
    "pop": ["generic EDM drop", "four-chord loop", "auto-tune"],
    "indie": ["generic acoustic strumming", "whistling hook"],
    "cantautorato": ["melodramatic ballad", "generic Sanremo arrangement"],
    "elettronica": ["generic EDM drop", "supersaw build-up"],
    "rnb": ["generic trap hi-hats", "auto-tune"],
    "rock": ["generic power chords", "arena rock cliche"],
    "hiphop": ["generic trap beat", "auto-tune"],
    "folk": ["generic acoustic strumming", "stomp-clap"],
    "cinematic": ["epic trailer braams", "generic orchestral swell"],
    "jazz": ["elevator jazz", "smooth jazz"],
}
CLICHES_COMMON = ["four-chord loop", "predictable chorus"]


# ---------------------------------------------------------------------------
# Generazione
# ---------------------------------------------------------------------------

@dataclass
class MusicRequest:
    genre: str = "pop"
    mood: str = "malinconico"
    vocals: str = "femminile"
    boldness: int = 2          # 1-3
    era: str = ""              # "" = casuale
    bpm: int | None = None     # None = scelto dal genere
    extra: str = ""            # note libere dell'utente
    seed: int | None = None


@dataclass
class MusicPrompt:
    style: str
    exclude: str
    structure: list[str]
    details: dict = field(default_factory=dict)
    seed: int = 0

    def to_dict(self) -> dict:
        return {
            "style": self.style,
            "exclude": self.exclude,
            "structure": self.structure,
            "details": self.details,
            "seed": self.seed,
            "chars": len(self.style),
        }


def _pick(rng: random.Random, items: list[str], k: int = 1) -> list[str]:
    return rng.sample(items, min(k, len(items)))


def _structure(rng: random.Random, boldness: int, instrumental: bool) -> list[str]:
    """Sequenza di sezioni con meta-tag Suno, meno prevedibile del classico V-C-V-C."""
    v = "[Instrumental Section]" if instrumental else "[Verse]"
    c = "[Main Theme]" if instrumental else "[Chorus]"
    templates = [
        ["[Intro]", v, "[Pre-Chorus]", c, v, c, "[Bridge]", c, "[Outro]"],
        ["[Intro]", c, v, "[Pre-Chorus]", c, "[Breakdown]", "[Bridge]", c, "[Outro]"],
        ["[Intro]", v, v, c, "[Interlude]", v, c, "[Coda]"],
        ["[Intro]", v, c, "[Instrumental Break]", v, c, "[Bridge]", "[Final Chorus]", "[Fade Out]"],
        ["[Cold Open]", v, "[Pre-Chorus]", c, "[Post-Chorus]", v, c, "[Bridge]", "[Breakdown]", c, "[Outro]"],
    ]
    pool = templates[:2] if boldness == 1 else templates
    return rng.choice(pool)


def generate_music_prompt(req: MusicRequest) -> MusicPrompt:
    seed = req.seed if req.seed is not None else random.randrange(1, 10**6)
    rng = random.Random(seed)

    genre = GENRES.get(req.genre, GENRES["pop"])
    mood = MOODS.get(req.mood, MOODS["malinconico"])
    boldness = max(1, min(3, req.boldness))
    instrumental = req.vocals == "strumentale"

    # Genere ibrido: piu audacia = piu fusioni, anche da altri generi.
    fusions = _pick(rng, genre["fusions"], 1)
    if boldness >= 2:
        other = rng.choice([g for k, g in GENRES.items() if k != req.genre])
        fusions.append(rng.choice(other["fusions"]))
    if boldness == 3:
        other2 = rng.choice([g for k, g in GENRES.items() if k != req.genre])
        fusions.append(rng.choice(other2["fusions"]))
    genre_line = " meets ".join(dict.fromkeys(fusions))

    era = req.era or rng.choice(ERAS)
    bpm = req.bpm or rng.randint(*genre["bpm"])
    mode = rng.choice(mood["modes"])
    adjectives = _pick(rng, mood["adjectives"], 2)

    # Strumentazione: base del genere + un elemento "estraneo" per sorprendere.
    instruments = _pick(rng, genre["instruments"], 2 + (boldness >= 2))
    if boldness >= 2:
        foreign = rng.choice([g for k, g in GENRES.items() if k != req.genre])
        instruments.append(rng.choice(foreign["instruments"]))

    n = {1: 1, 2: 2, 3: 2}[boldness]
    melody = _pick(rng, MELODY, n)
    harmony = _pick(rng, HARMONY, n)
    rhythm = _pick(rng, RHYTHM, 1 if boldness < 3 else 2)
    production = _pick(rng, PRODUCTION, 2)
    arrangement = _pick(rng, ARRANGEMENT, 1)

    if instrumental:
        voice_line = "instrumental, no vocals"
    else:
        voice = rng.choice(VOCALS.get(req.vocals, VOCALS["femminile"]))
        voice_line = f"{voice}, {rng.choice(VOCAL_DETAILS)}"

    # Ordine pensato per Suno: le prime parole pesano di piu.
    parts = [
        f"{', '.join(adjectives)} {genre_line}" + (f", {era} influence" if era else ""),
        f"{bpm} BPM, {mode} mode",
        voice_line,
        ", ".join(melody),
        ", ".join(harmony),
        ", ".join(rhythm),
        ", ".join(instruments),
        ", ".join(production),
        arrangement[0],
    ]
    if req.extra.strip():
        parts.insert(1, req.extra.strip())

    style = ". ".join(p for p in parts if p) + "."
    # Se sfora il limite, togli i dettagli meno importanti dalla coda.
    while len(style) > STYLE_MAX_CHARS and len(parts) > 4:
        parts.pop(-2)
        style = ". ".join(p for p in parts if p) + "."

    exclude = ", ".join(dict.fromkeys(CLICHES_BY_GENRE.get(req.genre, []) + CLICHES_COMMON))

    return MusicPrompt(
        style=style,
        exclude=exclude,
        structure=_structure(rng, boldness, instrumental),
        details={
            "genre": genre_line,
            "era": era,
            "bpm": bpm,
            "mode": mode,
            "mood": mood["label"],
            "instruments": instruments,
            "vocals": voice_line,
        },
        seed=seed,
    )
