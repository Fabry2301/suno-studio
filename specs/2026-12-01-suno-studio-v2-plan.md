# Suno Studio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aggiungere artista di riferimento, style rifinito da Claude, "Crea canzone", ritocchi, tre varianti e archivio all'app Suno Studio.

**Architecture:** L'app statica in `docs/` viene divisa in moduli ES in `docs/js/`. La logica pura (generatore, prompt, filtro nomi, archivio) è testata con `node --test`; `claude.js` è l'unico punto che chiama l'API, `app.js` collega l'interfaccia.

**Tech Stack:** HTML/CSS/JS senza build, `@anthropic-ai/sdk@1.8.0` da jsDelivr, `node:test` (Node 24) per i test, GitHub Pages.

**Spec:** `specs/2026-12-01-suno-studio-v2-design.md`

## Global Constraints

- Modello `claude-opus-5-5`; effort `high` per testi/canzone/ritocchi, `medium` per style e varianti di style.
- Ogni chiamata usa `betas: ["server-side-fallback-2026-07-01"]`, `fallbacks: "default"`, streaming con `finalMessage()`.
- Style di Suno: massimo 1000 caratteri, in inglese, nessun nome di artista/band/canzone.
- Testi: mai versi esistenti né parafrasi; mai il nome dell'artista di riferimento.
- Senza chiave API ogni funzione Claude mostra un prompt da copiare che chiede risposta in testo leggibile (non JSON).
- Generatore a regole invariato nel risultato a parità di seed (il seed 42 cantautorato/malinconico/maschile/audacia 3 deve dare lo stesso style di oggi).
- Archivio in `localStorage` chiave `suno-studio-archive`, ogni accesso in try/catch.
- `docs/sw.js`: aggiornare `APP_FILES` con i nuovi file e `VERSION` a `suno-studio-v2`.

## Review Focus

1. Nome dell'artista scritto con maiuscole/accenti diversi o seguito da apostrofo ("Renato Zero's") → deve sparire comunque dallo style.
2. Risposta JSON di Claude con meno o più di 3 varianti → l'app mostra quelle che ci sono, senza errori.
3. Style restituito da Claude oltre 1000 caratteri → tagliato all'ultima frase completa entro il limite.
4. Archivio corrotto o file d'importazione non valido → archivio vuoto / messaggio d'errore, nessun crash.
5. Ritocco richiesto senza un testo corrente → pulsanti disabilitati.

---

### Task 1: Moduli del generatore a regole

**Files:**
- Create: `docs/js/catalog.js` (costanti spostate da `index.html`: GENRES, MOODS, MELODY, HARMONY, RHYTHM, VOCALS, VOCAL_DETAILS, PRODUCTION, ARRANGEMENT, ERAS, CLICHES_BY_GENRE, CLICHES_COMMON, STYLE_MAX_CHARS)
- Create: `docs/js/music.js`
- Create: `tests/music.test.mjs`

**Interfaces:**
- Produces: `makeRng(seed:number)`, `generateMusicPrompt(req) -> {style, exclude, structure:string[], details:{genre,era,bpm,mode,mood,vocals}, seed}` (identica a oggi).

- [ ] Test: `seed 42 cantautorato/malinconico/maschile/audacia 3` = valore fissato dall'attuale `index.html` (catturarlo prima di spostare); stessa chiamata due volte → stesso style; per ogni genere×voce×audacia con `extra` di 300 caratteri `style.length <= 1000`; voce `strumentale` → style contiene `instrumental, no vocals` e struttura senza `[Verse]`.
- [ ] Run `node --test tests/` → FAIL (moduli assenti). Spostare il codice. Run → PASS. Commit.

### Task 2: Filtro nomi e limite caratteri

**Files:** Create `docs/js/sanitize.js`, `tests/sanitize.test.mjs`

**Interfaces:**
- Produces: `stripNames(text:string, names:string[]) -> string`; `clampStyle(text:string, max=1000) -> string`.

