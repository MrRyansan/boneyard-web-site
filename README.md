# The Boneyard — companion site

Static HTML/CSS/JS site for **The Boneyard**, a Mystic BBS run by Knight Shadow.

No build step. Open `index.html` locally.

## Maintenance mode

The companion site can be put behind a single landing page (every other `.html` URL redirects to home).

1. `js/maintenance.js` — set `SITE_MAINTENANCE = true` (default while the site is paused).
2. `index.html` — maintenance message only (no nav).
3. `robots.txt` — disallows crawling while down.

To bring the full site back: set `SITE_MAINTENANCE = false` in `js/maintenance.js`, restore the previous welcome page with `git checkout HEAD~1 -- index.html` (or the commit before maintenance), remove or relax `robots.txt`, and push.