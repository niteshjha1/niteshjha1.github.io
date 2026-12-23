# Nitesh Kumar Jha — Developer Portfolio

A fast, static, zero-dependency portfolio website built with semantic HTML, vanilla CSS, and lightweight JavaScript — ready for free hosting on **GitHub Pages**.

## Features
- Editorial light mode & warm obsidian dark mode (persisted in `localStorage`, respects OS preference)
- Interactive work-experience filtering (`All Roles`, `POS & Mobile`, `AOSP & TV`, `Earlier Career`)
- Featured open-source projects linked directly to GitHub (`@niteshjha1`)
- Built-in print stylesheet (`Print / Save CV` exports cleanly to PDF)
- One-click email copy & responsive mobile navigation drawer
- Zero build step required — deploy directly to GitHub Pages

## Hosting Free on GitHub Pages

### Option A — Update your existing `niteshjha1/niteshkumarjha` repo (`www.niteshkumarjha.com`)
Your existing `niteshjha1/niteshkumarjha` repository already has GitHub Pages configured with your custom domain (`CNAME` → `niteshkumarjha.com`).
1. Copy `index.html`, `styles.css`, `script.js`, `.nojekyll`, and `assets/nitesh-jha.jpg` into your `niteshjha1/niteshkumarjha` repository (keep your existing `CNAME` file).
2. In GitHub → **Settings → Pages**, set **Source** to **Deploy from a branch** (`master` / `/ (root)`), or keep your GitHub Actions workflow.
3. Push to `master` — your updated portfolio goes live automatically at `https://www.niteshkumarjha.com/`.

### Option B — Host on a new free GitHub Pages URL (`https://niteshjha1.github.io/portfolio/`)
*(Note: `niteshjha1/niteshjha1.github.io` currently hosts `maitripowersolutions.com`, so using a dedicated repo like `portfolio` avoids overwriting that site.)*
1. Create a new **public** repository on GitHub (e.g., `portfolio`).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/niteshjha1/portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Within 1–2 minutes, your site will be live at `https://niteshjha1.github.io/portfolio/`.

## Customizing Content
- Edit personal info, experience dates, or projects directly in `index.html`.
- Replace `assets/nitesh-jha.jpg` with any square headshot to update your photo.
- Tweak accent colors or typography tokens at the top of `styles.css` (`:root`).
