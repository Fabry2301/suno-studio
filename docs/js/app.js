// Collega l'interfaccia ai moduli: generatore, istruzioni, Claude, archivio.
import { GENRES, MOODS, ERAS, ERA_LABELS, PRODUCTION_STYLES, KEYS } from "./catalog.js";
import { generateMusicPrompt, rulesKey } from "./music.js";
import { cleanStyleText, clampStyle } from "./sanitize.js";
import {
  buildLyricsRequest, buildStyleRequest, buildSongRequest, buildRevisionRequest, manualPrompt, parseManualAnswer,
} from "./prompts.js";
import { callClaude } from "./claude.js";
import { createArchive } from "./archive.js";

const $ = (id) => document.getElementById(id);
const BOLD = { 1: "Raffinato", 2: "Ibrido", 3: "Sperimentale" };
const KEY_STORE = "suno-studio-apikey";
const FORMAT_STORE = "suno-studio-style-format";

const store = {
  get(k) { try { return localStorage.getItem(k) || ""; } catch { return ""; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
let archive;
try { archive = createArchive(localStorage); } catch { archive = createArchive({ getItem: () => null, setItem: () => { throw new Error(); }, removeItem() {} }); }

// Stato corrente della canzone.
const state = { rules: null, style: null, lyrics: null };
let apiKey = store.get(KEY_STORE);

// ------------------------------------------------------------------ utilità
const val = (id) => $(id).value.trim();
const intOrNull = (v) => (v === "" || v == null || Number.isNaN(parseInt(v, 10)) ? null : parseInt(v, 10));
const show = (id, on = true) => $(id).classList.toggle("show", on);

async function busy(btn, label, fn) {
  const buttons = document.querySelectorAll("button[data-claude]");
  const old = btn.textContent;
  buttons.forEach((b) => { b.disabled = true; });
  btn.classList.add("busy");
  btn.textContent = label;
  try { await fn(); } finally {
    btn.textContent = old;
    btn.classList.remove("busy");
    buttons.forEach((b) => { b.disabled = false; });
    refreshTweaks();
  }
}

function openTab(name) {
  for (const b of document.querySelectorAll("nav.tabs button")) {
    const on = b.dataset.tab === name;
    b.setAttribute("aria-selected", String(on));
    $(`tab-${b.dataset.tab}`).hidden = !on;
  }
  window.scrollTo({ top: 0 });
}

function requireTheme(errorId) {
  if (val("theme") || val("source")) return true;
  $(errorId).textContent = "Scrivi di cosa parla la canzone o incolla un tuo testo (scheda \"Idea\").";
  if (errorId !== "song-error") { openTab("idea"); $("song-error").textContent = $(errorId).textContent; }
  $("theme").focus();
  return false;
}

// ------------------------------------------------------------------ rendering
function cleanStyle(result) {
  const artist = val("artist");
  const avoid = result.avoid_names || [];
  return {
    ...result,
    style: clampStyle(cleanStyleText(result.style || "", artist, avoid)),
    exclude: cleanStyleText(result.exclude || "", artist, avoid),
    structure: Array.isArray(result.structure) ? result.structure : [],
  };
}

function clearSaveMsg() {
  document.querySelectorAll("[data-save-msg]").forEach((p) => { p.textContent = ""; });
}

function renderStyle(s, meta) {
  clearSaveMsg();
  state.style = s;
  $("m-style").textContent = s.style;
  $("m-exclude").textContent = s.exclude;
  $("m-structure").textContent = (s.structure || []).join("\n");
  $("m-meta").textContent = meta || `${s.style.length} caratteri`;
  show("music-out");
  show("style-manual", false);
}

function renderLyrics(l) {
  clearSaveMsg();
  state.lyrics = { title: l.title || "", lyrics: l.lyrics || "" };
  $("l-title").textContent = state.lyrics.title;
  $("l-text").textContent = state.lyrics.lyrics;
  show("lyrics-out");
  show("lyrics-manual", false);
  refreshTweaks();
}

function showManual(panel, request) {
  $(`${panel}-manual-text`).textContent = manualPrompt(request);
  show(`${panel}-manual`);
  $(`${panel}-variants`).replaceChildren();
}

function renderVariants(panel, variants, onPick) {
  const box = $(`${panel}-variants`);
  box.replaceChildren();
  (variants || []).forEach((v, i) => {
    const card = document.createElement("div");
    card.className = "variant";
    const h = document.createElement("h4");
    h.textContent = `${i + 1} · ${v.label || v.title || "Proposta"}`;
    const pre = document.createElement("pre");
    pre.textContent = panel === "style" ? v.style : v.lyrics;
    const btn = document.createElement("button");
    btn.textContent = "Usa questa";
    btn.addEventListener("click", () => { onPick(v); box.replaceChildren(); });
    card.append(h, pre, btn);
    box.append(card);
  });
  if (!box.children.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "Claude non ha restituito proposte. Riprova.";
    box.append(p);
  }
}

function refreshTweaks() {
  const has = Boolean(state.lyrics?.lyrics);
  $("tweak-box").hidden = !has;
  document.querySelectorAll("#tweaks button, #btn-tweak-custom").forEach((b) => { if (!b.classList.contains("busy")) b.disabled = !has; });
}

// ------------------------------------------------------------------ Claude
/** Senza chiave mostra il prompt da copiare; con la chiave chiama Claude. */
async function runClaude({ btn, panel, errorId, request, onResult }) {
  $(errorId).textContent = "";
  if (!apiKey) { showManual(panel, request); return; }
  await busy(btn, "Scrivo… (fino a un minuto)", async () => {
    try { onResult(await callClaude(request, apiKey)); }
    catch (e) { $(errorId).textContent = e.message || "Qualcosa è andato storto. Riprova."; }
  });
}

// ------------------------------------------------------------------ style
function musicRequest() {
  return {
    genre: $("genre").value, mood: $("mood").value, vocals: $("vocals").value,
    era: $("era").value, boldness: parseInt($("boldness").value, 10),
    bpm: intOrNull($("bpm").value), seed: intOrNull($("seed").value), extra: $("extra").value,
    format: $("style-format").value,
    lead: $("lead").value, second: $("second").value, production: $("production").value, key: $("key").value,
  };
}

function generateRules() {
  const req = musicRequest();
  const d = generateMusicPrompt(req);
  state.rules = d;
  state.rulesKey = rulesKey(req);
  renderStyle(d, `${d.details.mood} · ${d.details.genre} · ${d.details.bpm} BPM · ${d.details.mode}\n${d.style.length} caratteri · seed ${d.seed}`);
  return d;
}

/** Ingredienti a regole aggiornati alle scelte attuali (rigenerati se sono cambiate). */
function currentRules() {
  if (!state.rules || state.rulesKey !== rulesKey(musicRequest())) return generateRules();
  return state.rules;
}

function styleClaudeRequest(variants) {
  const rules = currentRules();
  return buildStyleRequest({
    ingredients: rules.style, artist: val("artist"), notes: val("extra"),
    vocals: $("vocals").selectedOptions[0].text, structure: rules.structure, format: $("style-format").value,
  }, { variants });
}

// ------------------------------------------------------------------ testo
function lyricsFields() {
  const useStyle = $("link").checked && state.style;
  return {
    theme: val("theme"), source: val("source"), language: $("language").value, pov: val("pov"),
    images: val("images"), avoid: val("avoid"), artist: val("artist"),
    mood: $("mood").value ? $("mood").selectedOptions[0].text : (state.rules?.details.mood || ""),
    genre: $("genre").value || state.rules?.details.genreKey || "",
    genreLabel: $("genre").value ? $("genre").selectedOptions[0].text : (state.rules?.details.genre || ""),
    structure: useStyle ? state.style.structure : [],
    musicStyle: useStyle ? state.style.style : "",
  };
}

// ------------------------------------------------------------------ archivio
function renderArchive() {
  const items = archive.list();
  const list = $("archive-list");
  list.replaceChildren();
  $("archive-empty").hidden = items.length > 0;
  for (const item of items) {
    const li = document.createElement("li");
    const info = document.createElement("div");
    info.className = "info";
    const t = document.createElement("strong");
    t.textContent = item.title || item.theme || "Senza titolo";
    const s = document.createElement("span");
    const date = new Date(item.savedAt).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" });
    s.textContent = [date, item.artist].filter(Boolean).join(" · ");
    info.append(t, s);
    const btns = document.createElement("div");
    btns.className = "btns";
    const open = document.createElement("button");
    open.textContent = "Apri";
    open.addEventListener("click", () => openSong(item));
    const del = document.createElement("button");
    del.textContent = "Elimina";
    del.setAttribute("aria-label", `Elimina ${t.textContent}`);
    del.addEventListener("click", () => {
      if (!confirm(`Eliminare "${t.textContent}" dall'archivio? Non si può annullare.`)) return;
      archive.remove(item.id);
      renderArchive();
    });
    btns.append(open, del);
    li.append(info, btns);
    list.append(li);
  }
}

function openSong(item) {
  if (item.theme) $("theme").value = item.theme;
  $("artist").value = item.artist || "";
  if (item.style) renderStyle({ style: item.style, exclude: item.exclude || "", structure: item.structure || [] });
  if (item.lyrics) renderLyrics({ title: item.title, lyrics: item.lyrics });
  $("archive-msg").textContent = `Aperta "${item.title || "Senza titolo"}".`;
  openTab(item.lyrics ? "lyrics" : "music");
}

// ------------------------------------------------------------------ eventi
$("genre").add(new Option("Sorprendimi", ""));
for (const [k, g] of Object.entries(GENRES)) $("genre").add(new Option(g.label, k));
$("mood").add(new Option("Sorprendimi", ""));
for (const [k, m] of Object.entries(MOODS)) $("mood").add(new Option(m.label, k));
for (const e of ERAS.filter(Boolean)) $("era").add(new Option(ERA_LABELS[e] || e, e));
for (const [k, p] of Object.entries(PRODUCTION_STYLES)) $("production").add(new Option(p.label, k));
for (const k of KEYS) $("key").add(new Option(k, k));
// Strumenti raggruppati per genere.
for (const id of ["lead", "second"]) {
  for (const g of Object.values(GENRES)) {
    const group = document.createElement("optgroup");
    group.label = g.label;
    for (const i of g.instruments) group.append(new Option(i, i));
    $(id).append(group);
  }
}
["btn-song", "btn-style-claude", "btn-style-variants", "btn-lyrics", "btn-lyrics-variants", "btn-tweak-custom"]
  .forEach((id) => $(id).setAttribute("data-claude", ""));
document.querySelectorAll("#tweaks button").forEach((b) => b.setAttribute("data-claude", ""));

function refreshApiUi() {
  const ready = Boolean(apiKey);
  $("api-status").textContent = ready ? "Claude collegato" : "Modalità copia e incolla";
  $("api-status").classList.toggle("ok", ready);
}
$("apikey").value = apiKey;
refreshApiUi();
refreshTweaks();
renderArchive();

$("btn-save-key").addEventListener("click", () => {
  apiKey = val("apikey");
  if (apiKey && $("remember").checked) store.set(KEY_STORE, apiKey); else store.del(KEY_STORE);
  refreshApiUi();
  if (apiKey) $("settings").hidden = true;
});
$("btn-clear-key").addEventListener("click", () => { apiKey = ""; $("apikey").value = ""; store.del(KEY_STORE); refreshApiUi(); });
if (["rich", "compact"].includes(store.get(FORMAT_STORE))) $("style-format").value = store.get(FORMAT_STORE);
$("style-format").addEventListener("change", (e) => store.set(FORMAT_STORE, e.target.value));
$("boldness").addEventListener("input", (e) => { $("boldness-label").textContent = BOLD[e.target.value]; });

$("btn-music").addEventListener("click", () => { $("style-error").textContent = ""; generateRules(); });

$("btn-style-claude").addEventListener("click", (e) => runClaude({
  btn: e.currentTarget, panel: "style", errorId: "style-error", request: styleClaudeRequest(false),
  onResult: (r) => renderStyle(cleanStyle(r)),
}));

$("btn-style-variants").addEventListener("click", (e) => runClaude({
  btn: e.currentTarget, panel: "style", errorId: "style-error", request: styleClaudeRequest(true),
  onResult: (r) => renderVariants("style", (r.variants || []).map(cleanStyle), (v) => renderStyle(v)),
}));

$("btn-lyrics").addEventListener("click", (e) => {
  if (!requireTheme("lyrics-error")) return;
  runClaude({ btn: e.currentTarget, panel: "lyrics", errorId: "lyrics-error",
    request: buildLyricsRequest(lyricsFields()), onResult: renderLyrics });
});

$("btn-lyrics-variants").addEventListener("click", (e) => {
  if (!requireTheme("lyrics-error")) return;
  runClaude({ btn: e.currentTarget, panel: "lyrics", errorId: "lyrics-error",
    request: buildLyricsRequest(lyricsFields(), { variants: true }),
    onResult: (r) => renderVariants("lyrics", r.variants, renderLyrics) });
});

$("btn-song").addEventListener("click", (e) => {
  if (!requireTheme("song-error")) return;
  const rules = currentRules();
  const f = lyricsFields();
  const request = buildSongRequest({ ...f, ingredients: rules.style, vocals: $("vocals").selectedOptions[0].text, format: $("style-format").value });
  $("song-error").textContent = "";
  if (!apiKey) { openTab("lyrics"); showManual("lyrics", request); $("lyrics-manual").scrollIntoView({ behavior: "smooth" }); return; }
  runClaude({ btn: e.currentTarget, panel: "lyrics", errorId: "song-error", request,
    onResult: (r) => { renderStyle(cleanStyle(r)); renderLyrics(r); openTab("lyrics"); } });
});

// Senza chiave: la risposta di Claude incollata a mano diventa style e/o testo correnti.
function applyPasted(panel) {
  const errorId = `${panel}-error`;
  $(errorId).textContent = "";
  const r = parseManualAnswer($(`${panel}-paste`).value);
  if (!r.style && !r.lyrics) { $(errorId).textContent = "Incolla prima la risposta di Claude."; return; }
  if (r.style) renderStyle(cleanStyle({ style: r.style, exclude: r.exclude || "", structure: r.structure || [] }));
  if (r.lyrics) renderLyrics({ title: r.title, lyrics: r.lyrics });
  $(`${panel}-paste`).value = "";
}
$("btn-style-paste").addEventListener("click", () => applyPasted("style"));
$("btn-lyrics-paste").addEventListener("click", () => applyPasted("lyrics"));

function tweak(btn, action) {
  if (!state.lyrics?.lyrics) return;
  if (action === "custom" && !val("tweak-note")) { $("lyrics-error").textContent = "Scrivi la modifica che vuoi."; $("tweak-note").focus(); return; }
  runClaude({ btn, panel: "lyrics", errorId: "lyrics-error",
    request: buildRevisionRequest({ ...state.lyrics, action, note: val("tweak-note"), artist: val("artist") }),
    onResult: renderLyrics });
}
document.querySelectorAll("#tweaks button").forEach((b) => b.addEventListener("click", () => tweak(b, b.dataset.action)));
$("btn-tweak-custom").addEventListener("click", (e) => tweak(e.currentTarget, "custom"));

function saveSong() {
  $("archive-error").textContent = "";
  if (!state.style && !state.lyrics) { $("archive-error").textContent = "Non c'è ancora niente da salvare: genera uno style o un testo."; return ""; }
  try {
    const saved = archive.save({
      title: state.lyrics?.title || "", lyrics: state.lyrics?.lyrics || "",
      style: state.style?.style || "", exclude: state.style?.exclude || "", structure: state.style?.structure || [],
      artist: val("artist"), theme: val("theme") || val("source").slice(0, 80),
    });
    const msg = `Salvata "${saved.title || "Senza titolo"}".`;
    $("archive-msg").textContent = msg;
    renderArchive();
    return msg;
  } catch (e) { $("archive-error").textContent = e.message; return e.message; }
}
$("btn-save-song").addEventListener("click", saveSong);
document.querySelectorAll("button[data-save]").forEach((b) => b.addEventListener("click", () => {
  b.closest(".out").querySelector("[data-save-msg]").textContent = saveSong();
}));

document.querySelectorAll("nav.tabs button").forEach((b) => b.addEventListener("click", () => openTab(b.dataset.tab)));
$("btn-settings").addEventListener("click", () => {
  const box = $("settings");
  box.hidden = !box.hidden;
  box.open = !box.hidden;
  if (!box.hidden) window.scrollTo({ top: 0 });
});

$("btn-export").addEventListener("click", () => {
  const blob = new Blob([archive.exportJson()], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `suno-studio-archivio-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("btn-import").addEventListener("click", () => $("import-file").click());
$("import-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  $("archive-error").textContent = "";
  try {
    const n = archive.importJson(await file.text());
    $("archive-msg").textContent = n ? `Importate ${n} canzoni.` : "Nessuna canzone nuova nel file.";
    renderArchive();
  } catch (err) { $("archive-error").textContent = err.message; }
});

document.addEventListener("click", async (e) => {
  const id = e.target.dataset?.copy;
  if (!id) return;
  const text = $(id).textContent;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove();
  }
  const old = e.target.textContent; e.target.textContent = "Copiato";
  setTimeout(() => (e.target.textContent = old), 1200);
});

// ------------------------------------------------------------------ app installabile
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; $("btn-install").classList.add("show"); });
$("btn-install").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("btn-install").classList.remove("show");
});

// Hook per i test nel browser.
window.__suno = { state, renderVariants, cleanStyle, archive };
