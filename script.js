(() => {
  const root = document.documentElement;
  const english = portfolioEnglish[root.dataset.page] || {};
  const labels = portfolioEnglish.ui;
  const themeToggle = document.getElementById("theme-toggle");
  const languageToggle = document.getElementById("language-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("navigation");
  const imageLinks = [...document.querySelectorAll("[data-image-zoom]")];
  const unlabelledImages = imageLinks.filter(link => !link.hasAttribute("aria-label"));

  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch {
      return null;
    }
  }

  function ui(key, french) {
    return root.lang === "en" ? labels[key] : french;
  }

  const translations = [];
  function register(element, property, key, read, write) {
    const translated = english[key] ?? labels[key];
    if (translated !== undefined) {
      translations.push({ element, property, french: read(element, property), translated, write });
    }
  }
  for (const [attribute, property] of [["data-i18n", null], ["data-i18n-alt", "alt"], ["data-i18n-label", "aria-label"]]) {
    document.querySelectorAll("[" + attribute + "]").forEach(element => {
      register(element, property, element.getAttribute(attribute),
        (node, name) => name ? node.getAttribute(name) : node.textContent,
        (node, name, value) => {
          if (name) node.setAttribute(name, value);
          else node.textContent = value;
        });
    });
  }
  for (const key of ["description", "keywords"]) {
    const element = document.querySelector('meta[name="' + key + '"]');
    if (element) {
      register(element, "content", key, node => node.content,
        (node, name, value) => { node.content = value; });
    }
  }

  function updateThemeLabel() {
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-label", dark
      ? ui("useLight", "Activer le thème clair")
      : ui("useDark", "Activer le thème sombre"));
  }

  function updateMenuLabel() {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", open
      ? ui("closeMenu", "Fermer le menu")
      : ui("openMenu", "Ouvrir le menu"));
  }

  function updateSlideStatus(status) {
    const carousel = status.closest("[data-carousel]");
    const title = carousel.querySelector(":is([data-slide], .cf-slide):not([hidden]) [data-slide-title]");
    const count = carousel.querySelector("[data-count]");
    status.textContent = count.textContent + " · " + title.textContent;
  }

  function updateLanguage(lang) {
    root.lang = lang;
    for (const { element, property, french, translated, write } of translations) {
      write(element, property, lang === "en" ? translated : french);
    }
    for (const link of unlabelledImages) {
      link.setAttribute("aria-label", ui("enlargeImage", "Agrandir l’image") + " · " + link.querySelector("img").alt);
    }
    document.querySelectorAll("[data-slide-status]").forEach(updateSlideStatus);
    languageToggle.textContent = lang === "en" ? "FR" : "EN";
    languageToggle.setAttribute("aria-label", lang === "en"
      ? "Switch website to French"
      : "Passer le site en anglais");
    updateThemeLabel();
    updateMenuLabel();
  }

  updateLanguage(preference("portfolio-language") === "en" ? "en" : "fr");
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    preference("theme", root.dataset.theme);
    updateThemeLabel();
  });
  languageToggle.addEventListener("click", () => {
    const lang = root.lang === "en" ? "fr" : "en";
    updateLanguage(lang);
    preference("portfolio-language", lang);
  });
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    root.dataset.theme = preference("theme") === "light" ? "light" : "dark";
    updateLanguage(preference("portfolio-language") === "en" ? "en" : "fr");
  });

  function showMenu(open) {
    nav.toggleAttribute("data-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    updateMenuLabel();
  }
  menuToggle.addEventListener("click", () => showMenu(!nav.hasAttribute("data-open")));
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || !nav.hasAttribute("data-open")) return;
    if (link.hash && link.pathname === location.pathname) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) {
        section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
      }
    } else if (link.hasAttribute("download")) {
      menuToggle.focus();
    }
    showMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.hasAttribute("data-open")) {
      showMenu(false);
      menuToggle.focus();
    }
  });
  matchMedia("(max-width: 800px)").addEventListener("change", () => showMenu(false));
  root.setAttribute("data-menu-ready", "");

  const sectionLinks = [...document.querySelectorAll(".main-nav a[href^='#'], .case-contents a[href^='#'], .swarm-local-index a[href^='#']")];
  function updateSectionLinks() {
    const section = document.getElementById(location.hash.slice(1));
    const chapter = section?.closest(".swarm-chapter");
    for (const link of sectionLinks) {
      if (section && (link.hash === location.hash ||
          (chapter && link.closest(".swarm-navigation") && link.hash === "#" + chapter.id))) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }
  if (sectionLinks.length) {
    window.addEventListener("hashchange", updateSectionLinks);
    updateSectionLinks();
  }

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const hero = document.querySelector(".hero, .project-hero");
    if (hero) {
      const ambience = new IntersectionObserver(([entry]) => {
        hero.toggleAttribute("data-ambient-active", entry.isIntersecting);
      });
      ambience.observe(hero);
    }
    const reveals = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("view-entered");
        observer.unobserve(target);
      }
    }, { threshold: .12 });
    document.querySelectorAll(".hero-text, .hero-feature, .case-hero-grid, .section-heading, .projects-list, .swarm-flow, .cf-metrics .skills-grid")
      .forEach(element => reveals.observe(element));
  }

  document.querySelectorAll("[data-profile-gallery]").forEach(gallery => {
    const buttons = [...gallery.querySelectorAll("[data-profile]")];
    const panels = gallery.querySelectorAll("[data-profile-panel]");
    function select(button) {
      buttons.forEach(tab => tab.setAttribute("aria-pressed", String(tab === button)));
      panels.forEach(panel => { panel.hidden = panel.dataset.profilePanel !== button.dataset.profile; });
    }
    buttons.forEach(button => button.addEventListener("click", () => select(button)));
    if (gallery.hasAttribute("data-profile-hash")) {
      function selectFromHash() {
        const button = buttons.find(tab => "#" + tab.id === location.hash);
        if (button) select(button);
      }
      window.addEventListener("hashchange", selectFromHash);
      selectFromHash();
    }
  });

  document.querySelectorAll("[data-carousel]").forEach(carousel => {
    const slides = [...carousel.querySelectorAll(".cf-slide, [data-slide]")];
    const destinations = [...carousel.querySelectorAll("[data-go]")].map(button => ({
      button,
      first: Number(button.dataset.go),
      last: Number(button.dataset.goThrough ?? button.dataset.go)
    }));
    const counter = carousel.querySelector("[data-count]");
    const status = carousel.querySelector("[data-slide-status]");
    let active = 0;
    function show(index, animate = false) {
      const previous = active;
      const direction = index < active ? "back" : "forward";
      active = (index + slides.length) % slides.length;
      slides[previous].removeAttribute("data-slide-enter");
      slides.forEach((slide, i) => { slide.hidden = i !== active; });
      if (animate && previous !== active) slides[active].dataset.slideEnter = direction;
      destinations.forEach(({ button, first, last }) => {
        button.setAttribute("aria-current", String(active >= first && active <= last));
      });
      counter.textContent = (active + 1) + " / " + slides.length;
      if (status) updateSlideStatus(status);
    }
    carousel.querySelector("[data-prev]").addEventListener("click", () => show(active - 1, true));
    carousel.querySelector("[data-next]").addEventListener("click", () => show(active + 1, true));
    destinations.forEach(({ button, first }) => button.addEventListener("click", () => show(first, true)));
    carousel.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (slides[active].contains(document.activeElement)) carousel.focus({ preventScroll: true });
        show(active + (event.key === "ArrowRight" ? 1 : -1), true);
      }
    });
    show(0);
  });

  if (!imageLinks.length || !("showModal" in HTMLDialogElement.prototype)) return;

  const dialog = document.createElement("dialog");
  dialog.className = "image-dialog";
  dialog.innerHTML = '<div class="image-dialog-bar">' +
    '<a target="_blank" rel="noopener"></a>' +
    '<form method="dialog"><button class="control" autofocus><span aria-hidden="true">✕</span></button></form>' +
    '</div><img alt=""><p></p>';
  document.body.append(dialog);

  const original = dialog.querySelector("a");
  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("p");
  const closeButton = dialog.querySelector("button");
  let opener;
  imageLinks.forEach(link => link.addEventListener("click", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    opener = link;
    dialog.setAttribute("aria-label", ui("imageDialog", "Image agrandie"));
    closeButton.setAttribute("aria-label", ui("closeImage", "Fermer l’image"));
    original.textContent = ui("openOriginal", "Ouvrir l’image originale");
    original.href = link.href;
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    const figureCaption = link.closest("figure")?.querySelector("figcaption");
    caption.textContent = figureCaption?.textContent.trim() || image.alt;
    dialog.showModal();
  }));
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const area = dialog.getBoundingClientRect();
    if (event.clientX < area.left || event.clientX > area.right ||
        event.clientY < area.top || event.clientY > area.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => opener?.focus());
})();
