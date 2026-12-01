import { test } from "node:test";
import assert from "node:assert/strict";
import { callClaude, parseResult, ClaudeError, MODEL } from "../docs/js/claude.js";

const req = { system: "S", user: "U", schema: { type: "object" }, effort: "medium" };
const msg = (stop_reason, text) => ({ stop_reason, content: [{ type: "thinking", thinking: "" }, { type: "text", text }] });

// Libreria finta con la stessa forma dell'SDK Anthropic.
function fakeSdk({ result, error } = {}) {
  class APIError extends Error { constructor(m, status) { super(m); this.status = status; } }
  class AuthenticationError extends APIError {}
  class RateLimitError extends APIError {}
  class APIConnectionError extends APIError {}
  const calls = [];
  class Anthropic {
    constructor(opts) { calls.push({ opts }); }
    beta = { messages: { stream: (params) => {
      calls.push({ params });
      return { finalMessage: async () => { if (error) throw error(Anthropic); return result; } };
    } } };
  }
  Object.assign(Anthropic, { APIError, AuthenticationError, RateLimitError, APIConnectionError });
  return { loadSdk: async () => Anthropic, calls };
}

test("parseResult legge il JSON della risposta", () => {
  assert.deepEqual(parseResult(msg("end_turn", '{"title":"T","lyrics":"L"}')), { title: "T", lyrics: "L" });
});

test("parseResult: rifiuto", () => {
  assert.throws(() => parseResult(msg("refusal", "")), (e) => e instanceof ClaudeError && /non ha scritto/.test(e.message));
});

test("parseResult: JSON incompleto", () => {
  assert.throws(() => parseResult(msg("end_turn", '{"title":')), /incompleta/);
});

test("parseResult: risposta troncata", () => {
  assert.throws(() => parseResult(msg("max_tokens", '{"a":1}')), /troppo lunga/);
});

test("callClaude invia modello, fallback, effort e schema", async () => {
  const sdk = fakeSdk({ result: msg("end_turn", '{"ok":true}') });
  const out = await callClaude(req, "sk-test", { loadSdk: sdk.loadSdk });
  assert.deepEqual(out, { ok: true });
  assert.equal(sdk.calls[0].opts.apiKey, "sk-test");
  assert.equal(sdk.calls[0].opts.dangerouslyAllowBrowser, true);
  const p = sdk.calls[1].params;
  assert.equal(p.model, MODEL);
  assert.equal(MODEL, "claude-opus-5-5");
  assert.equal(p.fallbacks, "default");
  assert.deepEqual(p.betas, ["server-side-fallback-2026-07-01"]);
  assert.equal(p.output_config.effort, "medium");
  assert.deepEqual(p.output_config.format, { type: "json_schema", schema: req.schema });
  assert.equal(p.system, "S");
  assert.deepEqual(p.messages, [{ role: "user", content: "U" }]);
});

for (const [cls, re] of [
  ["AuthenticationError", /chiave API non è valida/],
  ["RateLimitError", /Troppe richieste/],
  ["APIConnectionError", /Impossibile raggiungere Claude/],
]) {
  test(`callClaude traduce ${cls}`, async () => {
    const sdk = fakeSdk({ error: (A) => new A[cls]("x", 400) });
    await assert.rejects(callClaude(req, "k", { loadSdk: sdk.loadSdk }), re);
  });
}

test("callClaude: libreria non caricabile", async () => {
  await assert.rejects(callClaude(req, "k", { loadSdk: async () => { throw new Error("offline"); } }), /libreria di Claude/);
});
