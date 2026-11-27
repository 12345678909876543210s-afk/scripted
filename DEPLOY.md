# Scripted — go live on scripted.pages.dev

The whole folder is already pointed at **https://scripted.pages.dev** —
canonical tags, Open Graph, `og:image`, `sitemap.xml`, `robots.txt`, `CNAME`.
Deploy it and the site is live at that address, free, with HTTPS.

No build step. No dependencies. Upload the folder as-is.

---

## Step 1 — Put the files on GitHub

1. Make a free account at **github.com**.
2. Top right **+ → New repository**.
   - Name: **`scripted`**
   - Visibility: **Public** (or Private — both work with Cloudflare Pages)
   - Don't add a README.
   - **Create repository**.
3. On the empty repo page click **uploading an existing file**.
4. Drag in **everything inside this folder** (not the folder itself):
   - `index.html`, `store.html`, `product.html`, `status.html`, `faq.html`, `404.html`
   - `assets/` (the whole folder)
   - `robots.txt`, `sitemap.xml`, `CNAME`
5. Commit: message `initial`, click **Commit changes**.

> The `assets` folder must keep its structure: `assets/css/site.css`,
> `assets/js/site.js`, `assets/js/store-data.js`, `assets/img/mascot.svg`,
> `assets/favicon.svg`.

---

## Step 2 — Connect Cloudflare Pages

1. Make a free account at **dash.cloudflare.com** (no card needed).
2. Left sidebar → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. **Connect GitHub** → authorise → pick the **`scripted`** repo → **Begin setup**.
4. Settings:
   - **Project name:** `scripted`  ← this decides the URL
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** leave **empty**
   - **Build output directory:** `/`
5. **Save and Deploy**.

In under a minute you get:

```
https://scripted.pages.dev
```

Open it. Mascot, store, currency switcher, all pages.

> **Project name = subdomain.** `scripted` gives `scripted.pages.dev`.
> If Cloudflare says that name is taken, use `scriptedhq` (→ `scriptedhq.pages.dev`)
> and re-run the swap command below with the new name.

---

## Step 3 — Check it

- `https://scripted.pages.dev/` — home
- `/store.html`, `/status.html`, `/faq.html`
- `/product.html?id=rust-frost`
- `https://scripted.pages.dev/sitemap.xml` — should list the pages
- Paste the URL in Discord/Telegram to check the social preview

---

## Step 4 (optional) — a custom name, still free

If you want `scripted.is-a.dev` on top:

1. Fork `github.com/is-a-dev/register`.
2. Add `domains/scripted.json`:
```json
{
  "owner": {
    "username": "your-github-username",
    "email": "you@example.com"
  },
  "record": {
    "CNAME": "scripted.pages.dev"
  }
}
```
3. Commit, open a PR. Bot validates, maintainer merges (hours → ~2 days).
4. Cloudflare Pages → your project → **Custom domains → Set up a domain** → `scripted.is-a.dev`.
5. Re-run the swap so canonical/OG point at the new name:

```powershell
$old = 'scripted\.pages\.dev'; $new = 'scripted.is-a.dev'
Get-ChildItem -Recurse -File -Include *.html,*.xml,*.txt | ForEach-Object {
  $c = Get-Content $_.FullName -Raw
  if ($c -match $old) { Set-Content $_.FullName ($c -replace $old, $new) -NoNewline }
}
Set-Content CNAME $new
```

---

## Swapping the domain later

Any time you change hosts or add a custom domain, run this in the project folder
(change `$new`):

```powershell
$old = 'scripted\.pages\.dev'; $new = 'your-new-domain.tld'
Get-ChildItem -Recurse -File -Include *.html,*.xml,*.txt | ForEach-Object {
  $c = Get-Content $_.FullName -Raw
  if ($c -match $old) { Set-Content $_.FullName ($c -replace $old, $new) -NoNewline }
}
Set-Content CNAME $new
```

---

## Notes

- **`CNAME` file** is only read by GitHub Pages. Cloudflare Pages ignores it — harmless.
- **No card anywhere:** GitHub free + Cloudflare Pages free + automatic HTTPS.
- **Updating the site:** edit files in the GitHub repo (or `git push`); Cloudflare redeploys automatically.
- **Checkout is stubbed** in `assets/js/site.js` at `#checkoutBtn` — wire Stripe/PayPal there before taking real orders.
- **`og:image` is an SVG.** Some scrapers won't render it; export the mascot to a 1200×630 PNG and repoint `og:image` if previews look blank.
- **Google Search Console:** after it's live, add the property and submit `https://scripted.pages.dev/sitemap.xml`.
