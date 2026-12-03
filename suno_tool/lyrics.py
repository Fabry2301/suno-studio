"""Generatore di testi per Suno (italiano, inglese o bilingue) tramite Claude.

Se non ci sono credenziali Anthropic, restituisce il prompt completo da incollare
a mano in Claude (o in un altro chatbot), cosi lo strumento resta utilizzabile.
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field

MODEL = "claude-opus-5-5"

SYSTEM_PROMPT = """\
Sei un cantautore che scrive canzoni vere, da cantare, non poesie da leggere. Scrivi testi destinati a Suno, che li canterà così come sono.

La regola che viene prima di tutte: un testo di canzone suona come una persona che parla. Ogni verso deve poter essere detto ad alta voce a qualcuno, al bar o al telefono, senza che sembri recitato. Se un verso funziona solo sulla carta, va riscritto.

Come scrivi:
- Quasi tutti i versi sono semplici e diretti: frasi normali, parole di tutti i giorni, la sintassi del parlato. Le canzoni che restano sono fatte per lo più di frasi piane; l'effetto nasce da quello che si dice, non da come lo si decora.
- Le immagini sono poche e scelte: al massimo una per strofa, e deve essere qualcosa che chi canta ha visto davvero (un oggetto, un gesto, un posto preciso). Niente metafora in ogni riga, niente catene di immagini, niente elenchi di oggetti uno dopo l'altro.
- Una sola idea forte per canzone, quella del ritornello, detta in parole semplici. Non serve una trovata a ogni verso: un verso brillante spicca solo se attorno c'è parlato.
- Le emozioni si possono anche dire chiaramente (\"mi manchi\", \"non torno\", \"ho paura\"): è il contesto concreto a renderle vere.
- Il ritornello è corto, facile da ricordare e si ripete uguale (o quasi) ogni volta. La ripetizione è una forza, non un difetto.
- Le strofe raccontano qualcosa che succede o è successo: chi, dove, cosa. Il ponte può cambiare angolo, ma senza colpi di scena forzati né \"morali\".
- Rime naturali: rime imperfette e assonanze vanno benissimo, e non serve rimare ogni verso. Mai piegare la frase o scegliere una parola strana per far tornare la rima.
- Metrica cantabile: versi di lunghezza simile tra strofe corrispondenti, accenti che cadono dove cadrebbero parlando.

Cosa evitare, perché fa suonare il testo artificiale:
- Accostamenti astratto-concreto ricercati (\"il sale del tempo\", \"l'eco del silenzio\", \"tasche piene di settembre\", \"a clock made of rain\").
- Il vocabolario da poesia generica: anima, abisso, infinito, eco, frammenti, polvere di stelle, cenere, silenzio che urla; in inglese echoes, shadows, whispers, embers, shattered, hollow, neon, tapestry, ignite, fading.
- Frasi fatte da canzone (\"nel profondo del mio cuore\", \"stelle nel cielo\", \"you're my everything\", \"dance the night away\") e coppie di rima scontate (cuore/amore, fire/desire, night/light, sole/parole).
- Inversioni e costruzioni auliche che nessuno userebbe parlando; versi che spiegano la metafora appena fatta; aggettivi in coppia o in terna.

Prima di consegnare, rileggi il testo come se lo cantassi: semplifica ogni verso che suona scritto invece che detto e togli le immagini in più.

Formato per Suno:
- Prima riga: TITOLO: <titolo>
- Poi il testo, con ogni sezione introdotta da un meta-tag tra parentesi quadre \
([Intro], [Verse 1], [Pre-Chorus], [Chorus], [Bridge], [Outro]...). Segui la struttura \
richiesta se c'è.
- Puoi aggiungere brevi indicazioni d'interpretazione nei tag, es. [Verse 2 - whispered] \
o [Chorus - full band]. Le parti cantate senza parole vanno tra parentesi tonde: (ooh).
- Nient'altro: niente commenti, spiegazioni o note prima o dopo il testo.
"""

LANG_RULES = {
    "it": "Scrivi interamente in italiano, con accenti naturali sulle sillabe cantate.",
    "en": "Write entirely in English, with natural spoken stress on the sung syllables.",
    "bilingue": (
        "Scrivi in italiano e inglese: strofe in italiano, ritornello in inglese (o il "
        "contrario se suona meglio). Il passaggio di lingua deve sembrare una scelta "
        "espressiva, non una traduzione: le due lingue dicono cose diverse."
    ),
}


@dataclass
class LyricsRequest:
    theme: str
    language: str = "it"              # it | en | bilingue
    mood: str = ""
    point_of_view: str = ""           # es. "prima persona", "lettera a qualcuno"
    images: str = ""                  # immagini/parole da usare
    avoid: str = ""                   # parole o temi da evitare
    structure: list[str] = field(default_factory=list)
    music_style: str = ""             # prompt di stile, per coerenza testo-musica


def build_user_prompt(req: LyricsRequest) -> str:
    lines = [f"Tema della canzone: {req.theme.strip()}"]
    lines.append(LANG_RULES.get(req.language, LANG_RULES["it"]))
    if req.mood:
        lines.append(f"Atmosfera: {req.mood}")
    if req.point_of_view:
        lines.append(f"Punto di vista / voce narrante: {req.point_of_view}")
    if req.images:
        lines.append(f"Immagini o parole da intrecciare nel testo: {req.images}")
    if req.avoid:
        lines.append(f"Da evitare: {req.avoid}")
    if req.structure:
        lines.append("Struttura da seguire (meta-tag Suno): " + " ".join(req.structure))
    if req.music_style:
        lines.append(
            "Stile musicale su cui verrà cantato (adatta metrica e lunghezza dei versi "
            f"al groove): {req.music_style}"
        )
    return "\n".join(lines)


def full_manual_prompt(req: LyricsRequest) -> str:
    """Prompt completo da copiare in un chatbot quando l'API non è disponibile."""
    return SYSTEM_PROMPT + "\n---\n\n" + build_user_prompt(req)


def has_credentials() -> bool:
    return any(os.environ.get(k) for k in ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_PROFILE"))


class LyricsError(Exception):
    pass


def generate_lyrics(req: LyricsRequest) -> dict:
    """Genera il testo con Claude. Ritorna {"title", "lyrics"}."""
    import anthropic

    client = anthropic.Anthropic()
    try:
        # Lo streaming evita timeout; fallbacks="default" fa ripartire la richiesta
        # su un altro modello se questo la rifiuta per policy.
        with client.beta.messages.stream(
            model=MODEL,
            max_tokens=32000,
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            output_config={"effort": "high"},
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": build_user_prompt(req)}],
        ) as stream:
            response = stream.get_final_message()
    except anthropic.AuthenticationError as e:
        raise LyricsError("Chiave API non valida. Controlla ANTHROPIC_API_KEY.") from e
    except anthropic.RateLimitError as e:
        raise LyricsError("Troppe richieste in poco tempo. Riprova tra un minuto.") from e
    except anthropic.APIStatusError as e:
        raise LyricsError(f"Errore dal servizio Claude ({e.status_code}): {e.message}") from e
    except anthropic.APIConnectionError as e:
        raise LyricsError("Impossibile raggiungere Claude. Controlla la connessione.") from e

    if response.stop_reason == "refusal":
        raise LyricsError("Claude non ha scritto questo testo. Prova a riformulare il tema.")

    text = "".join(b.text for b in response.content if b.type == "text").strip()
    if response.stop_reason == "max_tokens":
        text += "\n\n[testo troncato]"

    title = ""
    first, _, rest = text.partition("\n")
    if first.upper().startswith("TITOLO:"):
        title = first.split(":", 1)[1].strip()
        text = rest.strip()
    return {"title": title, "lyrics": text}
