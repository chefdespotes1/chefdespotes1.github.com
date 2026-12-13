const SITE_CONFIG = window.PMF_SITE_CONFIG || {
  repositoryRoot: "../",
  repositorySource: ""
};
const ROOT_URL = new URL(SITE_CONFIG.repositoryRoot, window.location.href);

const PAGES = [
  {
    id: "overview",
    source: "README.md",
    title: { en: "Project Memory Framework", fr: "Project Memory Framework" },
    lead: {
      en: "A compact, evidence-backed memory layer for coding agents working in large repositories.",
      fr: "Une mémoire compacte et vérifiable pour les agents de programmation qui travaillent sur de grands dépôts."
    },
    navTitle: { en: "Overview", fr: "Présentation" },
    skipLead: true
  },
  {
    id: "schema",
    source: "docs/memory-schema.md",
    title: { en: "Memory schema", fr: "Schéma de mémoire" },
    lead: {
      en: "A small, layered contract for facts, evidence, indexes, and freshness.",
      fr: "Un contrat en couches pour organiser les faits, les preuves, les index et leur fraîcheur."
    },
    navTitle: { en: "Memory schema", fr: "Schéma de mémoire" }
  },
  {
    id: "workflow",
    source: "docs/maintenance-workflow.md",
    title: { en: "Maintenance workflow", fr: "Flux de maintenance" },
    lead: {
      en: "Use memory to route each task, verify only what matters, and update the smallest affected area.",
      fr: "Utilisez la mémoire pour orienter chaque tâche, vérifier l’essentiel et ne mettre à jour que les éléments concernés."
    },
    navTitle: { en: "Maintenance workflow", fr: "Flux de maintenance" }
  },
  {
    id: "scaling",
    source: "docs/scaling.md",
    title: { en: "Scaling and limits", fr: "Montée en charge et limites" },
    lead: {
      en: "How the Markdown framework can help at different repository sizes, and where manual work remains.",
      fr: "Comment ce framework Markdown accompagne différentes tailles de dépôts, et où le travail manuel reste nécessaire."
    },
    navTitle: { en: "Scaling", fr: "Montée en charge" }
  },
  {
    id: "evaluation",
    source: "docs/evaluation.md",
    title: { en: "Token-reduction evaluation", fr: "Évaluer la réduction de tokens" },
    lead: {
      en: "A repeatable comparison method for testing token savings without weakening task correctness.",
      fr: "Une méthode de comparaison reproductible pour mesurer les économies sans sacrifier la justesse."
    },
    navTitle: { en: "Evaluation", fr: "Évaluation" }
  },
  {
    id: "setup",
    source: "docs/agent-setup.md",
    title: { en: "Agent setup", fr: "Configurer les agents" },
    lead: {
      en: "Adopt the memory workflow in an existing repository without overwriting local conventions.",
      fr: "Adoptez ce flux mémoire dans un dépôt existant sans écraser ses conventions."
    },
    navTitle: { en: "Agent setup", fr: "Configuration des agents" }
  }
];

const UI = {
  en: {
    searchLabel: "Search documentation",
    searchPlaceholder: "Search the docs",
    navigationLabel: "Documentation navigation",
    languageLabel: "Choose language",
    browseDocs: "Browse documentation",
    onThisSite: "On this site",
    sourceNote: "Source code remains the source of truth. Memory is a compact cache.",
    startReading: "Start reading",
    copyLink: "Copy page link",
    copied: "Link copied",
    copyFailed: "Copy unavailable",
    onThisPage: "On this page",
    previousPage: "Previous",
    nextPage: "Next",
    footerNote: "Documentation in English and French",
    noResults: "No matching pages",
    readPage: "Read page",
    overview: "Overview",
    guides: "Guides",
    loading: "Loading documentation…",
    loadError: "This page could not be loaded. Open it from the project repository or try again.",
    metaDescription: "Read the Project Memory Framework documentation in English or French."
  },
  fr: {
    searchLabel: "Rechercher dans la documentation",
    searchPlaceholder: "Rechercher dans la doc",
    navigationLabel: "Navigation de la documentation",
    languageLabel: "Choisir la langue",
    browseDocs: "Parcourir la documentation",
    onThisSite: "Dans ce site",
    sourceNote: "Le code reste la source de vérité. La mémoire est un cache compact.",
    startReading: "Commencer la lecture",
    copyLink: "Copier le lien",
    copied: "Lien copié",
    copyFailed: "Copie indisponible",
    onThisPage: "Sur cette page",
    previousPage: "Précédent",
    nextPage: "Suivant",
    footerNote: "Documentation en anglais et en français",
    noResults: "Aucune page correspondante",
    readPage: "Lire la page",
    overview: "Présentation",
    guides: "Guides",
    loading: "Chargement de la documentation…",
    loadError: "Impossible de charger cette page. Ouvrez-la depuis le dépôt du projet ou réessayez.",
    metaDescription: "Consultez la documentation du Project Memory Framework en anglais ou en français."
  }
};

