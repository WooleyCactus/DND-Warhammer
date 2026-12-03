// Rogue Trader Manifest: a small, GM-only door to Claude.
//
// The browser never sees the Anthropic API key. It lives in this function's secrets as
// ANTHROPIC_API_KEY (Supabase dashboard > Edge Functions > Secrets).
//
// POST JSON:
//   party      party code (required)
//   pin        GM PIN for that party (required; checked with map_pin_ok)
//   prompt     the user message (required)
//   system     optional system prompt
//   model      "haiku" (default) | "sonnet" | "opus", or a full model id from ALLOWED
//   effort     optional "low" | "medium" | "high"
//   max_tokens optional, capped at MAX_TOKENS_CAP
//   schema     optional JSON schema; when given the reply is constrained to it and parsed into `json`
//
// Reply: { text, json, model, usage }  or  { error } with a 4xx/5xx status.
//
// Deploy with verify_jwt = false: the app uses a publishable key, and the GM PIN is the guard.
import Anthropic from "npm:@anthropic-ai/sdk@1.10.0";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";

const MODELS: Record<string, string> = {
  haiku: "claude-haiku-5-5",
  sonnet: "claude-sonnet-5-5",
  opus: "claude-opus-5-5",
};
const ALLOWED = new Set(Object.values(MODELS));
const MAX_TOKENS_CAP = 8000;
const MAX_PROMPT_CHARS = 40000;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
let anthropic: Anthropic | null = null;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ error: "POST only" }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ error: "Send JSON." }, 400);
  }
  const party = String(body.party || "").trim();
  const pin = String(body.pin || "");
  const prompt = String(body.prompt || "");
  if (!party || !pin) return reply({ error: "GM PIN required" }, 401);
  if (!prompt) return reply({ error: "Empty prompt" }, 400);
  if (prompt.length + String(body.system || "").length > MAX_PROMPT_CHARS) return reply({ error: "Prompt too long" }, 413);

  const { data: ok, error: pinErr } = await db.rpc("map_pin_ok", { p_party: party, p_pin: pin });
  if (pinErr) return reply({ error: "Couldn't check the GM PIN" }, 500);
  if (!ok) return reply({ error: "GM PIN required" }, 401);

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return reply({ error: "No ANTHROPIC_API_KEY secret set yet" }, 503);
  anthropic ??= new Anthropic({ apiKey: key, maxRetries: 1, timeout: 60_000 });

  const asked = String(body.model || "haiku");
  const model = MODELS[asked] || asked;
  if (!ALLOWED.has(model)) return reply({ error: `Model not allowed: ${asked}` }, 400);
  const max_tokens = Math.max(16, Math.min(MAX_TOKENS_CAP, Number(body.max_tokens) || 2000));
  const effort = ["low", "medium", "high"].includes(String(body.effort)) ? String(body.effort) : undefined;
  const schema = body.schema && typeof body.schema === "object" ? body.schema : undefined;

  const output_config: Record<string, unknown> = {};
  if (effort) output_config.effort = effort;
  if (schema) output_config.format = { type: "json_schema", schema };

  try {
    const msg = await anthropic.messages.create({
      model,
      max_tokens,
      ...(body.system ? { system: String(body.system) } : {}),
      ...(Object.keys(output_config).length ? { output_config } : {}),
      messages: [{ role: "user", content: prompt }],
    } as Anthropic.MessageCreateParamsNonStreaming);

    if (msg.stop_reason === "refusal") return reply({ error: "Claude declined this one", model }, 422);
    const text = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    let json: unknown = null;
    if (schema) {
      try {
        json = JSON.parse(text);
      } catch {
        return reply({ error: "Reply wasn't valid JSON", text, model }, 502);
      }
    }
    return reply({ text, json, model, stop_reason: msg.stop_reason, usage: msg.usage });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return reply({ error: "Rate limited, try again in a moment" }, 429);
    if (e instanceof Anthropic.AuthenticationError) return reply({ error: "The Anthropic API key was rejected" }, 503);
    if (e instanceof Anthropic.APIError && /credit balance/i.test(e.message))
      return reply({ error: "Out of Anthropic credits (top up at console.anthropic.com)" }, 402);
    if (e instanceof Anthropic.APIError) return reply({ error: `Claude API error ${e.status ?? ""}`.trim() }, 502);
    return reply({ error: "Couldn't reach Claude" }, 502);
  }
});
