/* ==========================================================================
   Spronglehump's Laboratory — Project Catalog & Lightweight UI
   To add or update a project, just edit the SECTIONS array below.
   ========================================================================== */

const SECTIONS = [
  {
    id: "ai",
    title: "AI, Local Inference & Agent Tools",
    description: "Self-hosted LLM servers, local-first coding agents, and developer tooling.",
    theme: "theme-ai",
    featuredGrid: false,
    projects: [
      {
        name: "Haruspex",
        language: "TypeScript",
        description:
          "A privacy-focused desktop research and coding agent that runs locally without telemetry or cloud accounts — with web search, code execution, and shell tools.",
        tags: ["Desktop Agent", "Local AI", "Privacy-First"],
        liveUrl: "https://haruspex.spronglehump.com/",
        liveLabel: "Project Website",
        repo: "https://github.com/tmac1973/haruspex",
      },
      {
        name: "llama-toolchest",
        language: "Go",
        description:
          "A lightweight WebUI for building, running, and managing llama.cpp locally on Linux servers — handle builds, models, and serving configs from the browser.",
        tags: ["llama.cpp", "WebUI", "Linux"],
        liveUrl: "https://tmac1973.github.io/llama-toolchest/",
        liveLabel: "Project Website",
        repo: "https://github.com/tmac1973/llama-toolchest",
      },
      {
        name: "vllm-toolchest",
        language: "Go",
        description:
          "Containerized vLLM serving platform (Docker/Podman) with a browser WebUI for HuggingFace downloads, per-model autoconfig, live GPU monitoring, and OpenAI-compatible API proxying.",
        tags: ["vLLM", "Docker / Podman", "GPU Monitor"],
        repo: "https://github.com/tmac1973/vllm-toolchest",
      },
      {
        name: "pi_probe",
        language: "TypeScript",
        description:
          "Haruspex-style inference server auto-discovery for the Pi coding agent. Point Pi at llama-toolchest, llama-server, vLLM, Ollama, or any OpenAI-compatible server.",
        tags: ["Pi Extension", "Auto-Discovery", "LLM"],
        repo: "https://github.com/tmac1973/pi_probe",
      },
      {
        name: "3D Model Checker MCP",
        language: "TypeScript",
        description:
          "An MCP server that builds Three.js modules into GLBs and inspects them automatically — producing a size, parts, and motion report alongside a six-view render sheet.",
        tags: ["MCP Server", "Three.js", "GLB"],
        repo: "https://github.com/tmac1973/3d_model_checker_mcp",
      },
      {
        name: "claude-skills",
        language: "Markdown",
        description:
          "A growing collection of Claude Code skills installable as a plugin marketplace — including guided-planning for phased specs and code-audit for parallel codebase reviews.",
        tags: ["Claude Code", "Agent Skills", "Plugin"],
        repo: "https://github.com/tmac1973/claude-skills",
      },
    ],
  },
  {
    id: "apps",
    title: "Playable Web Apps & Games",
    description: "Interactive browser-based apps you can launch right now — no install required.",
    theme: "theme-apps",
    featuredGrid: false,
    projects: [
      {
        name: "Tim-City",
        language: "TypeScript",
        description:
          "An original 3D city builder running right in your browser. Lay roads, zone neighborhoods, and grow a living 3D metropolis directly on the web.",
        tags: ["3D Game", "City Builder", "Browser App"],
        liveUrl: "https://tmac1973.github.io/tim-city/",
        liveLabel: "Play in Browser",
        repo: "https://github.com/tmac1973/tim-city",
      },
      {
        name: "Simple Sequencer",
        language: "TypeScript",
        description:
          "An approachable, browser-based multitrack beat sequencer featuring drum and synth tracks, patterns, effects, automation, and WAV/MP3 export.",
        tags: ["Web Audio", "Beat Sequencer", "WAV / MP3"],
        liveUrl: "https://tmac1973.github.io/simple-sequencer/",
        liveLabel: "Launch App",
        repo: "https://github.com/tmac1973/simple-sequencer",
      },
      {
        name: "Web Hangman",
        language: "JavaScript",
        description:
          "A zero-dependency browser hangman game with hand-drawn SVG line art, 4,000 curated words across 20 categories, normal and hard modes, and synthesized Web Audio cues.",
        tags: ["SVG Art", "4,000 Words", "Web Audio"],
        liveUrl: "https://tmac1973.github.io/web_hangman/",
        liveLabel: "Play in Browser",
        repo: "https://github.com/tmac1973/web_hangman",
      },
    ],
  },
  {
    id: "valheim",
    title: "Valheim Mods & Modding Tools",
    description: "Quality-of-life mods, autonomous viking workers, and automated mod-testing gear.",
    theme: "theme-valheim",
    featuredGrid: false,
    projects: [
      {
        name: "Hired Hands",
        language: "C#",
        description:
          "Build a Hiring Board at your Valheim base to employ wandering vikings who chop wood, mine, farm, cook, tend animals, maintain fires, and defend your homestead.",
        tags: ["Valheim Mod", "Automation", "Multiplayer"],
        liveUrl: "https://tmac1973.github.io/HiredHands/",
        liveLabel: "Documentation",
        repo: "https://github.com/tmac1973/HiredHands",
      },
      {
        name: "PullMats",
        language: "C#",
        description:
          "Pack Valheim build kits before leaving base: select any build piece with the hammer and press N to pull a complete recipe from nearby chests via AzuCraftyBoxes.",
        tags: ["Valheim Mod", "Quality of Life", "AzuCraftyBoxes"],
        repo: "https://github.com/tmac1973/PullMats",
      },
      {
        name: "ModTestBridge",
        language: "C#",
        description:
          "Drive Valheim from scripts or an AI agent during mod development — console commands, live logs, test-world restarts, plus a Claude Code plugin for in-game testing.",
        tags: ["BepInEx", "Mod Testing", "Claude Code"],
        repo: "https://github.com/tmac1973/ModTestBridge",
      },
    ],
  },
];

