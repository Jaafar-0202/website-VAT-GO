(() => {
  "use strict";

  const pages = [
    ["index", "Home"], ["about", "About Us"], ["solutions", "Solutions"],
    ["features", "Features"], ["demo", "Demo"], ["contact", "Contact Us"]
  ];
  const currentPage = document.body.dataset.page;
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");

  const brand = `<a class="wordmark" href="index.html" aria-label="VAT-GO home">
    <img src="assets/images/vat-go-logo.png" width="359" height="278" alt="">
    <span>VAT-GO</span>
  </a>`;
  const links = pages.map(([slug, label]) => {
    const active = slug === currentPage ? ' aria-current="page"' : "";
    return `<li><a class="nav-link" href="${slug}.html"${active}>${label}</a></li>`;
  }).join("");

  header.innerHTML = `
    <nav class="navbar navbar-expand-lg wrap" aria-label="Primary">
      ${brand}
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#primary-menu"
              aria-controls="primary-menu" aria-expanded="false" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
      <div class="collapse navbar-collapse" id="primary-menu">
        <ul class="navbar-nav">${links}</ul>
        <a class="btn btn-mint nav-demo" href="demo.html">Explore Demo</a>
      </div>
    </nav>`;

  footer.innerHTML = `
    <div class="wrap footer-grid">
      <div class="footer-brand">${brand}<p>A connected approach to VAT and financial management, designed for Bahrain.</p></div>
      <div><h2>Quick links</h2><ul>${pages.map(([slug, label]) =>
        `<li><a href="${slug}.html">${label}</a></li>`).join("")}</ul></div>
      <div><h2>Solutions</h2><ul>
        <li><a href="solutions.html">Business Owner Portal</a></li>
        <li><a href="solutions.html">Consumer Mobile App</a></li>
        <li><a href="solutions.html">Tax Authority Connectivity</a></li>
      </ul></div>
      <div><h2>Get in touch</h2><ul><li>Email · Coming soon</li><li>LinkedIn · Coming soon</li></ul></div>
    </div>
    <div class="wrap copyright">© ${new Date().getFullYear()} VAT-GO. All rights reserved.</div>`;

  const toggle = header.querySelector(".navbar-toggler");
  const menu = header.querySelector("#primary-menu");
  const collapse = window.bootstrap?.Collapse.getOrCreateInstance(menu, { toggle: false });
  function closeMenu() {
    if (collapse) {
      collapse.hide();
    } else {
      menu.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    }
  }

  // Keep the menu usable when a visitor cannot reach the Bootstrap CDN.
  if (!collapse) {
    toggle.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", String(menu.classList.toggle("show")));
    });
  }
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("show")) {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 992px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 16);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const filters = document.querySelector(".filter-controls");
  if (filters) {
    const cards = document.querySelectorAll("#feature-results [data-category]");
    const buttons = filters.querySelectorAll("[data-filter]");
    const count = document.querySelector("#filter-status");

    function showCategory(selected) {
      let visible = 0;
      cards.forEach((card) => {
        card.hidden = selected.dataset.filter !== "all" && selected.dataset.filter !== card.dataset.category;
        if (!card.hidden) visible++;
      });
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
      count.textContent = `${visible} of ${cards.length} features shown`;
    }

    buttons.forEach((button) => button.addEventListener("click", () => showCategory(button)));
    showCategory(buttons[0]);
    filters.hidden = false;
  }

  const walkthrough = document.querySelector(".walk-console");
  if (walkthrough) {
    const selector = walkthrough.querySelector(".walk-selector");
    const pager = walkthrough.querySelector(".walk-pager");
    const choices = selector.querySelectorAll("[data-step]");
    const panels = walkthrough.querySelectorAll(".walk-panel");
    const previous = pager.querySelector('[data-move="-1"]');
    const next = pager.querySelector('[data-move="1"]');
    const status = document.querySelector("#walk-status");
    let current = 0;

    function showStep(index) {
      current = index;
      panels.forEach((panel, position) => { panel.hidden = position !== index; });
      choices.forEach((button, position) => {
        if (position === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      previous.setAttribute("aria-disabled", String(index === 0));
      next.setAttribute("aria-disabled", String(index === panels.length - 1));
      status.textContent = `Step ${index + 1} of ${panels.length}. ${panels[index].querySelector("h3").textContent}.`;
    }

    choices.forEach((button, index) => button.addEventListener("click", () => showStep(index)));
    previous.addEventListener("click", () => { if (current > 0) showStep(current - 1); });
    next.addEventListener("click", () => { if (current < panels.length - 1) showStep(current + 1); });
    showStep(0);
    selector.hidden = false;
    pager.hidden = false;
    walkthrough.classList.add("walk-ready");
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("revealed");
          observer.unobserve(target);
        }
      });
    });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
  }
})();
