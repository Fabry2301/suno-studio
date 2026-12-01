// Unico punto dell'app che parla con Claude.

export const MODEL = "claude-opus-5-5";
const SDK_URL = "https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.8.0/+esm";

export class ClaudeError extends Error {}

let sdkPromise = null;
function loadDefaultSdk() {
  sdkPromise ??= import(SDK_URL).then((m) => m.default || m.Anthropic).catch((e) => { sdkPromise = null; throw e; });
  return sdkPromise;
}

/** Estrae il JSON dalla risposta, controllando prima il motivo di arresto. */
export function parseResult(message) {
  if (message.stop_reason === "refusal") throw new ClaudeError("Claude non ha scritto questa risposta. Prova a riformulare la richiesta.");
  if (message.stop_reason === "max_tokens") throw new ClaudeError("La risposta era troppo lunga ed è stata interrotta. Riprova.");
  const text = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  try {
    return JSON.parse(text);
  } catch {
    throw new ClaudeError("Claude ha dato una risposta incompleta. Riprova.");
  }
}

/** Esegue una richiesta { system, user, schema, effort } e restituisce l'oggetto JSON. */
export async function callClaude(request, apiKey, { loadSdk = loadDefaultSdk } = {}) {
  let Anthropic;
  try { Anthropic = await loadSdk(); }
  catch { throw new ClaudeError("Non riesco a caricare la libreria di Claude. Controlla la connessione e riprova."); }

  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  let message;
  try {
    // Streaming per evitare timeout; "default" fa ripartire la richiesta su un
    // altro modello se questo la rifiuta per policy.
    message = await client.beta.messages.stream({
      model: MODEL,
      max_tokens: 32000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: request.effort, format: { type: "json_schema", schema: request.schema } },
      system: request.system,
      messages: [{ role: "user", content: request.user }],
    }).finalMessage();
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new ClaudeError("La chiave API non è valida. Controllala nelle impostazioni.");
    if (e instanceof Anthropic.RateLimitError) throw new ClaudeError("Troppe richieste in poco tempo. Riprova tra un minuto.");
    if (e instanceof Anthropic.APIConnectionError) throw new ClaudeError("Impossibile raggiungere Claude. Controlla la connessione.");
    if (e instanceof Anthropic.APIError) throw new ClaudeError(`Claude ha risposto con un errore (${e.status ?? "?"}): ${e.message}`);
    throw e;
  }
  return parseResult(message);
}
