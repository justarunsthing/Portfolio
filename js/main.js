(function () {
  "use strict";

  const projects = window.PORTFOLIO_PROJECTS || [];
  const challenges = window.PORTFOLIO_CHALLENGES || [];
  const grid = document.getElementById("project-grid");
  const challengeGrid = document.getElementById("challenge-grid");
  const backdrop = document.getElementById("project-modal");
  const modal = backdrop ? backdrop.querySelector(".modal") : null;
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("primary-nav");
  const header = document.querySelector(".site-header");

  let lastFocus = null;
  let focusable = [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function badgesHtml(tech) {
    return (
      '<ul class="badges" aria-label="Technologies">' +
      tech
        .slice(0, 4)
        .map((t) => '<li class="badge">' + escapeHtml(t) + "</li>")
        .join("") +
      "</ul>"
    );
  }

  function cardHtml(p) {
    const mediaClass =
      p.imageFit === "contain"
        ? "project-card-media project-card-media--contain"
        : "project-card-media";
    const img = p.image
      ? '<div class="' +
        mediaClass +
        '"><img src="' +
        escapeHtml(p.image) +
        '" alt="' +
        escapeHtml(p.imageAlt || "") +
        '" loading="lazy" width="640" height="360"></div>'
      : '<div class="project-card-media" aria-hidden="true"></div>';

    return (
      '<article class="project-card" data-project-id="' +
      escapeHtml(p.id) +
      '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="' +
      escapeHtml(p.name) +
      ' — open details">' +
      img +
      '<div class="project-card-body">' +
      "<h3>" +
      escapeHtml(p.name) +
      "</h3>" +
      '<p class="one-liner">' +
      escapeHtml(p.oneLiner) +
      "</p>" +
      badgesHtml(p.tech || []) +
      '<div class="card-actions">' +
      '<a class="btn btn-accent btn-sm" href="' +
      escapeHtml(p.liveUrl) +
      '" target="_blank" rel="noopener noreferrer" data-card-link>Live</a>' +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(p.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" data-card-link>GitHub</a>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-details>Details</button>' +
      "</div></div></article>"
    );
  }

  function renderCards(target, items, emptyMessage) {
    if (!target) return;
    if (!items.length) {
      target.innerHTML = "<p>" + emptyMessage + "</p>";
      return;
    }
    target.innerHTML = items.map(cardHtml).join("");
  }

  function getProject(id) {
    return (
      projects.find((p) => p.id === id) ||
      challenges.find((p) => p.id === id)
    );
  }

  function getFocusable(root) {
    return Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
  }

  function openModal(id) {
    if (!backdrop || !modal) return;
    const p = getProject(id);
    if (!p) return;

    lastFocus = document.activeElement;

    document.getElementById("modal-title").textContent = p.name;
    document.getElementById("modal-desc").textContent = p.description;
    document.getElementById("modal-highlights").innerHTML = (p.highlights || [])
      .map((h) => "<li>" + escapeHtml(h) + "</li>")
      .join("");
    document.getElementById("modal-tech").innerHTML = badgesHtml(p.tech || []);

    const live = document.getElementById("modal-live");
    const gh = document.getElementById("modal-github");
    live.href = p.liveUrl;
    gh.href = p.githubUrl;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    focusable = getFocusable(modal);
    const closeBtn = modal.querySelector(".modal-close");
    (closeBtn || focusable[0] || modal).focus();
  }

  function closeModal() {
    if (!backdrop || !backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function onCardActivate(card) {
    openModal(card.getAttribute("data-project-id"));
  }

  function bindCardGrid(target) {
    if (!target) return;

    target.addEventListener("click", (e) => {
      const link = e.target.closest("[data-card-link]");
      if (link) {
        e.stopPropagation();
        return;
      }
      const details = e.target.closest("[data-details]");
      const card = e.target.closest(".project-card");
      if (details && card) {
        e.preventDefault();
        onCardActivate(card);
        return;
      }
      if (card) onCardActivate(card);
    });

    target.addEventListener("keydown", (e) => {
      if (e.target.closest("[data-card-link], [data-details]")) return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onCardActivate(card);
      }
    });
  }

  if (grid) {
    renderCards(grid, projects, "No projects listed yet.");
    bindCardGrid(grid);
  }

  if (challengeGrid) {
    renderCards(challengeGrid, challenges, "No coding challenges listed yet.");
    bindCardGrid(challengeGrid);
  }

  /* Cards are injected after first paint, so hash targets such as
     contact.html → index.html#contact need a second scroll. */
  if (location.hash) {
    const hashTarget = document.querySelector(location.hash);
    if (hashTarget) hashTarget.scrollIntoView();
  }

  if (backdrop && modal) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    modal.querySelector(".modal-close").addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        focusable = getFocusable(modal);
        if (!focusable.length) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* Mobile nav */
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navList.classList.toggle("is-open", !open);
    });

    navList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("is-open");
      });
    });
  }

  /* Sticky header shadow */
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
