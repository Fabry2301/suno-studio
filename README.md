# Suno Studio

Strumento locale per preparare canzoni su Suno v6:

1. **Prompt musicale**: genera il campo *Style of Music*, il campo *Exclude Styles* e una struttura di sezioni. Combina fusioni di generi, modi (Dorian, Lydian…), tecniche melodiche e armoniche, ritmi e produzione per allontanarsi dai cliché. Funziona offline.
2. **Testo**: scrive il testo in italiano, inglese o bilingue con Claude, già formattato con i meta-tag di Suno (`[Verse]`, `[Chorus]`…). Senza chiave API prepara un prompt completo da incollare in Claude.

## Cosa fa (v2)

- **L'idea**: tema della canzone e **artista di riferimento** facoltativo. Claude ne imita il modo di
  scrivere e il suono senza copiare versi e senza scriverne il nome (filtro automatico sullo style).
- **Crea canzone completa**: titolo, style, esclusioni e testo pensati insieme.
- **Style**: generatore a regole offline, oppure **Rifinisci con Claude** e **3 varianti**.
  **Formato style**: *Ricco* (concept sonoro con un nome, blocchi Tempo / Tonality / Voice /
  Instrumentation / Production, momenti firma e arco emotivo) oppure *Compatto* (descrizione densa).
- **Testo**: scrittura con Claude, **3 varianti** e **ritocchi** (ritornello, più crudo, più poetico,
  più emozionante, frasi ad effetto, accorcia, cambia finale, modifica libera).
- Interfaccia a schede in basso: Idea, Testo, Musica, Archivio.
- **Archivio** sul dispositivo, con esporta/importa su file per il backup.
- Senza chiave API, ogni pulsante di Claude prepara un prompt da incollare nell'app di Claude.

Test: `npm test` (Node 22+).

## App per telefono (Android)

La cartella `docs/` è un'app web installabile. Pubblicata su GitHub Pages, dal telefono:
apri il link in Chrome e tocca **Installa app** (oppure menu ⋮ → *Installa app*).
L'app ha la sua icona, si apre a schermo intero e i prompt musicali funzionano anche offline.

Pubblicazione: repository GitHub pubblico → Settings → Pages → Branch `main`, cartella `/docs`.

## Versione browser sul PC

Fai doppio clic su `docs/index.html`: si apre nel browser, senza installare nulla.
Per scrivere i testi direttamente, apri "Impostazioni Claude" e incolla la tua chiave API.
Serve internet solo per i testi.

## Versione Python (alternativa)

```powershell
pip install -r requirements.txt
python app.py
```

Poi apri http://127.0.0.1:5000 (oppure fai doppio clic su `avvia.bat`).

## Generare i testi direttamente (chiave Claude)

Crea una chiave su https://platform.claude.com e, prima di avviare:

```powershell
$env:ANTHROPIC_API_KEY = "la-tua-chiave"
python app.py
```

Modello usato: `claude-opus-5-5` (pochi centesimi a testo).

## Come usarlo su Suno

- Copia **Style of Music** nel campo stile (Custom mode).
- Copia **Exclude Styles** nel campo esclusioni.
- Copia **Lyrics** nel campo testo.
- Il **seed** ti permette di rigenerare lo stesso prompt; cambia "Audacia" per risultati più o meno sperimentali.