const contentCache = new Map();
let language = getInitialLanguage();
let activePage = "overview";
let copyResetTimer;
let searchGeneration = 0;

const elements = {
  pageTitle: document.getElementById("page-title"),
  pageLead: document.getElementById("page-lead"),
  body: document.getElementById("document-body"),
  primaryAction: document.getElementById("primary-action"),
  copyLink: document.getElementById("copy-link"),
  toc: document.getElementById("table-of-contents"),
  nav: document.getElementById("doc-nav"),
  mobileNav: document.getElementById("mobile-doc-nav"),
  previous: document.getElementById("previous-page"),
  next: document.getElementById("next-page"),
  search: document.getElementById("search-input"),
  searchResults: document.getElementById("search-results")
};

function getInitialLanguage() {
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  if (queryLanguage === "en" || queryLanguage === "fr") return queryLanguage;
  try {
    const stored = window.localStorage.getItem("pmf-language");
    if (stored === "en" || stored === "fr") return stored;
  } catch {
    // Language selection still works for browsers that restrict local storage.
  }
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return browserLanguages.some((locale) => locale.toLowerCase().startsWith("fr")) ? "fr" : "en";
}

function getPageFromHash() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const id = params.get("doc");
  return PAGES.some((page) => page.id === id) ? id : "overview";
}

function translateInterface() {
  document.documentElement.lang = language;
  const title = activePage === "overview" ? "Documentation" : pageById(activePage).title[language];
  document.title = `${title} — Project Memory Framework`;
  document.querySelector('meta[name="description"]').content = UI[language].metaDescription;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (UI[language][key]) node.textContent = UI[language][key];
  });
  elements.search.placeholder = UI[language].searchPlaceholder;
  document.querySelector(".language-switch").setAttribute("aria-label", UI[language].languageLabel);
  document.querySelector(".sidebar").setAttribute("aria-label", UI[language].navigationLabel);
  document.querySelector(".mobile-nav").setAttribute("aria-label", UI[language].navigationLabel);
  document.querySelector(".contents-rail").setAttribute("aria-label", UI[language].onThisPage);
  document.querySelector(".page-pagination").setAttribute("aria-label", UI[language].navigationLabel);
  document.getElementById("license-link").href = new URL("LICENSE", ROOT_URL).href;
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
  const shortcut = isApple ? "⌘ K" : "Ctrl K";
  document.querySelector(".search-box kbd").textContent = shortcut;
}

function pageById(id) {
  return PAGES.find((page) => page.id === id) || PAGES[0];
}

function renderNavigation() {
  const buildLinks = (container) => {
    container.replaceChildren();
    PAGES.forEach((page) => {
      const link = document.createElement("a");
      link.className = "doc-nav-link";
      link.href = `#doc=${encodeURIComponent(page.id)}`;
      link.textContent = page.navTitle[language];
      link.dataset.page = page.id;
      if (page.id === activePage) link.setAttribute("aria-current", "page");
      link.addEventListener("click", () => {
        const details = link.closest("details");
        if (details) details.open = false;
      });
      container.append(link);
    });
  };
  buildLinks(elements.nav);
  buildLinks(elements.mobileNav);
}

function getMarkdown(page) {
  const cacheKey = `${language}:${page.id}`;
  if (contentCache.has(cacheKey)) return contentCache.get(cacheKey);

  const request = language === "fr"
    ? Promise.resolve(window.FRENCH_DOCS[page.id])
    : fetch(new URL(page.source, SITE_CONFIG.markdownSource || ROOT_URL)).then((response) => {
        if (!response.ok) throw new Error(`Could not load ${page.source}: ${response.status}`);
        return response.text();
      });
  contentCache.set(cacheKey, request);
  return request;
}

