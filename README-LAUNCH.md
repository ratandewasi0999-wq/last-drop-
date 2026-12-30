# LOOT DROP — Launch Guide (free hosting + Google)

Site folder: `loot-drop-site/` — plain HTML/CSS/JS, no build step, no paid services.
Pages: `/`, `/free-fire-codes-today/`, `/bgmi-redeem-codes-today/`,
`/cod-mobile-redeem-codes-today/`, `/epic-free-game-today/`, `/gta-online-free-rewards/`
plus `robots.txt` and `sitemap.xml`. Canonical/OG/sitemap URLs use the placeholder
`https://ratandewasi0999-wq.github.io/last-drop-/` — if the final free address differs, find-and-replace
`ratandewasi0999-wq.github.io/last-drop-` in all files before deploying.

## 1. Deploy free on Cloudflare Pages (recommended)

Option A — drag & drop (fastest, no Git):
1. Go to dash.cloudflare.com → sign up free (email only, no card for Pages free plan).
2. Left menu: **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Project name: `lootdrop` (this becomes your free address `ratandewasi0999-wq.github.io/last-drop-`;
   if taken, try `loot-drop`, `blackboltloot`, etc. — then update the placeholder URLs).
4. Drag the **contents** of `loot-drop-site/` (or the zip) into the upload box → **Deploy**.
5. Open `https://ratandewasi0999-wq.github.io/last-drop-` and check every page + copy buttons on your phone.

Option B — Git (better for daily updates):
1. Push `loot-drop-site/` to a GitHub repo.
2. Cloudflare Pages → **Connect to Git** → pick the repo.
3. Build command: *(leave empty)*. Build output directory: `/` (or the folder containing `index.html`).
4. Every push to the main branch auto-deploys in ~1 minute.

GitHub Pages alternative: repo → Settings → Pages → deploy from branch → root.
Address becomes `username.github.io/repo-name/` (update placeholder URLs to match).

Cost: ₹0. Cloudflare Pages free plan covers this site easily (unlimited bandwidth,
500 builds/month). No server fee until traffic is huge — and by then ads/sponsors pay first.

## 2. Get on Google (Search Console)

1. Go to search.google.com/search-console → sign in with the BLACKBOLT Google account.
2. **Add property** → **URL prefix** → enter `https://ratandewasi0999-wq.github.io/last-drop-/`.
3. Verify ownership: choose **HTML tag** method, copy the meta tag Google gives you,
   paste it into the `<head>` of `index.html`, redeploy, then click **Verify**.
   (Or use the DNS method later when a custom domain is added.)
4. Left menu → **Sitemaps** → enter `sitemap.xml` → **Submit**.
5. **URL Inspection** → paste each page URL → **Request indexing** (do all 6 pages).
6. Expect first indexing in a few days to ~4 weeks. Ranking for "free fire codes today"
   takes time and daily fresh content — that is normal. First traffic comes from
   BLACKBOLT reels/X posts and WhatsApp shares; Google traffic builds after.

## 3. Daily updates (2 minutes)

1. Open `data.js`. Change `updated:` to today's date.
2. Delete expired drops; add today's real drops/codes at the top of each section.
   - `expiry`: ISO time in UTC (IST minus 5:30). Example: 8:00 AM IST tomorrow = `02:30:00Z`.
   - `claimUrl`: official store/redemption page only.
   - Codes: only real reported codes, keep `reported:true` so the label shows.
     **Never invent a code.** If a game has no verified code, leave it out —
     the page shows the honest empty state automatically (see BGMI page).
3. Also update the date in each page `<title>` (e.g. "30 Dec 2026" → today).
4. Redeploy: drag-drop the folder again (Option A) or `git push` (Option B).
5. Post the day's best drop on BLACKBOLT Instagram/X with the site link.

## 4. Later (when traffic comes)

- Custom domain (~₹800–1,500/year, e.g. `lootdrop.gg`): Cloudflare Pages → Custom domains.
  Then find-and-replace `ratandewasi0999-wq.github.io/last-drop-` with the real domain everywhere and
  re-submit the sitemap.
- Ads: apply for Google AdSense once pages are indexed with steady traffic.
- Alert plan (₹99/month WhatsApp/Telegram drop alerts) once daily visitors are loyal.
