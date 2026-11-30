document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    items.forEach(item => item.classList.toggle("hidden", category !== "all" && item.dataset.category !== category));
  }));

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightboxImage");
  items.forEach(item => item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = item.querySelector("img").src;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }));
  const close = document.querySelector(".lightbox-close");
  close?.addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  });
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) close?.click();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") close?.click();
  });
});
