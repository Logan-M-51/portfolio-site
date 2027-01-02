const filterButtons = Array.from(document.querySelectorAll("[data-project-filter]"));
const projectCards = Array.from(document.querySelectorAll(".projects-list [data-project-category]"));
const status = document.querySelector("[data-project-status]");
const emptyMessage = document.querySelector("[data-project-empty]");

if (filterButtons.length > 0) {
  const applyFilter = (filter) => {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.projectCategory === filter;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.projectFilter === filter));
    });

    if (status) {
      const label = filter === "all" ? "all" : filter;
      status.textContent = `Showing ${label} — ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
    }

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.projectFilter));
  });
}
