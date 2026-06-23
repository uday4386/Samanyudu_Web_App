(function () {
  const data = window.SamanyuduNews;
  if (!data) return;

  function esc(text) {
    const el = document.createElement("span");
    el.textContent = text;
    return el.innerHTML;
  }

  function updateBreakingTicker(lang) {
    const container = document.getElementById("breaking-ticker");
    if (!container) return;

    const items = data.getBreakingItems(lang);
    const doubled = [...items, ...items];
    container.innerHTML = doubled
      .map(
        (text) =>
          `<span class="flex items-center gap-3"><span class="h-1 w-1 rounded-full bg-white/70"></span>${esc(text)}</span>`
      )
      .join("");
  }

  function updateNewsBlock(block) {
    const id = Number(block.dataset.newsBlock);
    const article = data.getById(id);
    if (!article) return;

    const lang = data.getLang();
    const localized = data.getLocalizedArticle(article, lang);
    const body = data.getArticleBody(article, lang);

    block.querySelectorAll("[data-news-field]").forEach((el) => {
      const field = el.dataset.newsField;
      let value = "";

      if (field === "lead") value = body[0] || localized.excerpt;
      else if (field === "meta") value = `${localized.location} · ${localized.date}`;
      else if (field === "bureau") return;
      else value = localized[field] || article[field] || "";

      if (el.tagName === "IMG") el.alt = value;
      else el.textContent = value;
    });
  }

  function updateHomeNews() {
    const lang = data.getLang();
    document.querySelectorAll("[data-news-block]").forEach(updateNewsBlock);

    document.querySelectorAll("[data-news-id][data-news-field]").forEach((el) => {
      const article = data.getById(el.dataset.newsId);
      if (!article) return;
      const localized = data.getLocalizedArticle(article, lang);
      const field = el.dataset.newsField;
      const value = localized[field] || article[field] || "";
      el.textContent = value;
    });

    updateBreakingTicker(lang);
  }

  window.SamanyuduHome = { update: updateHomeNews };

  updateHomeNews();
  window.addEventListener("samanyudu:langchange", updateHomeNews);
})();