- [ ] Test `stripNames`: `("warm vocals like Renato Zero, theatrical", ["Renato Zero"])` → nessuna occorrenza di "renato zero" (case-insensitive), nessuna virgola doppia o spazio doppio; gestisce `"RENATO ZERO's"`, accenti (`"Mina"` vs `"MINA"`), nomi con caratteri regex (`"AC/DC"`, `"P!nk"`); `names` vuoto o con stringhe vuote → testo invariato.
- [ ] Test `clampStyle`: testo ≤ max invariato; testo di 1200 caratteri con frasi separate da ". " → ≤ 1000 e termina con "."; testo senza punti → tagliato a ≤ 1000.
- [ ] Red → implementare (escape regex, normalizzazione NFD per confronto accenti, pulizia `, ,`/`  `/`. ,`) → green. Commit.

### Task 3: Istruzioni e schemi per Claude

**Files:** Create `docs/js/prompts.js`, `tests/prompts.test.mjs`

**Interfaces:**
- Produces:
  - `LYRICS_SYSTEM`, `STYLE_SYSTEM` (stringhe; `LYRICS_SYSTEM` = attuale `SYSTEM_PROMPT` senza la sezione "Formato" testuale, che passa nei builder).
  - `buildLyricsRequest({theme, language, mood, pov, images, avoid, structure, musicStyle, artist}, {variants:boolean})`
  - `buildStyleRequest({ingredients:string, artist, notes, vocals, structure}, {variants:boolean})`
  - `buildSongRequest({theme, language, pov, images, avoid, artist, ingredients, vocals})`
  - `buildRevisionRequest({lyrics, title, action, note, artist, language})` con `action ∈ "chorus"|"raw"|"poetic"|"shorter"|"ending"|"custom"`
  - Ognuno restituisce `{system, user, schema, effort}`; `schema` è JSON Schema con `additionalProperties:false` e `required` completi:
    - lyrics: `{title, lyrics}`; lyrics varianti: `{variants:[{title, lyrics}]}`
    - style: `{style, exclude, structure:string[], avoid_names:string[]}`; style varianti: `{variants:[{label, style, exclude, structure, avoid_names}]}`
    - song: `{title, style, exclude, structure, lyrics, avoid_names}`
    - revision: `{title, lyrics}`
  - `manualPrompt(request) -> string`: system + user + istruzioni di formato leggibile derivate dai campi dello schema (titolo, Style of Music, Exclude Styles, Lyrics, varianti numerate).
- Contenuto obbligatorio delle istruzioni: con `artist` → per i testi "ispirati al modo di scrivere di <artist>: temi, registro, figure retoriche, modo di rivolgersi a chi ascolta, costruzione del ritornello; non usare né parafrasare versi esistenti; non nominare l'artista"; per lo style "descrivi il suono di <artist> con genere/epoca, timbro e uso della voce, strumenti, armonia, produzione, arrangiamento; non scrivere nomi di artisti, band, membri, canzoni o album; elenca in avoid_names tutti questi nomi". Style: inglese, ≤ 1000 caratteri, le prime parole più importanti, scarta ingredienti incoerenti. Varianti: "tre proposte chiaramente diverse tra loro". Ritocchi: ogni `action` ha una frase propria; mantenere i meta-tag.

- [ ] Test: con `artist:"Renato Zero"` il `user` di lyrics contiene "Renato Zero" e "non usare né parafrasare"; senza artist non contiene "ispirati"; style schema richiede `avoid_names`; `variants:true` → schema con chiave `variants`; `buildRevisionRequest` lancia errore se `lyrics` vuoto; ogni `action` produce un `user` diverso; `manualPrompt` non contiene la parola "JSON" e contiene "Style of Music" per lo style.
- [ ] Red → implementare → green. Commit.

### Task 4: Chiamata a Claude

**Files:** Create `docs/js/claude.js`, `tests/claude.test.mjs`

