# Ruipu Luo (罗瑞璞) — Academic Homepage

Live at **[https://rupertluo.github.io/](https://rupertluo.github.io/)**

Built with the official **[al-folio](https://github.com/alshedivat/al-folio)** academic Jekyll theme (`v1.x`) and deployed automatically via GitHub Actions to `gh-pages`.

## How to Update

- **Profile & Bio**: Edit `_pages/about.md` and `_data/socials.yml`
- **Avatar**: Replace `assets/img/prof_pic.jpg`
- **Publications**: Edit `_bibliography/papers.bib` (and place paper teaser thumbnails in `assets/img/publication_preview/`)
- **News**: Add a dated markdown file under `_news/`
- **CV**: Edit `_data/cv.yml` (and optionally add a PDF at `assets/pdf/cv.pdf` and reference it in `_pages/cv.md`)
- **Projects / Repositories**: Edit `_projects/` and `_data/repositories.yml`
- **Archive**: The original 2023 Valley project website is preserved at `/valley/`

Push to `main` and GitHub Actions (`.github/workflows/deploy.yml`) will automatically build and deploy the updated site to `gh-pages`.
