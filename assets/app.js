/* ==========================================================================
   Ruipu Luo — Interactive Rendering & Controls (Zero Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const NEWS_COLLAPSED_COUNT = 6;

  const state = {
    lang: localStorage.getItem("lang") || "en",
    theme: document.documentElement.getAttribute("data-theme") || "light",
    pubFilter: "all",
    newsExpanded: false
  };

  const ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    huggingface: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 10.5h.01M15.5 10.5h.01M8.5 14.5a4 4 0 0 0 7 0"/></svg>`,
    alphaxiv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    paper: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    quote: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
  };

  function t(obj) {
    if (!obj) return "";
    return typeof obj === "string" ? obj : obj[state.lang] || obj.en || "";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    }
  }

  function renderHeader() {
    const nav = DATA.ui.nav;
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const key = el.getAttribute("data-nav");
      if (nav[key]) el.textContent = t(nav[key]);
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = state.lang === "en" ? "中文" : "EN";
      langBtn.setAttribute(
        "aria-label",
        state.lang === "en" ? "Switch to Chinese" : "Switch to English"
      );
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
      themeBtn.setAttribute(
        "aria-label",
        state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  }

  function renderHero() {
    const p = DATA.profile;
    const container = document.getElementById("hero-section");
    if (!container) return;

    const mainName = state.lang === "zh" ? p.nameZh : p.nameEn;
    const altName = state.lang === "zh" ? p.nameEn : p.nameZh;

    const bioHtml = p.bio[state.lang]
      .map((para) => `<p class="hero-bio">${para}</p>`)
      .join("");

    const interestsHtml = p.interests[state.lang]
      .map((item) => `<span class="interest-tag">${escapeHtml(item)}</span>`)
      .join("");

    const linksHtml = p.links
      .map((link) => {
        const icon = ICONS[link.id] || ICONS.external;
        const externalAttrs = link.id === "email" ? "" : ` target="_blank" rel="noopener"`;
        const copyAttr = link.copyValue ? ` data-copy-email="${escapeHtml(link.copyValue)}"` : "";
        return `<a class="social-pill" href="${escapeHtml(link.url)}"${externalAttrs}${copyAttr}>${icon}<span>${escapeHtml(t(link.label))}</span></a>`;
      })
      .join("");

    container.innerHTML = `
      <div class="hero-text">
        <div class="hero-eyebrow"><span class="dot"></span>${escapeHtml(t(p.eyebrow))}</div>
        <div class="hero-name-row">
          <h1 class="hero-name">${escapeHtml(mainName)}</h1>
          <span class="hero-name-alt">${escapeHtml(altName)}</span>
        </div>
        <p class="hero-affiliation">${escapeHtml(t(p.affiliation))}</p>
        ${bioHtml}
        <div class="interest-list">${interestsHtml}</div>
        <div class="social-links">${linksHtml}</div>
      </div>
      <div class="hero-photo-col">
        <div class="avatar-frame">
          <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.nameEn)}" width="168" height="168" loading="eager">
        </div>
        <div class="avatar-meta">
          ${escapeHtml(t(p.location))}<br>
          ${escapeHtml(p.email)}
        </div>
      </div>
    `;

    const emailLink = container.querySelector("[data-copy-email]");
    if (emailLink) {
      emailLink.addEventListener("click", () => {
        copyText(emailLink.getAttribute("data-copy-email")).then((ok) => {
          if (ok) showToast(t(DATA.ui.buttons.emailCopied));
        });
      });
    }
  }

  function renderNews() {
    const titleEl = document.getElementById("news-title");
    const listEl = document.getElementById("news-list");
    const toggleWrap = document.getElementById("news-toggle-wrap");
    if (!listEl) return;

    if (titleEl) titleEl.textContent = t(DATA.ui.sections.news);

    const visibleItems = state.newsExpanded
      ? DATA.news
      : DATA.news.slice(0, NEWS_COLLAPSED_COUNT);

    listEl.innerHTML = visibleItems
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${escapeHtml(item.date)}</span>
          <span class="news-content">${t(item)}</span>
        </li>`
      )
      .join("");

    if (toggleWrap) {
      if (DATA.news.length > NEWS_COLLAPSED_COUNT) {
        const label = state.newsExpanded
          ? t(DATA.ui.buttons.showLessNews)
          : `${t(DATA.ui.buttons.showMoreNews)} (${DATA.news.length})`;
        toggleWrap.innerHTML = `<button type="button" class="text-btn" id="news-toggle-btn">${escapeHtml(label)}</button>`;
        document.getElementById("news-toggle-btn").addEventListener("click", () => {
          state.newsExpanded = !state.newsExpanded;
          renderNews();
        });
      } else {
        toggleWrap.innerHTML = "";
      }
    }
  }

  function filterPublications(filterKey) {
    const pubs = DATA.publications;
    if (filterKey === "all") return pubs;
    if (filterKey === "selected") return pubs.filter((p) => p.selected);
    if (filterKey === "first") return pubs.filter((p) => p.firstAuthor);
    return pubs.filter((p) => p.categories.includes(filterKey));
  }

  function linkIcon(type) {
    if (type === "code") return ICONS.code;
    if (type === "paper" || type === "arxiv" || type === "pdf") return ICONS.paper;
    return ICONS.external;
  }

  function renderPublications() {
    const titleEl = document.getElementById("pub-title");
    const noteEl = document.getElementById("pub-note");
    const filtersEl = document.getElementById("pub-filters");
    const listEl = document.getElementById("pub-list");
    if (!listEl) return;

    if (titleEl) titleEl.textContent = t(DATA.ui.sections.publications);
    if (noteEl) noteEl.textContent = t(DATA.ui.sections.pubNote);

    const filterKeys = ["all", "selected", "first", "world-models", "mllm", "reasoning", "embodied"];
    if (filtersEl) {
      filtersEl.innerHTML = filterKeys
        .map((key) => {
          const count = filterPublications(key).length;
          const active = state.pubFilter === key ? " active" : "";
          return `<button type="button" class="filter-btn${active}" data-filter="${key}">${escapeHtml(
            t(DATA.ui.filters[key])
          )} <span class="filter-count">${count}</span></button>`;
        })
        .join("");

      filtersEl.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.pubFilter = btn.getAttribute("data-filter");
          renderPublications();
        });
      });
    }

    const filtered = filterPublications(state.pubFilter);
    listEl.innerHTML = filtered
      .map((pub) => {
        const venueClass = pub.venueType === "published" ? "venue-badge published" : "venue-badge";
        const roleHtml = pub.roleBadge
          ? `<span class="role-badge">${escapeHtml(t(pub.roleBadge))}</span>`
          : "";

        const formattedAuthors = pub.authors.replace(
          /<strong>(.*?)<\/strong>/g,
          `<span class="me">$1</span>`
        );

        const linksHtml = pub.links
          .map(
            (l) =>
              `<a class="pub-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${linkIcon(
                l.type
              )}<span>${escapeHtml(l.label)}</span></a>`
          )
          .join("");

        return `
        <article class="pub-card" data-pub-id="${escapeHtml(pub.id)}">
          <div class="pub-top">
            <span class="${venueClass}">${escapeHtml(pub.venue)}</span>
            ${roleHtml}
            <span class="pub-year">${pub.year}</span>
          </div>
          <h3 class="pub-title">
            <a href="${escapeHtml(pub.primaryUrl)}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a>
          </h3>
          <p class="pub-authors">${formattedAuthors}</p>
          <p class="pub-tldr">${escapeHtml(t(pub.tldr))}</p>
          <div class="pub-actions">
            ${linksHtml}
            <button type="button" class="pub-link" data-drawer-toggle="abstract">${ICONS.paper}<span>${escapeHtml(
              t(DATA.ui.buttons.abstract)
            )}</span></button>
            <button type="button" class="pub-link" data-drawer-toggle="bibtex">${ICONS.quote}<span>${escapeHtml(
              t(DATA.ui.buttons.bibtex)
            )}</span></button>
          </div>
          <div class="pub-drawer" data-drawer="abstract" hidden>
            ${escapeHtml(pub.abstract)}
          </div>
          <div class="pub-drawer" data-drawer="bibtex" hidden>
            <div class="bibtex-header">
              <span class="bibtex-label">BibTeX</span>
              <button type="button" class="copy-btn" data-copy-bib="${escapeHtml(pub.id)}">${escapeHtml(
                t(DATA.ui.buttons.copy)
              )}</button>
            </div>
            <pre class="bibtex-pre">${escapeHtml(pub.bibtex)}</pre>
          </div>
        </article>`;
      })
      .join("");

    listEl.querySelectorAll(".pub-card").forEach((card) => {
      const toggles = card.querySelectorAll("[data-drawer-toggle]");
      toggles.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-drawer-toggle");
          const drawer = card.querySelector(`[data-drawer="${target}"]`);
          const wasHidden = drawer.hidden;

          card.querySelectorAll("[data-drawer]").forEach((d) => (d.hidden = true));
          card.querySelectorAll("[data-drawer-toggle]").forEach((b) => b.classList.remove("is-open"));

          if (wasHidden) {
            drawer.hidden = false;
            btn.classList.add("is-open");
          }
        });
      });

      const copyBtn = card.querySelector("[data-copy-bib]");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const id = copyBtn.getAttribute("data-copy-bib");
          const pub = DATA.publications.find((p) => p.id === id);
          if (!pub) return;
          const ok = await copyText(pub.bibtex);
          if (ok) {
            copyBtn.textContent = t(DATA.ui.buttons.copied);
            copyBtn.classList.add("copied");
            showToast(t(DATA.ui.buttons.copied));
            setTimeout(() => {
              copyBtn.textContent = t(DATA.ui.buttons.copy);
              copyBtn.classList.remove("copied");
            }, 1800);
          }
        });
      }
    });
  }

  function renderExperience() {
    const titleEl = document.getElementById("exp-title");
    const listEl = document.getElementById("exp-list");
    if (!listEl) return;

    if (titleEl) titleEl.textContent = t(DATA.ui.sections.experience);

    listEl.innerHTML = DATA.experience
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-period">${escapeHtml(item.period)}</div>
          <div class="timeline-body">
            <h3>${escapeHtml(t(item.role))}</h3>
            <div class="timeline-org">${escapeHtml(t(item.org))}</div>
            <p class="timeline-desc">${escapeHtml(t(item.desc))}</p>
          </div>
        </div>`
      )
      .join("");
  }

  function renderOpenSource() {
    const titleEl = document.getElementById("oss-title");
    const gridEl = document.getElementById("oss-grid");
    if (!gridEl) return;

    if (titleEl) titleEl.textContent = t(DATA.ui.sections.opensource);

    gridEl.innerHTML = DATA.opensource
      .map(
        (proj) => `
        <a class="project-card" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener">
          <div>
            <div class="project-head">
              <span class="project-name">${escapeHtml(proj.name)}</span>
              <span class="project-meta">${escapeHtml(proj.meta)}</span>
            </div>
            <p class="project-desc">${escapeHtml(t(proj.desc))}</p>
          </div>
          <div class="project-tags">
            ${proj.tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </a>`
      )
      .join("");
  }

  function renderFooter() {
    const updatedEl = document.getElementById("footer-updated");
    const archiveEl = document.getElementById("footer-archive");
    if (updatedEl) updatedEl.textContent = t(DATA.ui.buttons.lastUpdated);
    if (archiveEl) archiveEl.textContent = t(DATA.ui.buttons.archiveValley);
  }

  function renderAll() {
    renderHeader();
    renderHero();
    renderNews();
    renderPublications();
    renderExperience();
    renderOpenSource();
    renderFooter();
  }

  function setupScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function init() {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "zh" : "en";
        localStorage.setItem("lang", state.lang);
        renderAll();
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", state.theme);
        localStorage.setItem("theme", state.theme);
        renderHeader();
      });
    }

    renderAll();
    setupScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
