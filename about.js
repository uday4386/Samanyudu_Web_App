(function () {
  const tabs = document.querySelectorAll(".about-tab");
  const panels = document.querySelectorAll(".about-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.toggle("about-tab--active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panels.forEach((panel) => {
        const show = panel.id === `panel-${target}`;
        panel.classList.toggle("about-panel--active", show);
        panel.hidden = !show;
      });
    });
  });

  document.querySelectorAll(".about-process-step").forEach((step, i) => {
    step.style.animationDelay = `${i * 0.1}s`;
  });
})();
