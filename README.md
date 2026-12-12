# Ruipu Luo (罗瑞璞) — Academic Homepage

Live at **[https://rupertluo.github.io/](https://rupertluo.github.io/)**

A clean, zero-dependency academic homepage with English / 中文 bilingual switching, Light / Dark themes, publication category filters, expandable abstracts, and one-click BibTeX copying.

## Structure

- `index.html` — Page layout, SEO / Open Graph metadata, and JSON-LD schema
- `assets/data.js` — All profile content (bio, news, publications, BibTeX, experience, open source)
- `assets/style.css` — Editorial light/dark/print stylesheet
- `assets/app.js` — Bilingual rendering, filtering, and BibTeX interactions
- `assets/avatar.jpg` — Profile photo (replace directly to update your portrait)
- `valley/` — Archived 2023 Valley project website (`/valley/`)

## How to Update

1. **Add a paper or news item**: Edit `assets/data.js` (`publications` or `news` array).
2. **Replace your photo**: Overwrite `assets/avatar.jpg`.
3. **Preview locally**:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000`.
4. **Publish**: Commit and push to `main` — GitHub Pages automatically deploys within ~1 minute.
