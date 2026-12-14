"""Build FinPilot.

Usage:
  (cd sdk && npm install && npm run build)          # once: bundles the Anthropic SDK
  python3 build/build.py [--ai-server https://...]  # writes dist/

Outputs:
  dist/finpilot.html  one self-contained file (SDK inlined); open it in any browser
  dist/install/       the installable phone app (PWA); put this folder online
  dist/finpilot-app.zip
"""
import argparse, hashlib, json, os, re, shutil, zipfile
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument("--src", default=os.path.join(ROOT, "app", "finpilot.html"))
ap.add_argument("--sdk", default=os.path.join(ROOT, "sdk", "dist", "anthropic-sdk.js"))
ap.add_argument("--out", default=os.path.join(ROOT, "dist"))
ap.add_argument("--ai-server", default=os.environ.get("FINPILOT_AI_SERVER", ""), help="Address of the FinPilot AI server (server/worker.js)")
args = ap.parse_args()

out, inst = args.out, os.path.join(args.out, "install")
os.makedirs(inst, exist_ok=True)
body = open(args.src, encoding="utf-8").read()
sdk = open(args.sdk, encoding="utf-8").read()
if args.ai_server:
    if not re.match(r"^https://[^\s\"']+$", args.ai_server):
        raise SystemExit("--ai-server must be a full https:// address")
    body = body.replace('const AI_SERVER_URL = "";', 'const AI_SERVER_URL = %s;' % json.dumps(args.ai_server.rstrip("/")), 1)

style_at = body.index("<style>")
title_block, rest = body[:style_at], body[style_at:]
style_end = rest.index("</style>") + len("</style>")
css, markup = rest[:style_end], rest[style_end:]

def page(head_extra, sdk_tag):
    head = head_extra + title_block + css
    return "<!doctype html>\n<html lang=\"en\">\n<head>\n" + head + "\n</head>\n<body>\n" + sdk_tag + markup + "\n</body>\n</html>\n"

base_meta = '''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="FinPilot: know what you can spend today, with Pilot, your AI money agent.">
'''
# 1) Single file: SDK inlined so it works when opened straight from the phone or computer.
single = page(base_meta, "<script>" + sdk.replace("</script", "<\\/script") + "</script>\n")
open(os.path.join(out, "finpilot.html"), "w", encoding="utf-8").write(single)

# 2) Installable app: SDK as its own cached file, loaded only when Pilot is opened.
pwa_meta = base_meta + '''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="FinPilot">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
'''
html = page(pwa_meta, "")
open(os.path.join(inst, "index.html"), "w", encoding="utf-8").write(html)
shutil.copyfile(args.sdk, os.path.join(inst, "anthropic-sdk.js"))
json.dump({
  "name": "FinPilot", "short_name": "FinPilot",
  "description": "Know what you can spend today. Pilot, your AI money agent, keeps your budget for you.",
  "start_url": "./#home", "scope": "./", "display": "standalone", "orientation": "portrait",
  "background_color": "#F4F7F6", "theme_color": "#F4F7F6", "lang": "en",
  "icons": [
    {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
    {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
  ]
}, open(os.path.join(inst, "manifest.webmanifest"), "w"), indent=2)
ver = hashlib.sha1((html + sdk).encode()).hexdigest()[:10]
open(os.path.join(inst, "sw.js"), "w").write('''// FinPilot offline cache. The version changes automatically on each build.
const CACHE = "finpilot-%s";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./anthropic-sdk.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("finpilot-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return; // AI requests (POST) always go straight to the network
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    if (!/fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname)) return;
    // Fonts: cache after first use so the app keeps its look offline.
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))).catch(() => fetch(e.request)));
    return;
  }
  // App files: try the network for updates, fall back to the cache offline.
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(hit => hit || caches.match("./index.html"))));
});
''' % ver)

def icon(size, pad_ratio, name, rounded=True):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Navy-to-emerald background, drawn as horizontal bands.
    top, bot = (12, 33, 43), (11, 74, 60)
    bg = Image.new("RGBA", (S, S))
    bd = ImageDraw.Draw(bg)
    for y in range(S):
        k = y / S
        bd.line([(0, y), (S, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * k) for i in range(3)) + (255,))
    mask = Image.new("L", (S, S), 0)
    md = ImageDraw.Draw(mask)
    if rounded: md.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
    else: md.rectangle([0, 0, S, S], fill=255)
    im.paste(bg, (0, 0), mask)
    p = int(S * pad_ratio); inner = S - 2 * p
    w = max(2, int(inner * 0.11))
    pt = lambda x, y: (p + inner * x, p + inner * y)
    d.line([pt(.12, .74), pt(.4, .46), pt(.56, .62), pt(.88, .3)], fill=(52, 211, 153), width=w, joint="curve")
    d.line([pt(.64, .28), pt(.89, .28), pt(.89, .53)], fill=(52, 211, 153), width=w, joint="curve")
    for q in [pt(.12, .74), pt(.88, .3), pt(.64, .28), pt(.89, .53), pt(.89, .28)]:
        d.ellipse([q[0] - w / 2, q[1] - w / 2, q[0] + w / 2, q[1] + w / 2], fill=(52, 211, 153))
    im.resize((size, size), Image.LANCZOS).save(os.path.join(inst, name))
icon(192, .2, "icon-192.png"); icon(512, .2, "icon-512.png")
icon(512, .28, "icon-maskable-512.png", rounded=False); icon(180, .2, "apple-touch-icon.png", rounded=False)

zp = os.path.join(out, "finpilot-app.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(out, "finpilot.html"), "finpilot.html")
    for f in sorted(os.listdir(inst)):
        z.write(os.path.join(inst, f), "install/" + f)
print("built", out, "| AI server:", args.ai_server or "(none: use a personal key in Settings)")