**Interfaces:**
- Consumes: oggetti `{system, user, schema, effort}` del Task 3.
- Produces: `callClaude(request, apiKey, {loadSdk}?) -> Promise<object>` (JSON già parsato); `ClaudeError` con messaggio in italiano; `parseResult(message) -> object`.
- Richiesta: `client.beta.messages.stream({model, max_tokens:32000, betas, fallbacks:"default", output_config:{effort, format:{type:"json_schema", schema}}, system, messages:[{role:"user", content:user}]}).finalMessage()`.

- [ ] Test `parseResult` con messaggi finti: `stop_reason:"refusal"` → `ClaudeError` "Claude non ha scritto…"; testo JSON valido → oggetto; JSON non valido → `ClaudeError` "risposta incompleta"; `max_tokens` → `ClaudeError` "risposta troppo lunga".
- [ ] Test `callClaude` con `loadSdk` finto che registra i parametri: verifica `model`, `fallbacks`, `output_config.format.schema`, `effort`; errori dell'SDK finto (`AuthenticationError`, `RateLimitError`, `APIConnectionError`) → messaggi italiani di oggi.
- [ ] Red → implementare → green. Commit.

### Task 5: Archivio

**Files:** Create `docs/js/archive.js`, `tests/archive.test.mjs`

**Interfaces:**
- Produces: `createArchive(storage = localStorage) -> {list(), save(item), remove(id), exportJson(), importJson(text)}`; item `{id, savedAt, title, style, exclude, structure, lyrics, artist, theme}`; `list()` dal più recente; `importJson` unisce per `id` e restituisce il numero importato.

- [ ] Test con storage finto in memoria: save→list contiene l'item con `id` e `savedAt`; remove lo toglie; export→import su archivio vuoto ripristina; import di testo non JSON → errore "File non valido"; storage con valore corrotto → `list()` = `[]`; storage che lancia su `setItem` → `save` lancia errore "Impossibile salvare".
- [ ] Red → implementare → green. Commit.

### Task 6: Interfaccia

**Files:** Modify `docs/index.html` (solo markup e CSS), Create `docs/js/app.js`, Modify `docs/sw.js`

**Interfaces:**
- Consumes: tutti i moduli sopra.

Layout (dall'alto): intestazione e impostazioni come ora → campo **Artista di riferimento** (opzionale, "es. Renato Zero") e pulsante **Crea canzone** → pannello **Style** (campi attuali; pulsanti "Genera" (regole, offline), "Rifinisci con Claude", "3 varianti") → pannello **Testo** (campi attuali; "Scrivi il testo", "3 varianti"; sotto il risultato i ritocchi: Ritornello · Più crudo · Più poetico · Accorcia · Cambia finale · campo libero + "Applica") → risultati con **Salva nell'archivio** → sezione **Archivio** (lista con titolo/data, Apri, Elimina; Esporta, Importa).

Comportamenti:
- Ogni azione Claude senza chiave → mostra `manualPrompt` nel riquadro risultati con "Copia".
- Style da Claude: `stripNames(style, [artist, ...avoid_names])`, poi `clampStyle`; stesso filtro su `exclude`.
- "Rifinisci con Claude" usa come `ingredients` lo style a regole corrente (lo genera se assente).
- Varianti: schede affiancate (una colonna sul telefono) con "Usa questa"; la scelta diventa il risultato corrente.
- Ritocchi disabilitati finché non c'è un testo corrente.
- Pulsante occupato mostra "Scrivo… (fino a un minuto)".

- [ ] Run `node --test tests/` → PASS tutti.
- [ ] Servire `docs/` in locale; con Edge headless a 390 px (script `cdp_check.mjs`): nessun errore in console, nessuno scroll orizzontale, "Genera" funziona offline, ogni pulsante Claude senza chiave mostra un prompt da copiare, salva→archivio→apri→elimina funzionano, varianti finte (risposta simulata) mostrano 3 schede.
- [ ] Chiave finta: una chiamata reale termina con "La chiave API non è valida".
- [ ] Aggiornare `sw.js`, README. Commit e push su `main`; verificare l'URL GitHub Pages.
