// FinPilot AI server (Cloudflare Worker).
// The app sends Pilot's requests here; this worker adds the secret Anthropic API key and
// forwards them to Anthropic, so customers never see or need a key.
//
// Secrets / settings (set in the Cloudflare dashboard or with wrangler):
//   ANTHROPIC_API_KEY  (secret)  your Anthropic API key
//   ALLOWED_ORIGINS    comma-separated web addresses allowed to use this server,
//                      e.g. "https://gersinocabezas-bit.github.io"
const UPSTREAM = "https://api.anthropic.com/v1/messages";
const MODELS = ["claude-opus-5-5"];          // only the model the app uses
const MAX_TOKENS = 16000;                     // per reply
const MAX_BODY_BYTES = 600_000;               // keeps one conversation from running up costs
const ALLOWED_BETAS = ["server-side-fallback-2026-07-01"];
const ALLOWED_SERVER_TOOLS = ["web_search_20260318"];

function cors(origin, env, askedHeaders) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  const ok = origin && allowed.includes(origin);
  return {
    ok,
    headers: ok ? {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": askedHeaders || "content-type, anthropic-version, anthropic-beta, x-api-key, anthropic-dangerous-direct-browser-access",
      "access-control-max-age": "86400",
      vary: "origin"
    } : { vary: "origin" }
  };
}
const json = (status, msg, headers) => new Response(JSON.stringify({ type: "error", error: { type: "invalid_request_error", message: msg } }), { status, headers: { "content-type": "application/json", ...headers } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const c = cors(request.headers.get("origin"), env, request.headers.get("access-control-request-headers"));
    if (request.method === "OPTIONS") return new Response(null, { status: c.ok ? 204 : 403, headers: c.headers });
    if (!c.ok) return json(403, "This app address is not allowed to use the FinPilot AI server.", c.headers);
    if (request.method !== "POST" || url.pathname !== "/v1/messages") return json(404, "Not found", c.headers);
    if (!env.ANTHROPIC_API_KEY) return json(500, "The server has no ANTHROPIC_API_KEY set.", c.headers);

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json(413, "This conversation is too long. Start a new chat.", c.headers);
    let body;
    try { body = JSON.parse(raw); } catch { return json(400, "Bad request body.", c.headers); }
    if (!MODELS.includes(body.model)) return json(400, "Model not allowed.", c.headers);
    body.max_tokens = Math.min(Number(body.max_tokens) || 1024, MAX_TOKENS);
    for (const t of body.tools || []) if (t.type && !ALLOWED_SERVER_TOOLS.includes(t.type) && t.type !== "custom") return json(400, "Tool not allowed: " + t.type, c.headers);
    delete body.speed; // no premium-priced fast mode

    const betas = (request.headers.get("anthropic-beta") || "").split(",").map(s => s.trim()).filter(b => ALLOWED_BETAS.includes(b));
    const headers = {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": request.headers.get("anthropic-version") || "2023-06-01"
    };
    if (betas.length) headers["anthropic-beta"] = betas.join(",");
    const upstream = await fetch(UPSTREAM, { method: "POST", headers, body: JSON.stringify(body) });
    const out = new Headers(c.headers);
    out.set("content-type", upstream.headers.get("content-type") || "application/json");
    const rid = upstream.headers.get("request-id"); if (rid) out.set("request-id", rid);
    return new Response(upstream.body, { status: upstream.status, headers: out });
  }
};
