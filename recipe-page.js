const recipes = Array.isArray(window.RECIPES) ? window.RECIPES : [];
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");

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

const params = new URLSearchParams(window.location.search);
const recipeId = params.get("id");
const index = recipes.findIndex((r) => r.id === recipeId);
const recipe = index >= 0 ? recipes[index] : recipes[0];

const heroContent = document.getElementById("recipeHeroContent");
const pageContent = document.getElementById("recipePageContent");
const pageNav = document.getElementById("recipePageNav");
const mobileShareBtn = document.getElementById("mobileShareBtn");

if (!recipe) {
  if (heroContent) {
    heroContent.append(el("h1", "", "Recipe not found"));
  }
  if (pageContent) {
    const back = el("a", "btn btn-primary", "Go to All Recipes");
    back.href = "index.html#all-recipes";
    pageContent.append(el("p", "", "This recipe could not be found."), back);
  }
} else {
  const currentIdx = index >= 0 ? index : 0;
  document.title = `${recipe.title} — CURRYS 'N' CHUTNEY`;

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
  if (heroContent) {
    const badges = el("div", "modal-header-tags");
    badges.append(
      el("span", "eyebrow", recipe.dayLabel || recipe.categoryLabel),
      el("span", `diet ${recipe.diet}`, recipe.dietLabel || recipe.diet)
    );
    const title = el("h1", "recipe-page-title", recipe.title);
    const summary = el("p", "recipe-page-summary", recipe.summary);
    heroContent.append(badges, title, summary);
  }

  // Main Recipe Card
  if (pageContent) {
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

    // Ingredients with interactive checkboxes
    const ingSec = el("div", "recipe-detail-box");
    ingSec.append(el("h2", "", "Ingredients"));
    const ingHint = el("p", "ing-hint", "Tap items to tick them off as you cook.");
    ingSec.append(ingHint);
    const ingList = el("ul", "ing-check-list");
    recipe.ingredients.forEach((item, i) => {
      const li = el("li");
      const label = el("label", "ing-check-label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = `ing-${i}`;
      label.append(cb, el("span", "", item));
      li.append(label);
      ingList.append(li);
    });
    ingSec.append(ingList);

    // Method Steps
    const stepSec = el("div", "recipe-detail-box");
    stepSec.append(el("h2", "", "Method"));
    const stepList = el("ol", "recipe-steps-list");
    recipe.steps.forEach((step) => {
      stepList.append(el("li", "", step));
    });
    stepSec.append(stepList);

    layout.append(ingSec, stepSec);
    pageContent.append(stats, layout);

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
  }

  // Previous / Next Recipe Navigation
  if (pageNav && recipes.length > 1) {
    const prev = recipes[currentIdx - 1];
    const next = recipes[currentIdx + 1];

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