function splitLead(markdown, page) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const titleIndex = lines.findIndex((line) => /^#\s+/.test(line));
  if (titleIndex >= 0) lines.splice(titleIndex, 1);
  if (page.skipLead) {
    while (lines.length && !lines[0].trim()) lines.shift();
    if (lines[0] && !/^(#{1,6}\s|>|```|\||[-*]\s|\d+\.\s)/.test(lines[0])) {
      while (lines.length && lines[0].trim()) lines.shift();
    }
  }
  return lines.join("\n").trim();
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function resolveMarkdownLink(page, target) {
  if (/^(https?:|mailto:)/i.test(target)) return target;
  const resolved = new URL(target, new URL(page.source, ROOT_URL));
  if (resolved.origin !== window.location.origin) return "#";
  const match = PAGES.find((candidate) => {
    const candidateUrl = new URL(candidate.source, ROOT_URL);
    return candidateUrl.pathname === resolved.pathname;
  });
  if (match) {
    const section = resolved.hash ? `&section=${encodeURIComponent(decodeURIComponent(resolved.hash.slice(1)))}` : "";
    return `#doc=${encodeURIComponent(match.id)}${section}`;
  }
  if (SITE_CONFIG.repositorySource) {
    const repositoryRootPath = new URL("./", ROOT_URL).pathname;
    if (!resolved.pathname.startsWith(repositoryRootPath)) return "#";
    const relativePath = resolved.pathname.slice(repositoryRootPath.length);
    const sourceUrl = new URL(relativePath, SITE_CONFIG.repositorySource);
    sourceUrl.search = resolved.search;
    sourceUrl.hash = resolved.hash;
    return sourceUrl.href;
  }
  return resolved.href;
}

function renderInline(text, page) {
  let html = escapeHtml(text);
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, target) => {
    const href = escapeHtml(resolveMarkdownLink(page, target));
    const external = /^https?:/i.test(target);
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;
  });
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return html;
}

function isTableSeparator(line) {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes("-");
}

function tableCells(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function isBlockStart(lines, index) {
  const line = lines[index];
  return !line.trim()
    || /^#{1,6}\s/.test(line)
    || /^```/.test(line)
    || /^>\s?/.test(line)
    || /^\s*([-*]\s|\d+\.\s)/.test(line)
    || /^---+\s*$/.test(line)
    || (line.includes("|") && isTableSeparator(lines[index + 1] || ""));
}

function renderMarkdown(markdown, page) {
  const lines = markdown.split("\n");
  const output = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const fence = line.match(/^```\s*([\w-]*)/);
    if (fence) {
      index += 1;
      const codeLines = [];
      while (index < lines.length && !/^```\s*$/.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const languageClass = fence[1] ? ` class="language-${escapeHtml(fence[1])}"` : "";
      output.push(`<pre><code${languageClass}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2];
      output.push(`<h${level} id="${slugify(title)}">${renderInline(title, page)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      output.push("<hr>");
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      output.push(`<blockquote><p>${renderInline(quote.join(" "), page)}</p></blockquote>`);
      continue;
    }

    if (line.includes("|") && isTableSeparator(lines[index + 1] || "")) {
      const header = tableCells(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes("|")) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      const headHtml = header.map((cell) => `<th scope="col">${renderInline(cell, page)}</th>`).join("");
      const rowHtml = rows.map((row) => {
        const cells = header.map((_cell, cellIndex) => `<td>${renderInline(row[cellIndex] || "", page)}</td>`).join("");
        return `<tr>${cells}</tr>`;
      }).join("");
      output.push(`<div class="table-wrap"><table><thead><tr>${headHtml}</tr></thead><tbody>${rowHtml}</tbody></table></div>`);
      continue;
    }

    const listMatch = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[1]);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (index < lines.length) {
        const item = lines[index].match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        const task = item[2].match(/^\[([ xX])\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === "x" ? " checked" : "";
          items.push(`<li class="task-item"><input type="checkbox" disabled${checked}><span>${renderInline(task[2], page)}</span></li>`);
        } else {
          items.push(`<li>${renderInline(item[2], page)}</li>`);
        }
        index += 1;
      }
      output.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    const paragraph = [line.trim()];
    index += 1;
    while (index < lines.length && !isBlockStart(lines, index)) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    output.push(`<p>${renderInline(paragraph.join(" "), page)}</p>`);
  }

  return output.join("\n");
}

function renderToc() {
  const headings = [...elements.body.querySelectorAll("h2, h3")];
  elements.toc.replaceChildren();
  headings.forEach((heading) => {
    const link = document.createElement("a");
    link.className = "toc-link";
    link.href = `#${heading.id}`;
    link.dataset.level = heading.tagName === "H3" ? "3" : "2";
    link.textContent = heading.textContent;
    elements.toc.append(link);
  });
}

