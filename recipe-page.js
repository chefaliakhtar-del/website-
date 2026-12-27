const recipes = Array.isArray(window.RECIPES) ? window.RECIPES : [];
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");
const installMainAppBtn = document.getElementById("installMainAppBtn");

// PWA Service Worker & Install Prompt
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

let deferredMainInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredMainInstallPrompt = e;
  installMainAppBtn?.classList.remove("hidden");
});

installMainAppBtn?.addEventListener("click", async () => {
  if (!deferredMainInstallPrompt) return;
  deferredMainInstallPrompt.prompt();
  await deferredMainInstallPrompt.userChoice;
  deferredMainInstallPrompt = null;
  installMainAppBtn.classList.add("hidden");
});

window.addEventListener("appinstalled", () => {
  deferredMainInstallPrompt = null;
  installMainAppBtn?.classList.add("hidden");
});

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme toggle persistence
const savedTheme = localStorage.getItem("cnc-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.setAttribute("data-theme", "dark");
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("cnc-theme", nextTheme);
});

// Mobile menu toggle
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getYouTubeId(url) {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match) return match[1];
  }
  return /^[a-zA-Z0-9_-]{11}$/.test(trimmed) ? trimmed : null;
}

const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");
const heroContent = document.getElementById("recipeHeroContent");
const pageContent = document.getElementById("recipePageContent");
const pageNav = document.getElementById("recipePageNav");
const mobileShareBtn = document.getElementById("mobileShareBtn");

const recipePageHero = document.getElementById("recipePageHero");
const recipePageSection = document.querySelector(".recipe-page-section");

function getRecipeBgTheme(recipe) {
  const cat = String(recipe?.category || "").toLowerCase();
  const label = String(recipe?.categoryLabel || "").toLowerCase();
  if (cat.includes("south-indian") || label.includes("south indian")) {
    return "bg-theme-south-indian";
  }
  if (
    cat.includes("curry") ||
    cat.includes("curries") ||
    cat.includes("biryani") ||
    cat.includes("rice") ||
    cat.includes("dessert") ||
    label.includes("curry") ||
    label.includes("biryani") ||
    label.includes("rice")
  ) {
    return "bg-theme-curry";
  }
  if (
    cat.includes("kebab") ||
    cat.includes("starter") ||
    cat.includes("tandoor") ||
    cat.includes("snack") ||
    cat.includes("bread") ||
    label.includes("kebab") ||
    label.includes("starter") ||
    label.includes("tandoor")
  ) {
    return "bg-theme-tandoor";
  }
  if (
    cat.includes("ingredient") ||
    cat.includes("chutney") ||
    cat.includes("dal") ||
    cat.includes("salad") ||
    cat.includes("soup") ||
    label.includes("ingredient") ||
    label.includes("chutney")
  ) {
    return "bg-theme-spices";
  }
  return "bg-theme-curry";
}

