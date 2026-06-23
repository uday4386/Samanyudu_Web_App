(function () {
  const data = window.SamanyuduNews;
  const root = document.getElementById("article-root");
  if (!data || !root) return;

  const id = new URLSearchParams(window.location.search).get("id");

  function esc(text) {
    const el = document.createElement("span");
    el.textContent = text;
    return el.innerHTML;
  }

  function ui(key) {
    const lang = data.getLang();
    const strings = window.SamanyuduUi?.[lang] || window.SamanyuduUi?.en || {};
    return strings[key] || "";
  }

  function render() {
    const article = data.getById(id);
    const lang = data.getLang();

    if (!article) {
      document.title = `${ui("articleNotFound")} — Samanyudu TV`;
      root.innerHTML = `
        <div class="article-empty">
          <h1>${esc(ui("articleNotFound"))}</h1>
          <p>${esc(ui("articleNotFoundDesc"))}</p>
          <a href="index.html" class="btn-primary" style="margin-top:1rem;text-decoration:none">${esc(ui("backToHome"))}</a>
        </div>`;
      return;
    }

    const localized = data.getLocalizedArticle(article, lang);
    const section = data.getLocalizedSection(article.section, lang);
    const sectionTitle = section ? section.title : localized.category;
    const sectionUrl = `section.html?s=${article.section}`;
    const body = data.getArticleBody(article, lang);
    const related = data
      .getBySection(article.section)
      .filter((a) => a.id !== article.id)
      .slice(0, 3);

    document.title = `${localized.title} — Samanyudu TV`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = localized.excerpt;

    root.innerHTML = `
      <article class="article-page">
        <div class="article-page__header">
          <a href="${sectionUrl}" class="article-page__category">${esc(localized.category)}</a>
          <h1 class="article-page__title">${esc(localized.title)}</h1>
          ${localized.subtitle ? `<p class="article-page__dek">${esc(localized.subtitle)}</p>` : ""}
          <div class="article-page__meta">
            <span class="article-page__author">${esc(ui("bureau"))}</span>
            <span>${esc(localized.location)}</span>
            <span>·</span>
            <span>${esc(localized.date)}</span>
          </div>
        </div>
        <figure class="article-page__figure">
          <img src="${esc(article.image)}" alt="${esc(localized.title)}" />
        </figure>
        <div class="article-page__body">
          ${body.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
        <div class="article-page__footer">
          <a href="${sectionUrl}" class="article-page__back">${esc(ui("moreFrom"))} ${esc(sectionTitle)}</a>
        </div>
        ${
          related.length
            ? `
        <aside class="article-related">
          <h2 class="article-related__title">${esc(ui("relatedStories"))}</h2>
          <div class="article-related__grid">
            ${related
              .map((item) => {
                const rel = data.getLocalizedArticle(item, lang);
                return `
              <a href="${data.articleUrl(item.id)}" class="article-related__card">
                <img src="${esc(item.image)}" alt="" loading="lazy" />
                <div>
                  <span class="article-related__cat">${esc(rel.category)}</span>
                  <h3>${esc(rel.title)}</h3>
                  <span class="article-related__meta">${esc(rel.location)} · ${esc(rel.date)}</span>
                </div>
              </a>`;
              })
              .join("")}
          </div>
        </aside>`
            : ""
        }
      </article>`;
  }

  render();
  window.addEventListener("samanyudu:langchange", render);
})();
