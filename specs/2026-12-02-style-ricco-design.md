# Style ricco (concept sonoro) — progetto

## Perché
Alcuni utenti di Suno scrivono prompt di stile molto dettagliati: un concept con un nome,
blocchi con un'etichetta (Tempo, Instrumentation, Mood…), strumenti descritti con la loro
tecnica, momenti ricorrenti, un arco emotivo con le frecce. Vogliamo quel livello di
dettaglio, ma senza i loro difetti.

## Cosa teniamo degli esempi
- Un **concept sonoro con un nome** in apertura, con una frase che dice cosa significa in musica.
- **Blocchi con un'etichetta** in ordine fisso: Tempo, Tonality, Voice, Instrumentation,
  Production, Signature moments, Arc.
- **Strumenti con la loro tecnica e il loro ruolo** (lead motif, harmonic bed, low end, pulse, color).
- **Momenti firma**: uno o due eventi ricorrenti e udibili, legati a una sezione.
- **Arco** in 3-5 tappe unite da "→".

## Cosa scartiamo
- Pseudo-scienza e frasi che non si sentono ("quantum frequency ratios", "logarithmic").
- Divieti dentro lo style ("avoid…", "no…"): vanno in Exclude Styles.
- Richieste contraddittorie ("nessun motivo riconoscibile" + "orecchiabile").

## Cosa aggiungiamo rispetto agli esempi
- Nella canzone completa, l'arco e i momenti firma cadono sulle sezioni del testo
  e possono comparire nei meta-tag (es. `[Chorus - stops on a two-beat silence]`).

## Scelte
- Selettore **Formato style**: *Ricco* (predefinito) o *Compatto* (il formato di prima).
  La scelta viene ricordata sul dispositivo.
- Istruzioni a Claude: ruolo comune, formato scelto e regole comuni (`styleSystem(format)`).
- Generatore offline: il formato ricco usa nuovi cataloghi (`CONCEPTS`, `TECHNIQUES`,
  `SIGNATURE_MOMENTS`, `ARCS`) estratti con un seed derivato. Con lo stesso seed il
  formato compatto resta identico a prima (i test golden lo verificano).
- Lunghezza massima sempre di 1000 caratteri. Se lo style è troppo lungo, si tolgono
  prima Melody e Production; il concept e la voce restano.

## Fuori dall'ambito
- La versione Python (`suno_tool/`, `app.py`) resta con il formato di prima.
