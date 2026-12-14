# FinPilot

FinPilot is a budgeting app for students and young adults. It shows what you can safely spend today, keeps weekly budgets and a savings goal, and includes **Pilot**, an AI money agent that takes instructions ("set up my budget", "I spent 12 at Lidl", "where can I buy groceries cheaper?") and makes the changes in the app.

- `app/finpilot.html`: the app source (one file: HTML, CSS and JavaScript; data stays in the browser).
- `sdk/`: bundles the official Anthropic TypeScript SDK into one browser file for Pilot.
- `build/build.py`: builds `dist/finpilot.html` (single file) and `dist/install/` (installable phone app).
- `server/`: the FinPilot AI server (Cloudflare Worker) that keeps the Anthropic API key secret. See `server/README.md`.

## Build

```bash
(cd sdk && npm install && npm run build)
pip install pillow
python3 build/build.py                       # or: --ai-server https://finpilot-ai.<you>.workers.dev
```

## How Pilot works

Pilot runs on Claude (`claude-opus-5-5`) through the Anthropic SDK, with tool use. The app's own engine calculates every number (safe to spend today, budgets, goal pace); Pilot reads those through tools and changes the plan only through tools (add or fix expenses, set weekly limits, update the monthly plan, run the savings goal, set a shop cap, remember facts). It also has web search for current local prices. Every change shows in the chat with an Undo button, and deleting entries needs the user's confirmation.

Pilot connects in one of two ways, chosen in Settings: through the FinPilot server (for customers) or with a personal API key saved on the device (for testing).