function renderRecipePage(allRecipes) {
  if (!heroContent || !pageContent) return;
  heroContent.replaceChildren();
  pageContent.replaceChildren();
  if (pageNav) pageNav.replaceChildren();

  const index = allRecipes.findIndex((r) => r.id === recipeId);
  const recipe = index >= 0 ? allRecipes[index] : allRecipes[0];

  if (!recipe) {
    heroContent.append(el("h1", "", "Recipe not found"));
    const back = el("a", "btn btn-primary", "Go to All Recipes");
    back.href = "index.html#all-recipes";
    pageContent.append(el("p", "", "This recipe could not be found."), back);
    return;
  }

  const allThemes = [
    "bg-theme-curry",
    "bg-theme-tandoor",
    "bg-theme-spices",
    "bg-theme-south-indian",
    "bg-theme-feast",
  ];
  const allAccents = Array.from({ length: 10 }, (_, i) => `recipe-accent-${i}`);
  const currentIdx = index >= 0 ? index : 0;
  const bgTheme = allThemes[currentIdx % allThemes.length];
  const accentClass = allAccents[currentIdx % allAccents.length];

  if (recipePageHero) {
    recipePageHero.classList.remove(...allThemes, ...allAccents);
    recipePageHero.classList.add(bgTheme, accentClass);
  }
  if (recipePageSection) {
    recipePageSection.classList.remove(...allThemes, ...allAccents);
    recipePageSection.classList.add(bgTheme, accentClass);
  }
  pageContent.classList.remove(...allAccents);
  pageContent.classList.add(accentClass);

  document.title = `${recipe.title} — CURRYS 'N' CHUTNEY`;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && recipe.summary) {
    metaDesc.setAttribute("content", `${recipe.title} recipe (${recipe.categoryLabel || recipe.category}): ${recipe.summary}`);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${recipe.title} — CURRYS 'N' CHUTNEY`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && recipe.summary) ogDesc.setAttribute("content", recipe.summary);

  const toIsoDuration = (txt) => {
    const mins = parseInt(String(txt || "").replace(/\D+/g, ""), 10);
    return Number.isFinite(mins) && mins > 0 ? `PT${mins}M` : undefined;
  };
  let ldEl = document.getElementById("recipeSchemaLd");
  if (!ldEl) {
    ldEl = document.createElement("script");
    ldEl.type = "application/ld+json";
    ldEl.id = "recipeSchemaLd";
    document.head.append(ldEl);
  }
  ldEl.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.summary || "",
    author: {
      "@type": "Person",
      name: recipe.chefName || "Chef Ali Akhtar",
    },
    recipeCategory: recipe.categoryLabel || recipe.category,
    recipeYield: recipe.servings || "4",
    prepTime: toIsoDuration(recipe.prepTime),
    cookTime: toIsoDuration(recipe.cookTime),
    recipeIngredient: recipe.ingredients || [],
    recipeInstructions: (recipe.steps || []).map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      text: s,
    })),
  });

  const shareText = [
    `*${recipe.title}* — CURRYS 'N' CHUTNEY`,
    recipe.dayLabel || "",
    `Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Serves: ${recipe.servings}`,
    "",
    "Ingredients:",
    ...recipe.ingredients.map((i) => `• ${i}`),
    "",
    `Read full recipe: ${window.location.href}`,
  ].join("\n");
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  if (mobileShareBtn) {
    mobileShareBtn.href = shareUrl;
  }

  // Hero Header
  const badges = el("div", "modal-header-tags");
  badges.append(
    el("span", "eyebrow", recipe.dayLabel || recipe.categoryLabel),
    el("span", `diet ${recipe.diet}`, recipe.dietLabel || recipe.diet)
  );
  const title = el("h1", "recipe-page-title", recipe.title);
  const summary = el("p", "recipe-page-summary", recipe.summary);
  heroContent.append(badges, title);
  if (recipe.chefName) {
    const credit = el(
      "div",
      "recipe-hero-chef",
      `Contributed by ${recipe.chefName}${recipe.chefDesignation ? ` • ${recipe.chefDesignation}` : ""}${
        recipe.chefCity ? ` (${recipe.chefCity})` : ""
      }`
    );
    heroContent.append(credit);
  }
  heroContent.append(summary);

  // Main Recipe Card
  const stats = el("div", "modal-stats recipe-page-stats");
  [
    ["Prep Time", recipe.prepTime],
    ["Cook Time", recipe.cookTime],
    ["Serves", recipe.servings],
    ["Difficulty", recipe.difficulty],
  ].forEach(([k, v]) => {
    const box = el("div", "modal-stat");
    box.append(el("span", "", k), el("strong", "", v));
    stats.append(box);
  });

  const layout = el("div", "recipe-detail-grid");

  // Ingredients with interactive checkboxes & Serving Scaler (0.5x, 1x, 2x, 3x)
  const ingSec = el("div", "recipe-detail-box recipe-ing-panel");
  const ingHead = el("div", "detail-box-head");
  ingHead.append(
    el("h2", "", "Ingredients"),
    el("span", "detail-count-pill", `${recipe.ingredients.length} Items`)
  );
  ingSec.append(ingHead);

  const scalerWrap = el("div", "serving-scaler");
  scalerWrap.append(el("span", "scaler-label", "Scale:"));
  let activeScale = 1;
  const ingList = el("ul", "ing-check-list");

  function scaleNumberToken(token, factor) {
    if (factor === 1) return token;
    let num = 0;
    if (token.includes("/")) {
      const [a, b] = token.split("/").map(Number);
      if (!b) return token;
      num = a / b;
    } else {
      num = Number(token);
    }
    if (Number.isNaN(num) || num <= 0) return token;
    const scaled = Math.round(num * factor * 100) / 100;
    return Number.isInteger(scaled) ? String(scaled) : String(scaled).replace(/\.0+$/, "");
  }

  function formatIngredientForScale(rawText, factor) {
    if (factor === 1) return rawText;
    return rawText.replace(/^(\d+\/\d+|\d+(?:\.\d+)?)/, (m) => scaleNumberToken(m, factor));
  }

  function renderIngredientItems(factor) {
    const prevChecked = new Set(
      Array.from(ingList.querySelectorAll("input:checked")).map((cb) => cb.id)
    );
    ingList.replaceChildren();
    recipe.ingredients.forEach((item, i) => {
      const li = el("li");
      const label = el("label", "ing-check-label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = `ing-${i}`;
      cb.checked = prevChecked.has(cb.id);
      label.append(cb, el("span", "", formatIngredientForScale(item, factor)));
      li.append(label);
      ingList.append(li);
    });
  }

  [
    [0.5, "½×"],
    [1, "1×"],
    [2, "2×"],
    [3, "3×"],
  ].forEach(([val, lbl]) => {
    const sBtn = el("button", val === 1 ? "scaler-btn active" : "scaler-btn", lbl);
    sBtn.type = "button";
    sBtn.addEventListener("click", () => {
      activeScale = val;
      scalerWrap.querySelectorAll(".scaler-btn").forEach((b) => b.classList.remove("active"));
      sBtn.classList.add("active");
      renderIngredientItems(activeScale);
    });
    scalerWrap.append(sBtn);
  });

  ingSec.append(scalerWrap);
  ingSec.append(el("p", "ing-hint", "Tap items to tick them off as you cook."));
  renderIngredientItems(1);
  ingSec.append(ingList);

  // Method Steps as interactive step cards
  const stepSec = el("div", "recipe-detail-box recipe-method-panel");
  const stepHead = el("div", "detail-box-head");
  stepHead.append(
    el("h2", "", "Method"),
    el("span", "detail-count-pill", `${recipe.steps.length} Steps`)
  );
  stepSec.append(stepHead);
  stepSec.append(el("p", "ing-hint", "Tap a step to mark it done while cooking."));
  const stepList = el("ol", "recipe-steps-list");
  recipe.steps.forEach((step, i) => {
    const li = el("li", "step-card");
    const badge = el("span", "step-badge", `Step ${i + 1}`);
    const body = el("p", "step-text", step);
    li.append(badge, body);
    li.addEventListener("click", () => li.classList.toggle("done"));
    stepList.append(li);
  });
  stepSec.append(stepList);

  layout.append(ingSec, stepSec);
  pageContent.append(stats);

  // Embedded YouTube Recipe Video (plays directly on the same page)
  const videoId = getYouTubeId(recipe.youtubeUrl);
  if (videoId) {
    const videoSec = el("div", "recipe-video-section");
    videoSec.append(el("h2", "", "Watch Recipe Video"));
    const videoWrap = el("div", "recipe-video-wrap");
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    iframe.title = `${recipe.title} — Recipe Video`;
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    videoWrap.append(iframe);
    videoSec.append(videoWrap);
    pageContent.append(videoSec);
  }

  pageContent.append(layout);

  if (recipe.chefTip) {
    const tipBox = el("div", "chef-tip-box");
    tipBox.append(el("strong", "", "Chef's Secret Tip: "), document.createTextNode(recipe.chefTip));
    pageContent.append(tipBox);
  }

  const actions = el("div", "recipe-page-actions");
  const shareBtn = el("a", "btn btn-whatsapp", "Share Recipe on WhatsApp");
  shareBtn.href = shareUrl;
  shareBtn.target = "_blank";
  shareBtn.rel = "noopener noreferrer";

  const backBtn = el("a", "btn btn-ghost", "← All Recipes");
  backBtn.href = "index.html#all-recipes";

  const printBtn = el("button", "btn btn-ghost", "Print Recipe");
  printBtn.type = "button";
  printBtn.addEventListener("click", () => window.print());

  actions.append(shareBtn, printBtn, backBtn);
  pageContent.append(actions);

  // Previous / Next Recipe Navigation
  if (pageNav && allRecipes.length > 1) {
    const prev = allRecipes[currentIdx - 1];
    const next = allRecipes[currentIdx + 1];

    if (prev) {
      const a = el("a", "pager-card prev");
      a.href = `recipe.html?id=${encodeURIComponent(prev.id)}`;
      a.append(el("span", "", "← Previous Recipe"), el("strong", "", prev.title));
      pageNav.append(a);
    } else {
      pageNav.append(el("div"));
    }

    if (next) {
      const a = el("a", "pager-card next");
      a.href = `recipe.html?id=${encodeURIComponent(next.id)}`;
      a.append(el("span", "", "Next Recipe →"), el("strong", "", next.title));
      pageNav.append(a);
    }
  }
}

renderRecipePage(recipes);

if (window.loadAllRecipes) {
  window.loadAllRecipes().then((loaded) => {
    renderRecipePage(loaded);
  });
}
