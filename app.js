const SITE_CONFIG = {
  brand: "anfim.io",
  name: "Anfim",
  avatarUrl: "./avatar.jpeg",
  telegramHandle: "@real_chert",
  githubUser: "kernelhistory",

  socials: [
    {
      title: "Telegram",
      handle: "@real_chert",
      url: "https://t.me/real_chert",
      icon: "send",
      primary: true
    },
    {
      title: "GitHub",
      handle: "@kernelhistory",
      url: "https://github.com/kernelhistory",
      icon: "code",
      primary: false
    }
  ],

  projects: [
    {
      title: "SpiderPulse",
      badge: "Featured · Android & Security",
      language: "Kotlin",
      status: "Open Source",
      description:
        "Модульный Local-First OSINT-агрегатор и криминалистический анализатор для Android. Построен с упором на автономную работу, криптографическую защиту данных AES-256-GCM и нативный интерфейс в стиле Material Design 3.",
      highlights: [
        "Локальное шифрованное хранилище на базе <strong>AES-256-GCM</strong>",
        "Модульная архитектура сбора и корреляции OSINT / Forensic-данных",
        "Современный тёмный интерфейс по гайдлайнам <strong>Google Material 3</strong>"
      ],
      tags: [
        "Kotlin",
        "Android SDK",
        "AES-256-GCM",
        "Material Design 3",
        "OSINT & Forensics",
        "Local-First"
      ],
      repoUrl: "https://github.com/kernelhistory/SpiderPulse",
      releasesUrl: "https://github.com/kernelhistory/SpiderPulse/releases",
      githubRepo: "kernelhistory/SpiderPulse",
      featured: true
    }
  ]
};

function renderSocials() {
  const container = document.getElementById("socials-container");
  if (!container) return;

  container.innerHTML = SITE_CONFIG.socials
    .map(
      (item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-tile ${
        item.primary ? "primary-tile" : ""
      }">
        <div class="social-left">
          <div class="social-icon-box">
            <span class="material-symbols-rounded" aria-hidden="true">${item.icon}</span>
          </div>
          <div class="social-info">
            <h3>${item.title}</h3>
            <span>${item.handle}</span>
          </div>
        </div>
        <span class="material-symbols-rounded social-arrow" aria-hidden="true">arrow_outward</span>
      </a>
    `
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const cardsHtml = SITE_CONFIG.projects
    .map((p) => {
      const highlightsHtml = (p.highlights || [])
        .map(
          (h) => `
          <li>
            <span class="material-symbols-rounded" aria-hidden="true">check_circle</span>
            <span>${h}</span>
          </li>`
        )
        .join("");

      const tagsHtml = (p.tags || [])
        .map((t) => `<span class="md-chip">${t}</span>`)
        .join("");

      return `
        <article class="md-surface md-surface-elevated project-card-featured">
          <div class="project-content">
            <div class="project-badge-row">
              <span class="project-badge">
                <span class="material-symbols-rounded" aria-hidden="true">verified</span>
                ${p.badge}
              </span>
              <span class="project-meta-pill">${p.language}</span>
              <span class="project-meta-pill" data-repo-status="${p.githubRepo || ""}">${p.status}</span>
            </div>

            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.description}</p>

            ${highlightsHtml ? `<ul class="project-highlights">${highlightsHtml}</ul>` : ""}

            <div class="chips-wrap">${tagsHtml}</div>

            <div class="project-actions">
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="md-btn md-btn-filled">
                <span class="material-symbols-rounded" aria-hidden="true">open_in_new</span>
                <span>Открыть на GitHub</span>
              </a>
              ${
                p.releasesUrl
                  ? `<a href="${p.releasesUrl}" target="_blank" rel="noopener noreferrer" class="md-btn md-btn-tonal">
                      <span class="material-symbols-rounded" aria-hidden="true">download</span>
                      <span>Релизы / APK</span>
                    </a>`
                  : ""
              }
            </div>
          </div>

          <div class="project-code-surface" aria-hidden="true">
            <div class="code-header">
              <span class="code-filename">${p.title} · ModuleEngine.kt</span>
              <span class="code-lang">KOTLIN</span>
            </div>
            <pre class="code-lines"><code><span class="c">// Local-First Encrypted Forensic Vault</span>
<span class="k">object</span> SpiderPulseVault {
  <span class="k">val</span> cipher = <span class="s">"AES/GCM/NoPadding"</span>
  <span class="k">val</span> keySize = <span class="s">256</span>
  <span class="k">val</span> uiTheme = <span class="s">"MaterialDesign3.MonochromeDark"</span>
  <span class="k">fun</span> verifyIntegrity(): Boolean = <span class="s">true</span>
}</code></pre>
          </div>
        </article>
      `;
    })
    .join("");

  const upcomingHtml = `
    <div class="md-surface project-card-upcoming">
      <div>
        <h4>Новые релизы и инструменты в разработке</h4>
        <p>Следующие проекты скоро появятся здесь и в профиле GitHub.</p>
      </div>
      <a href="https://github.com/${SITE_CONFIG.githubUser}" target="_blank" rel="noopener noreferrer" class="md-btn md-btn-outlined md-btn-sm">
        <span class="material-symbols-rounded" aria-hidden="true">code</span>
        <span>Следить на GitHub</span>
      </a>
    </div>
  `;

  container.innerHTML = cardsHtml + upcomingHtml;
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

function initNavigation() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const indicator = document.querySelector(".nav-indicator");
  const track = document.querySelector(".nav-track");

  function moveIndicator(activeLink) {
    if (!indicator || !track || !activeLink) return;
    const trackRect = track.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;

    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - trackRect.left}px)`;
    indicator.classList.add("ready");
  }

  function setActive(id) {
    let matched = navLinks[0];
    navLinks.forEach((link) => {
      const href = link.getAttribute("href").replace("#", "");
      const isMatch = href === id;
      link.classList.toggle("active", isMatch);
      if (isMatch) matched = link;
    });
    moveIndicator(matched);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").replace("#", "");
      setActive(id);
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
    const active = document.querySelector(".nav-link.active");
    moveIndicator(active);
  });

  requestAnimationFrame(() => {
    moveIndicator(document.querySelector(".nav-link.active"));
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      moveIndicator(document.querySelector(".nav-link.active"));
    });
  }
}

async function fetchGitHubStats() {
  try {
    const res = await fetch("https://api.github.com/repos/kernelhistory/SpiderPulse");
    if (!res.ok) return;
    const data = await res.json();

    const badgeEl = document.querySelector('[data-repo-status="kernelhistory/SpiderPulse"]');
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

  const avatarEl = document.getElementById("profile-avatar");
  if (avatarEl && SITE_CONFIG.avatarUrl) {
    avatarEl.src = SITE_CONFIG.avatarUrl;
  }

  renderProjects();
  renderSocials();
  initCopyButton();
  initNavigation();
  fetchGitHubStats();
});
