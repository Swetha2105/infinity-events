document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadComponent("#site-header", "components/header.html"),
    loadComponent("#site-footer", "components/footer.html")
  ]);
  markActiveNav();
  setupNavigation();
  setupRevealAnimations();
  setupBackToTop();
  setupFloatingActions();
  setupSmoothLinks();
});

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      document.body.classList.remove("menu-open");
    }
  });
}

function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.12});
  items.forEach(item => observer.observe(item));
}

function setupBackToTop() {
  const button = document.querySelector(".back-top");
  if (!button) return;
  window.addEventListener("scroll", () => button.classList.toggle("show", window.scrollY > 500), {passive:true});
  button.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
}

function setupFloatingActions() {
  const phone = document.querySelector(".call-float");
  if (phone) phone.href = "tel:+917667643764";
  const whatsapp = document.querySelector(".whatsapp-btn");
  if (whatsapp) whatsapp.href = "https://wa.me/917667643764";
}

function setupSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({behavior:"smooth"});
      }
    });
  });
}
