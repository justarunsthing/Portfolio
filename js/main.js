(function () {
  "use strict";

  const projects = window.PORTFOLIO_PROJECTS || [];
  const challenges = window.PORTFOLIO_CHALLENGES || [];
  const grid = document.getElementById("project-grid");
  const challengeGrid = document.getElementById("challenge-grid");
  const projectBackdrop = document.getElementById("project-modal");
  const projectModal = projectBackdrop
    ? projectBackdrop.querySelector(".modal")
    : null;
  const challengeBackdrop = document.getElementById("challenge-modal");
  const challengeModal = challengeBackdrop
    ? challengeBackdrop.querySelector(".modal")
    : null;
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("primary-nav");
  const header = document.querySelector(".site-header");

  let lastFocus = null;
  let focusable = [];
  let activeBackdrop = null;
  let activeModal = null;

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

  function mediaHtml(p) {
    const mediaClass =
      p.imageFit === "contain"
        ? "project-card-media project-card-media--contain"
        : "project-card-media";
    if (!p.image) {
      return '<div class="project-card-media" aria-hidden="true"></div>';
    }
    return (
      '<div class="' +
      mediaClass +
      '"><img src="' +
      escapeHtml(p.image) +
      '" alt="' +
      escapeHtml(p.imageAlt || "") +
      '" loading="lazy" width="640" height="360"></div>'
    );
  }

  function cardHtml(p) {
    return (
      '<article class="project-card" data-project-id="' +
      escapeHtml(p.id) +
      '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="' +
      escapeHtml(p.name) +
      ' — open details">' +
      mediaHtml(p) +
      '<div class="project-card-body">' +
      "<h3>" +
      escapeHtml(p.name) +
      "</h3>" +
      '<p class="one-liner">' +
      escapeHtml(p.oneLiner) +
      "</p>" +
      badgesHtml(p.tech || []) +
      '<div class="card-actions">' +
      (p.liveUrl
        ? '<a class="btn btn-accent btn-sm" href="' +
          escapeHtml(p.liveUrl) +
          '" target="_blank" rel="noopener noreferrer" data-card-link>Live</a>'
        : "") +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(p.githubUrl) +
      '" target="_blank" rel="noopener noreferrer" data-card-link>GitHub</a>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-details>Details</button>' +
      "</div></div></article>"
    );
  }

  function challengeCardHtml(c) {
    return (
      '<article class="project-card" data-challenge-id="' +
      escapeHtml(c.id) +
      '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="' +
      escapeHtml(c.name) +
      ' — open versions">' +
      mediaHtml(c) +
      '<div class="project-card-body">' +
      "<h3>" +
      escapeHtml(c.name) +
      "</h3>" +
      '<p class="one-liner">' +
      escapeHtml(c.oneLiner) +
      "</p>" +
      badgesHtml(c.tech || []) +
      '<div class="card-actions">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-details>View versions</button>' +
      "</div></div></article>"
    );
  }

  function renderCards(target, items, emptyMessage, htmlFn) {
    if (!target) return;
    if (!items.length) {
      target.innerHTML = "<p>" + emptyMessage + "</p>";
      return;
    }
    target.innerHTML = items.map(htmlFn).join("");
  }

  function getProject(id) {
    return projects.find((p) => p.id === id);
  }

  function getChallenge(id) {
    return challenges.find((c) => c.id === id);
  }

  function getFocusable(root) {
    return Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
  }

  function challengeVersionsHtml(versions) {
    return (versions || [])
      .map((v) => {
        return (
          '<article class="challenge-version">' +
          '<h3 class="challenge-version-title">' +
          escapeHtml(v.name) +
          "</h3>" +
          '<p class="challenge-version-copy">' +
          escapeHtml(v.oneLiner || "") +
          "</p>" +
          badgesHtml(v.tech || []) +
          '<div class="modal-actions">' +
          '<a class="btn btn-accent" href="' +
          escapeHtml(v.liveUrl) +
          '" target="_blank" rel="noopener noreferrer">Live demo</a>' +
          '<a class="btn btn-secondary" href="' +
          escapeHtml(v.githubUrl) +
          '" target="_blank" rel="noopener noreferrer">GitHub</a>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function showModal(backdrop, modal) {
    if (!backdrop || !modal) return;
    lastFocus = document.activeElement;
    activeBackdrop = backdrop;
    activeModal = modal;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    focusable = getFocusable(modal);
    const closeBtn = modal.querySelector(".modal-close");
    (closeBtn || focusable[0] || modal).focus();
  }

  function openProjectModal(id) {
    if (!projectBackdrop || !projectModal) return;
    const p = getProject(id);
    if (!p) return;

    document.getElementById("modal-title").textContent = p.name;
    document.getElementById("modal-desc").textContent = p.description;
    document.getElementById("modal-highlights").innerHTML = (p.highlights || [])
      .map((h) => "<li>" + escapeHtml(h) + "</li>")
      .join("");
    document.getElementById("modal-tech").innerHTML = badgesHtml(p.tech || []);

    const live = document.getElementById("modal-live");
    const screenshots = document.getElementById("modal-screenshots");
    const gh = document.getElementById("modal-github");
    if (live) {
      if (p.liveUrl) {
        live.href = p.liveUrl;
        live.hidden = false;
      } else {
        live.removeAttribute("href");
        live.hidden = true;
      }
    }
    if (screenshots) {
      if (p.screenshotsUrl) {
        screenshots.href = p.screenshotsUrl;
        screenshots.hidden = false;
      } else {
        screenshots.removeAttribute("href");
        screenshots.hidden = true;
      }
    }
    gh.href = p.githubUrl;

    showModal(projectBackdrop, projectModal);
  }

  function openChallengeModal(id) {
    if (!challengeBackdrop || !challengeModal) return;
    const c = getChallenge(id);
    if (!c) return;

    document.getElementById("challenge-modal-title").textContent = c.name;
    document.getElementById("challenge-modal-desc").textContent =
      c.description || c.oneLiner || "";
    document.getElementById("challenge-modal-versions").innerHTML =
      challengeVersionsHtml(c.versions);

    showModal(challengeBackdrop, challengeModal);
  }

  function closeModal() {
    if (!activeBackdrop || !activeBackdrop.classList.contains("is-open")) return;
    activeBackdrop.classList.remove("is-open");
    activeBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeBackdrop = null;
    activeModal = null;
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function bindCardGrid(target, options) {
    if (!target) return;
    const cardSelector = options.cardSelector;
    const idAttr = options.idAttr;
    const open = options.open;

    target.addEventListener("click", (e) => {
      const link = e.target.closest("[data-card-link]");
      if (link) {
        e.stopPropagation();
        return;
      }
      const details = e.target.closest("[data-details]");
      const card = e.target.closest(cardSelector);
      if (details && card) {
        e.preventDefault();
        open(card.getAttribute(idAttr));
        return;
      }
      if (card) open(card.getAttribute(idAttr));
    });

    target.addEventListener("keydown", (e) => {
      if (e.target.closest("[data-card-link], [data-details]")) return;
      const card = e.target.closest(cardSelector);
      if (!card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(card.getAttribute(idAttr));
      }
    });
  }

  function bindModal(backdrop, modal) {
    if (!backdrop || !modal) return;

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
  }

  if (grid) {
    renderCards(grid, projects, "No projects listed yet.", cardHtml);
    bindCardGrid(grid, {
      cardSelector: ".project-card",
      idAttr: "data-project-id",
      open: openProjectModal,
    });
  }

  if (challengeGrid) {
    renderCards(
      challengeGrid,
      challenges,
      "No coding challenges listed yet.",
      challengeCardHtml
    );
    bindCardGrid(challengeGrid, {
      cardSelector: ".project-card",
      idAttr: "data-challenge-id",
      open: openChallengeModal,
    });
  }

  /* Cards are injected after first paint, so hash targets such as
     contact.html → index.html#contact need a second scroll. */
  if (location.hash) {
    const hashTarget = document.querySelector(location.hash);
    if (hashTarget) hashTarget.scrollIntoView();
  }

  bindModal(projectBackdrop, projectModal);
  bindModal(challengeBackdrop, challengeModal);

  document.addEventListener("keydown", (e) => {
    if (!activeBackdrop || !activeBackdrop.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab" && activeModal) {
      focusable = getFocusable(activeModal);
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
