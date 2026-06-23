(function () {
  const params = new URLSearchParams(window.location.search);
  const sectionId = params.get("s") || "andhra-pradesh";
  const data = window.SamanyuduNews;

  if (!data) return;

  function ui(key) {
    const lang = data.getLang();
    const strings = window.SamanyuduUi?.[lang] || window.SamanyuduUi?.en || {};
    return strings[key] || "";
  }

  function storiesLabel(count, lang) {
    return lang === "te" ? `${count} వార్తలు` : `${count} stories`;
  }

  function render() {
    const lang = data.getLang();
    const section = data.getLocalizedSection(sectionId, lang);
    const articles = data.getBySection(sectionId);

    document.title = section
      ? `${section.title} — Samanyudu TV`
      : `${ui("sectionPage")} — Samanyudu TV`;

    const heroTitle = document.getElementById("section-title");
    const heroDesc = document.getElementById("section-desc");
    const heroIcon = document.getElementById("section-icon");
    const grid = document.getElementById("section-news-grid");
    const countEl = document.getElementById("section-count");
    const emptyEl = document.getElementById("section-empty");

    if (!section) {
      if (heroTitle) heroTitle.textContent = ui("sectionNotFound");
      if (heroDesc) heroDesc.textContent = ui("sectionNotFoundDesc");
      if (grid) grid.innerHTML = "";
      return;
    }

    if (heroTitle) heroTitle.textContent = section.title;
    if (heroDesc) heroDesc.textContent = section.description;
    if (heroIcon) heroIcon.textContent = section.icon;
    if (countEl) countEl.textContent = storiesLabel(articles.length, lang);

    document.querySelectorAll(".nav-link[data-section]").forEach((link) => {
      const active = link.dataset.section === sectionId;
      link.classList.toggle("text-[var(--brand)]", active);
      link.classList.toggle("border-b-2", active);
      link.classList.toggle("border-[var(--brand)]", active);
      link.classList.toggle("text-foreground", !active);
    });

    if (!grid) return;

    if (articles.length === 0) {
      grid.innerHTML = "";
      emptyEl?.classList.remove("hidden");
      const emptyText = emptyEl?.querySelector("p");
      if (emptyText) emptyText.textContent = ui("sectionEmpty");
      return;
    }

    emptyEl?.classList.add("hidden");

    const featured = articles.find((a) => a.featured);
    const rest = articles.filter((a) => !a.featured);
    const url = (id) => data.articleUrl(id);

    let html = "";

    if (featured) {
      const f = data.getLocalizedArticle(featured, lang);
      html += `
        <article class="section-featured group">
          <a href="${url(featured.id)}" class="section-featured__image">
            <img src="${featured.image}" alt="${f.title}" loading="eager" />
            <span class="section-featured__badge">${f.category}</span>
          </a>
          <div class="section-featured__body">
            <h2><a href="${url(featured.id)}" class="hover:text-[var(--brand)]">${f.title}</a></h2>
            <p>${f.excerpt}</p>
            <div class="section-article__meta">${f.location} · ${f.date}</div>
          </div>
        </article>`;
    }

    html += `<div class="section-news-grid">`;
    rest.forEach((article) => {
      const a = data.getLocalizedArticle(article, lang);
      html += `
        <article class="section-card group">
          <a href="${url(article.id)}" class="section-card__image">
            <img src="${article.image}" alt="${a.title}" loading="lazy" />
          </a>
          <div class="section-card__body">
            <span class="section-card__cat">${a.category}</span>
            <h3><a href="${url(article.id)}" class="hover:text-[var(--brand)]">${a.title}</a></h3>
            <p>${a.excerpt}</p>
            <div class="section-article__meta">${a.location} · ${a.date}</div>
          </div>
        </article>`;
    });
    html += `</div>`;

    grid.innerHTML = html;
  }

  render();
  window.addEventListener("samanyudu:langchange", render);
})();
