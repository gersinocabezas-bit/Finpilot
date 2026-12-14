# FinPilot AI server

Pilot (the AI agent in the app) needs an Anthropic API key. You must never put that key inside the app, because anyone could copy it. This small server keeps the key secret: the app talks to the server, and the server adds the key and passes the request on to Anthropic.

It runs on Cloudflare Workers. The free plan allows 100,000 requests a day.

## Set it up (about 10 minutes, no coding)

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Go to **Workers & Pages → Create → Create Worker**. Name it `finpilot-ai` and click **Deploy**.
3. Click **Edit code**, delete what's there, paste everything from `worker.js`, and click **Deploy**.
4. Go to the worker's **Settings → Variables and Secrets**:
   - Add a **Secret** called `ANTHROPIC_API_KEY` with your Anthropic API key.
   - Add a **Text** variable called `ALLOWED_ORIGINS` with `https://gersinocabezas-bit.github.io` (the address the app is served from; add more separated by commas).
5. Copy the worker's address, like `https://finpilot-ai.yourname.workers.dev`.
6. In the app, open **Settings → Pilot → FinPilot server**, paste the address, then **Save** and **Test connection**.
   To make it the default for every customer, build the app with `python3 build/build.py --ai-server https://finpilot-ai.yourname.workers.dev`.

With the command line instead: `npx wrangler deploy` in this folder, then `npx wrangler secret put ANTHROPIC_API_KEY`.

## What it protects against

- Only your app's web address can use it (`ALLOWED_ORIGINS`).
- Only the model the app uses, a capped reply length and a capped conversation size.
- Only web search as a built-in tool, and no premium-priced options.

## Before real customers

- Set a monthly spend limit in the Anthropic Console (Settings → Limits).
- Add a Cloudflare rate-limiting rule (for example 30 requests per minute per IP) under **Security → WAF → Rate limiting rules**.
- When FinPilot gets accounts, check the user's sign-in here so only signed-in customers can use Pilot.
