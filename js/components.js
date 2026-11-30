async function loadComponent(selector, file) {
  const target = document.querySelector(selector);
  if (!target) return;
  try {
    const response = await fetch(file, {cache: "no-cache"});
    if (!response.ok) throw new Error(`Unable to load ${file}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

function markActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav-menu [data-page]").forEach(link => {
    if (link.dataset.page === page) link.classList.add("active");
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}
