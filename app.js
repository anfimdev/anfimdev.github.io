const SITE_CONFIG = {
  telegramHandle: "@real_chert",
  githubRepo: "kernelhistory/SpiderPulse"
};

/* Sliding indicator helper for MD3 segmented controls & top navigation */
function positionIndicator(container, indicator, activeEl) {
  if (!container || !indicator || !activeEl) return;
  const containerRect = container.getBoundingClientRect();
  const activeRect = activeEl.getBoundingClientRect();
  if (activeRect.width === 0) return;

  indicator.style.width = `${activeRect.width}px`;
  indicator.style.transform = `translateX(${activeRect.left - containerRect.left}px)`;
  indicator.classList.add("ready");
  container.classList.add("has-indicator");
}

function initNavigation() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const indicator = document.querySelector(".nav-indicator");
  const track = document.querySelector(".nav-track");

  function setActive(id) {
    let matched = navLinks[0];
    navLinks.forEach((link) => {
      const href = link.getAttribute("href").replace("#", "");
      const isMatch = href === id;
      link.classList.toggle("active", isMatch);
      if (isMatch) matched = link;
    });
    positionIndicator(track, indicator, matched);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href").replace("#", ""));
    });
  });

  function onScroll() {
    let currentId = "top";
    const scrollY = window.scrollY + 180;

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = sections[sections.length - 1]?.getAttribute("id") || "top";
    } else {
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop) {
          currentId = sec.getAttribute("id");
        }
      });
    }

    setActive(currentId);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    positionIndicator(track, indicator, document.querySelector(".nav-link.active"));
  });

  requestAnimationFrame(() => {
    positionIndicator(track, indicator, document.querySelector(".nav-link.active"));
  });
}

function initDevicePreviewTabs() {
  const tabBar = document.querySelector(".device-tabs");
  if (!tabBar) return;

  const indicator = tabBar.querySelector(".segmented-indicator");
  const buttons = Array.from(tabBar.querySelectorAll("[data-preview-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-preview-panel]"));

  function activate(btn) {
    const target = btn.getAttribute("data-preview-tab");
    buttons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute("data-preview-panel") === target;
      panel.hidden = !isMatch;
      panel.classList.toggle("active", isMatch);
    });

    positionIndicator(tabBar, indicator, btn);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => activate(btn));
  });

  window.addEventListener("resize", () => {
    positionIndicator(tabBar, indicator, tabBar.querySelector(".segmented-btn.active"));
  });

  requestAnimationFrame(() => {
    positionIndicator(tabBar, indicator, tabBar.querySelector(".segmented-btn.active"));
  });
}

function initStackFilter() {
  const filterBar = document.querySelector(".stack-filter");
  if (!filterBar) return;

  const indicator = filterBar.querySelector(".segmented-indicator");
  const buttons = Array.from(filterBar.querySelectorAll("[data-stack-filter]"));
  const items = Array.from(document.querySelectorAll(".stack-item"));

  function applyFilter(btn) {
    const category = btn.getAttribute("data-stack-filter");
    buttons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    items.forEach((item) => {
      const match = category === "all" || item.getAttribute("data-category") === category;
      item.classList.toggle("is-hidden", !match);
    });

    positionIndicator(filterBar, indicator, btn);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn));
  });

  window.addEventListener("resize", () => {
    positionIndicator(filterBar, indicator, filterBar.querySelector(".segmented-btn.active"));
  });

  requestAnimationFrame(() => {
    positionIndicator(filterBar, indicator, filterBar.querySelector(".segmented-btn.active"));
  });
}

let snackbarTimer = null;
function showSnackbar(message) {
  const snackbar = document.getElementById("snackbar");
  const textEl = document.getElementById("snackbar-text");
  if (!snackbar || !textEl) return;

  textEl.textContent = message;
  snackbar.classList.add("show");

  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => {
    snackbar.classList.remove("show");
  }, 2600);
}

function initCopyButton() {
  const btn = document.getElementById("copy-tg-btn");
  const iconEl = document.getElementById("copy-tg-icon");
  const labelEl = document.getElementById("copy-tg-label");
  if (!btn) return;

  let resetTimer = null;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.telegramHandle);
      showSnackbar(`Контакт ${SITE_CONFIG.telegramHandle} скопирован`);
      if (iconEl && labelEl) {
        iconEl.textContent = "check";
        labelEl.textContent = "Скопировано";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          iconEl.textContent = "content_copy";
          labelEl.textContent = `Скопировать ${SITE_CONFIG.telegramHandle}`;
        }, 2000);
      }
    } catch {
      showSnackbar(`Telegram: ${SITE_CONFIG.telegramHandle}`);
    }
  });
}

async function fetchGitHubStats() {
  try {
    const res = await fetch(`https://api.github.com/repos/${SITE_CONFIG.githubRepo}`);
    if (!res.ok) return;
    const data = await res.json();

    const badgeEl = document.querySelector(`[data-repo-status="${SITE_CONFIG.githubRepo}"]`);
    if (badgeEl && typeof data.stargazers_count === "number") {
      badgeEl.textContent =
        data.stargazers_count > 0
          ? `★ ${data.stargazers_count} · Open Source`
          : "Open Source · MD3";
    }
  } catch {}
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initNavigation();
  initDevicePreviewTabs();
  initStackFilter();
  initCopyButton();
  fetchGitHubStats();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      document.querySelectorAll(".nav-track, .device-tabs, .stack-filter").forEach((bar) => {
        const indicator = bar.querySelector(".nav-indicator, .segmented-indicator");
        const active = bar.querySelector(".active");
        positionIndicator(bar, indicator, active);
      });
    });
  }
});