function updatePagination() {
  const index = PAGES.findIndex((page) => page.id === activePage);
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];
  elements.previous.hidden = !previous;
  if (previous) {
    elements.previous.href = `#doc=${previous.id}`;
    elements.previous.querySelector(".pagination-title").textContent = previous.navTitle[language];
  }
  elements.next.hidden = !next;
  if (next) {
    elements.next.href = `#doc=${next.id}`;
    elements.next.querySelector(".pagination-title").textContent = next.navTitle[language];
  }
}

async function renderPage(id = getPageFromHash()) {
  const pageChanged = activePage !== id;
  activePage = id;
  const page = pageById(id);
  translateInterface();
  renderNavigation();
  elements.pageTitle.textContent = page.title[language];
  elements.pageLead.textContent = page.lead[language];
  elements.primaryAction.hidden = page.id !== "overview";
  elements.primaryAction.href = `#doc=${PAGES[1].id}`;
  elements.body.innerHTML = `<p>${escapeHtml(UI[language].loading)}</p>`;
  elements.toc.replaceChildren();
  updatePagination();
  if (pageChanged) window.scrollTo(0, 0);

  try {
    const markdown = await getMarkdown(page);
    const body = splitLead(markdown, page);
    elements.body.innerHTML = renderMarkdown(body, page);
    renderToc();
    const routeParams = new URLSearchParams(window.location.hash.slice(1));
    if (routeParams.has("section")) {
      const section = routeParams.get("section");
      document.getElementById(section)?.scrollIntoView();
    }
  } catch (error) {
    console.error(error);
    elements.body.innerHTML = `<p>${escapeHtml(UI[language].loadError)}</p>`;
  }
}

function stripMarkdown(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function searchDocumentation(query) {
  const generation = ++searchGeneration;
  const normalized = query.trim().toLocaleLowerCase(language);
  elements.searchResults.replaceChildren();
  if (!normalized) {
    elements.searchResults.hidden = true;
    return;
  }

  const pages = await Promise.all(PAGES.map(async (page) => ({
    page,
    text: stripMarkdown(await getMarkdown(page))
  })));
  if (generation !== searchGeneration) return;
  const matches = pages.map(({ page, text }) => {
    const title = page.title[language];
    const haystack = `${title} ${text}`.toLocaleLowerCase(language);
    const index = haystack.indexOf(normalized);
    if (index < 0) return null;
    const start = Math.max(0, index - 55);
    const snippet = text.slice(start, Math.min(text.length, index + normalized.length + 100));
    return { page, snippet: `${start ? "…" : ""}${snippet}${start + snippet.length < text.length ? "…" : ""}` };
  }).filter(Boolean).slice(0, 7);

  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = UI[language].noResults;
    elements.searchResults.append(empty);
  } else {
    matches.forEach(({ page, snippet }) => {
      const result = document.createElement("a");
      result.className = "search-result";
      result.href = `#doc=${page.id}`;
      const title = document.createElement("strong");
      const excerpt = document.createElement("span");
      title.textContent = page.navTitle[language];
      excerpt.textContent = snippet;
      result.append(title, excerpt);
      result.addEventListener("click", () => {
        elements.searchResults.hidden = true;
        elements.search.value = "";
      });
      elements.searchResults.append(result);
    });
  }
  elements.searchResults.hidden = false;
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    searchGeneration += 1;
    elements.searchResults.hidden = true;
    try {
      window.localStorage.setItem("pmf-language", language);
    } catch {
      // The URL remains the fallback when local storage is unavailable.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    window.history.replaceState(null, "", url);
    contentCache.clear();
    renderPage(activePage);
    if (elements.search.value.trim()) searchDocumentation(elements.search.value);
  });
});

elements.search.addEventListener("input", () => searchDocumentation(elements.search.value));
elements.search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    elements.searchResults.hidden = true;
    elements.search.blur();
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) elements.searchResults.hidden = true;
});
window.addEventListener("hashchange", () => {
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (!params.has("doc")) return;
  const page = getPageFromHash();
  if (page !== activePage || params.has("section")) renderPage(page);
});

elements.copyLink.addEventListener("click", async () => {
  const originalText = UI[language].copyLink;
  try {
    await navigator.clipboard.writeText(window.location.href);
    elements.copyLink.textContent = UI[language].copied;
  } catch {
    elements.copyLink.textContent = UI[language].copyFailed;
  }
  window.clearTimeout(copyResetTimer);
  copyResetTimer = window.setTimeout(() => {
    elements.copyLink.textContent = originalText;
  }, 1800);
});

translateInterface();
renderPage();
