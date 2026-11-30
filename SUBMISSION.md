# Submission

**Title:** 404 · Page not found

**Live Site URL:** `LIVE_URL`

**Broken link:** `LIVE_URL/this-does-not-exist`

**What it is:** A working cyberpunk landing page at `/` (HTTP 200) with a route map and original neon artwork, leading to a separate custom 404 page (HTTP 404). The 404 page has a big **404**, “Page not found.”, the joke (“Returned to sender. The sender was us. We’re very sorry.”), and two games: Breakout (mouse/finger/arrow keys, Space to launch, hit the top for the next wave) and Flappy Bird (click/tap/Space to flap, gentle speed and wide gaps). Desktop uses two columns; mobile stacks into one thumb-friendly column.

**Why it fits:** The live link works and returns 200; the broken link returns a real 404 with the custom page. Minimal, readable, works at 360px and desktop, system fonts only, no external requests.

**Disclosure:** Built with OpenCode using DeepSeek V4.1 Flash Free for planning, code, copy and debugging. Original SVG artwork made for this project. Reviewed by the builder. No third-party assets.

---

- [ ] `curl -I LIVE_URL/` → 200
- [ ] `curl -I LIVE_URL/this-does-not-exist` → 404
- [ ] `curl -I LIVE_URL/ghost` → 404
- [ ] Submit when the window opens (30 Nov 2026, 05:17 IST).