/* Optional embedded GitHub Discussions forum via Giscus (zero backend).
   See README.md for the 2-minute setup steps. */
const GISCUS_CONFIG = {
  enabled: false,
  repo: "tmac1973/spronglehump_website",
  repoId: "",
  category: "General",
  categoryId: "",
};

const EXTERNAL_ICON = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 3a1 1 0 1 0 0 2h2.59l-6.3 6.29a1 1 0 1 0 1.42 1.42L15 6.41V9a1 1 0 1 0 2 0V4a1 1 0 0 0-1-1h-5ZM5 5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3a1 1 0 1 0-2 0v3H5V7h3a1 1 0 1 0 0-2H5Z"/></svg>`;
const GITHUB_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCard(project) {
  const titleUrl = project.liveUrl || project.repo;
  const tagsHtml = project.tags
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");

  const liveBtn = project.liveUrl
    ? `<a class="card-link card-link-live" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">
         ${EXTERNAL_ICON}
         <span>${escapeHtml(project.liveLabel || "Visit Site")}</span>
       </a>`
    : "";

  const repoBtn = `<a class="card-link card-link-repo" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">
      ${GITHUB_ICON}
      <span>GitHub</span>
    </a>`;

  return `
    <article class="project-card">
      <div class="card-top">
        <h3 class="card-title">
          <a href="${escapeHtml(titleUrl)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(project.name)}
          </a>
        </h3>
        <span class="lang-pill">${escapeHtml(project.language)}</span>
      </div>
      <p class="card-summary">${escapeHtml(project.description)}</p>
      <div class="card-tags">${tagsHtml}</div>
      <div class="card-links">
        ${liveBtn}
        ${repoBtn}
      </div>
    </article>
  `;
}

function renderSections(filter = "all") {
  const container = document.getElementById("project-sections");
  if (!container) return;

  const visibleSections =
    filter === "all" ? SECTIONS : SECTIONS.filter((s) => s.id === filter);

  container.innerHTML = visibleSections
    .map((section) => {
      const gridClass = section.featuredGrid
        ? "card-grid card-grid-featured"
        : "card-grid";

      return `
        <div id="section-${escapeHtml(section.id)}" class="category-block ${escapeHtml(section.theme)}">
          <div class="category-header">
            <div class="category-title-wrap">
              <span class="category-dot" aria-hidden="true"></span>
              <h3 class="category-title">${escapeHtml(section.title)}</h3>
            </div>
            <p class="category-desc">${escapeHtml(section.description)}</p>
          </div>
          <div class="${gridClass}">
            ${section.projects.map(renderCard).join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function updateCounts() {
  const total = SECTIONS.reduce((acc, s) => acc + s.projects.length, 0);
  const liveCount = SECTIONS.reduce(
    (acc, s) => acc + s.projects.filter((p) => Boolean(p.liveUrl)).length,
    0
  );

  const allBadge = document.querySelector('[data-count="all"]');
  if (allBadge) allBadge.textContent = String(total);

  const heroTotal = document.querySelector('[data-stat="total"]');
  if (heroTotal) heroTotal.textContent = String(total);

  const heroLive = document.querySelector('[data-stat="live"]');
  if (heroLive) heroLive.textContent = String(liveCount);

  SECTIONS.forEach((section) => {
    const badge = document.querySelector(`[data-count="${section.id}"]`);
    if (badge) badge.textContent = String(section.projects.length);
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderSections(filter);
    });
  });

  // If the user clicks the top nav "Web Apps" link while filtered elsewhere, show all so #section-apps exists
  const webAppsNav = document.querySelector('.site-nav a[href="#section-apps"]');
  if (webAppsNav) {
    webAppsNav.addEventListener("click", () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn && !allBtn.classList.contains("is-active")) {
        allBtn.click();
      }
    });
  }
}

function initGiscus() {
  if (!GISCUS_CONFIG.enabled || !GISCUS_CONFIG.repoId || !GISCUS_CONFIG.categoryId) {
    return;
  }
  const host = document.getElementById("giscus-container");
  if (!host) return;
  host.hidden = false;

  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.setAttribute("data-repo", GISCUS_CONFIG.repo);
  script.setAttribute("data-repo-id", GISCUS_CONFIG.repoId);
  script.setAttribute("data-category", GISCUS_CONFIG.category);
  script.setAttribute("data-category-id", GISCUS_CONFIG.categoryId);
  script.setAttribute("data-mapping", "pathname");
  script.setAttribute("data-strict", "0");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "top");
  script.setAttribute("data-theme", "transparent_dark");
  script.setAttribute("data-lang", "en");
  host.appendChild(script);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  renderSections("all");
  initFilters();
  initGiscus();
});
