# Spronglehump's Laboratory (`spronglehump.com`)

A lightweight, zero-build static website for **Spronglehump's Laboratory** — showcasing open-source AI/inference tools, playable browser apps, Valheim mods, and the YouTube channel.

No frameworks, no build tools, no trackers — just plain HTML, CSS, and vanilla JS ready for GitHub Pages.

## Project Structure

- `index.html` — Page layout and metadata
- `styles.css` — Color scheme derived directly from the channel artwork
- `projects.js` — Easy-to-edit catalog of sections and projects (plus optional Giscus forum config)
- `assets/` — Web-optimized banner, logo, headshot, favicons, and Open Graph image

## Adding or Editing Projects

Open `projects.js` and add an entry to the `SECTIONS` array. Filter counts update automatically.

## Hosting on GitHub Pages with `spronglehump.com`

1. GitHub Pages is deployed from the `main` branch (`/`). Preview at `https://tmac1973.github.io/spronglehump_website/`.
2. When you're ready to point your domain, configure these DNS records at your registrar for `spronglehump.com`:

   **Apex domain (`@` / `spronglehump.com`) — `A` records:**
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

   *(Optional IPv6 `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.)*

   **`www` subdomain — `CNAME` record:**
   ```
   www  ->  tmac1973.github.io
   ```

   *(Your existing `haruspex.spronglehump.com` CNAME record and `haruspex` repo `CNAME` file continue to work independently.)*

3. In GitHub: **Settings → Pages → Custom domain**, enter `spronglehump.com` and click **Save** (GitHub automatically commits the `CNAME` file). Once DNS checks pass, check **Enforce HTTPS**.

## Adding a Zero-Backend Forum (GitHub Discussions + Giscus)

GitHub Pages only serves static files, so you can't run a PHP/database forum on it directly — **but** you can get a full forum experience for free with zero server maintenance:

1. In your GitHub repo settings, enable **Discussions** (gives you a full categorized forum at `github.com/tmac1973/<repo>/discussions`).
2. *(Optional)* To embed live threads right inside the **Community** section of this page, visit [giscus.app](https://giscus.app/), install the Giscus GitHub app on this repo, and paste `repoId` and `categoryId` into `GISCUS_CONFIG` in `projects.js` with `enabled: true`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
