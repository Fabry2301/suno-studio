# Suno Studio v2 — progetto

## Perché
Rendere più potenti style e testi: poter dire "suona/scrive come X" senza copiare
né nominare l'artista (Suno blocca i nomi), prompt di stile più coerenti, e un flusso
da app vera (canzone completa, ritocchi, varianti, archivio).

## Obiettivi
1. **Artista di riferimento – testi**: Claude imita il *modo di scrivere* (temi, registro,
   figure retoriche, struttura dei ritornelli), mai versi esistenti, mai il nome nel testo.
2. **Artista di riferimento – style**: Claude traduce l'artista in descrittori musicali
   (genere/epoca, timbro e uso della voce, strumenti, armonia, produzione, arrangiamento).
   Filtro automatico: il nome digitato e i nomi che Claude segnala (artista, band, membri,
   titoli di canzoni/album) vengono rimossi dal prompt prima di mostrarlo.
3. **Style rifinito da Claude**: le regole attuali producono "ingredienti"; Claude li
   trasforma in un prompt coerente (scarta gli accostamenti che stridono), max 1000 caratteri,
   più Exclude Styles e struttura.
4. **Crea canzone**: un pulsante, una chiamata → titolo, style, exclude, testo pensati insieme.
5. **Ritocchi al testo**: riscrivi ritornello, più crudo, più poetico, accorcia, cambia finale,
   più istruzione libera. Lavora sul testo esistente.
6. **Tre varianti**: per style e per testo, una chiamata che restituisce 3 proposte diverse
   affiancate; tocchi quella che vuoi e diventa la versione corrente.
7. **Archivio**: salva titolo, style, exclude, testo, data, artista di riferimento; lista,
   riapri, elimina, esporta/importa file JSON (backup).

## Non obiettivi
- Nessun server o account: resta un'app statica su GitHub Pages.
- Nessuna sincronizzazione tra dispositivi (l'esporta/importa copre il passaggio a mano).

## Anti-obiettivi
- Riprodurre o parafrasare versi di canzoni esistenti.
- Nomi di artisti nel prompt di stile.
- Perdere il funzionamento offline del generatore a regole.

## Scelte tecniche
- Modello `claude-opus-5-5`; effort `high` per i testi, `medium` per lo style.
- Risposte strutturate (JSON con schema) per style, canzone e varianti, così l'app le
  legge in modo affidabile.
- Senza chiave API: ogni funzione Claude mostra il prompt completo da incollare in Claude,
  con la richiesta di rispondere nello stesso formato.
- Codice diviso in moduli in `docs/js/` (catalogo, generatore, Claude, archivio, interfaccia).
- Archivio in `localStorage` del telefono: può sparire se si cancellano i dati del browser,
  quindi c'è l'esporta su file.
- Interfaccia: un campo "Artista di riferimento" condiviso; pannelli Style e Testo come ora,
  più "Crea canzone" in cima, i pulsanti di ritocco sotto il testo e una sezione Archivio.

## Approcci considerati
- **Artista → descrittori con catalogo fisso offline** (30–50 artisti mappati a mano): funziona
  senza chiave ma copre pochi artisti e invecchia. Scartato come approccio principale.
- **Artista → descrittori con Claude** (scelto): qualsiasi artista, descrizioni più ricche;
  richiede chiave o copia-incolla.
- **Varianti con 3 chiamate parallele** vs **una chiamata con 3 proposte** (scelto: costa meno
  e Claude le differenzia di proposito).

## Lasciato a chi costruisce
Testi esatti delle istruzioni a Claude, aspetto dei pulsanti, ordine dei campi.
