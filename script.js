const WHATSAPP_NUMBER = "919444729786";
let recipes = Array.isArray(window.RECIPES) ? window.RECIPES : [];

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
const recipeCountEl = document.getElementById("recipeCount");
const featuredCard = document.getElementById("featuredRecipeCard");
const recipesGrid = document.getElementById("recipesGrid");
const allRecipesList = document.getElementById("allRecipesList");
const allRecipesCount = document.getElementById("allRecipesCount");
const recipeSearch = document.getElementById("recipeSearch");

// Footer year & count
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
if (recipeCountEl && recipes.length > 0) {
  recipeCountEl.textContent = String(recipes.length);
}

// Theme toggle with persistence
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

// Helper: Escape text safely
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Render Today's Featured Recipe in Hero
function renderFeaturedRecipe() {
  if (!featuredCard || recipes.length === 0) return;
  const latest = recipes[0];
  featuredCard.replaceChildren();

  const header = el("div", "special-header");
  header.append(
    el("span", "special-kicker", latest.dayLabel || "Today's Recipe"),
    el("span", `diet ${latest.diet}`, latest.dietLabel || latest.diet)
  );

  const title = el("h3", "", latest.title);
  const summary = el("p", "", latest.summary);
  const divider = el("div", "special-divider");

  const list = el("div", "special-list");
  [
    ["Prep Time", latest.prepTime],
    ["Cook Time", latest.cookTime],
    ["Difficulty", latest.difficulty],
  ].forEach(([label, value]) => {
    const row = el("div", "special-row");
    row.append(el("span", "", label), el("strong", "", value));
    list.append(row);
  });

  const btn = el("a", "btn btn-primary full-width", "Open Full Recipe Page");
  btn.href = `recipe.html?id=${encodeURIComponent(latest.id)}`;

  featuredCard.append(header, title, summary, divider, list, btn);
}

function isStarterRecipe(r) {
  const cat = String(r.category || "").toLowerCase();
  const label = String(r.categoryLabel || "").toLowerCase();
  return cat.includes("starter") || label.includes("starter");
}

function isKebabRecipe(r) {
  const hay = `${r.category || ""} ${r.categoryLabel || ""} ${r.title || ""}`.toLowerCase();
  return hay.includes("kebab") || hay.includes("kabab") || hay.includes("tikka");
}

function getRecipeThemeIndex(recipe, fallbackIdx = 0) {
  const idx = recipes.findIndex((r) => r.id === recipe.id);
  const resolved = idx >= 0 ? idx : fallbackIdx;
  return resolved % 10;
}

function buildRecipeCard(recipe, fallbackIdx = 0) {
  const card = el("article", "menu-card reveal visible");
  card.dataset.category = recipe.category;

  const themeIdx = getRecipeThemeIndex(recipe, fallbackIdx);
  const thumb = el("div", `menu-thumb thumb-theme-${themeIdx}`);
  thumb.append(el("span", "", recipe.categoryLabel || recipe.category));

  const info = el("div", "menu-info");
  const top = el("div", "menu-top");
  top.append(
    el("span", `diet ${recipe.diet}`, recipe.dietLabel || recipe.diet),
    el("strong", "price", recipe.cookTime)
  );

  const day = el("span", "recipe-day", recipe.dayLabel || "");
  const title = el("h3", "", recipe.title);
  const chefCredit = recipe.chefName
    ? el(
        "div",
        "chef-credit-pill",
        `By ${recipe.chefName}${recipe.chefDesignation ? ` • ${recipe.chefDesignation}` : ""}`
      )
    : null;
  const summary = el("p", "", recipe.summary);

  const meta = el("div", "recipe-meta-line");
  meta.append(
    el("span", "", `Prep: ${recipe.prepTime}`),
    el("span", "", `Serves: ${recipe.servings}`)
  );

  const readBtn = el("a", "btn btn-primary full-width read-more-btn", "Open Recipe Page");
  readBtn.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
  readBtn.addEventListener("click", (e) => e.stopPropagation());

  info.append(top, day, title);
  if (chefCredit) info.append(chefCredit);
  info.append(summary, meta, readBtn);
  card.append(thumb, info);
  card.addEventListener("click", () => {
    window.location.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
  });
  return card;
}

const recipesContainer = document.getElementById("recipesContainer");
const mainSectionBar = document.getElementById("mainSectionBar");
let activeSection = "all"; // all | veg | nonveg | starters | kebabs

function getSectionBaseRecipes() {
  if (activeSection === "veg") return recipes.filter((r) => r.diet === "veg");
  if (activeSection === "nonveg") return recipes.filter((r) => r.diet === "nonveg");
  if (activeSection === "starters") return recipes.filter(isStarterRecipe);
  if (activeSection === "kebabs") return recipes.filter(isKebabRecipe);
  if (activeSection === "all") return recipes;
  return recipes.filter((r) => {
    const cat = String(r.category || "").toLowerCase();
    const label = String(r.categoryLabel || "").toLowerCase();
    if (activeSection === "biryani-rice") {
      return cat === "biryani-rice" || cat === "rice" || label.includes("biryani") || label.includes("rice");
    }
    if (activeSection === "south-indian") {
      return cat === "south-indian" || label.includes("south indian");
    }
    if (activeSection === "ingredients") {
      return cat === "ingredients" || label.includes("ingredient");
    }
    return cat === activeSection || label.includes(activeSection.replace(/-/g, " "));
  });
}

function renderSplitDietGroups(container, items, vegHeading, nonVegHeading) {
  const vegItems = items.filter((r) => r.diet === "veg");
  const nonVegItems = items.filter((r) => r.diet === "nonveg");

  const appendGroup = (headingText, dietClass, list) => {
    const group = el("div", "diet-group-block");
    const heading = el("h3", `diet-group-heading ${dietClass}`, headingText);
    group.append(heading);
    if (list.length === 0) {
      group.append(el("p", "collection-empty", `No ${headingText} Added Yet.`));
    } else {
      const grid = el("div", "cards-grid three");
      list.forEach((r) => grid.append(buildRecipeCard(r)));
      group.append(grid);
    }
    container.append(group);
  };

  if (activeFilter === "all") {
    appendGroup(vegHeading, "veg", vegItems);
    appendGroup(nonVegHeading, "nonveg", nonVegItems);
  } else if (activeFilter === "veg") {
    appendGroup(vegHeading, "veg", vegItems);
  } else if (activeFilter === "nonveg") {
    appendGroup(nonVegHeading, "nonveg", nonVegItems);
  }
}

// Render Recipe Cards Grid (supports separate Veg & Non-Veg sections for Kebabs / Starters)
function renderRecipes(filter = "all") {
  if (!recipesContainer) return;
  recipesContainer.replaceChildren();

  const base = getSectionBaseRecipes();

  if (activeSection === "kebabs") {
    renderSplitDietGroups(recipesContainer, base, "Veg Kebabs", "Non-Veg Kebabs");
    return;
  }

  if (activeSection === "starters") {
    renderSplitDietGroups(recipesContainer, base, "Veg Starters", "Non-Veg Starters");
    return;
  }

  const filtered =
    filter === "all" ? base : base.filter((r) => r.category === filter);

  if (filtered.length === 0) {
    recipesContainer.append(
      el("div", "collection-empty-card", "No Recipes In This Section Yet. Add One From Admin Panel!")
    );
    return;
  }

  const grid = el("div", "cards-grid three");
  filtered.forEach((recipe) => grid.append(buildRecipeCard(recipe)));
  recipesContainer.append(grid);
}

// Recipe Modal
const modal = document.getElementById("recipeModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openRecipeModal(recipe) {
  if (!modal || !modalBody) return;
  modalBody.replaceChildren();

  const tags = el("div", "modal-header-tags");
  tags.append(
    el("span", "special-kicker", recipe.dayLabel || recipe.categoryLabel),
    el("span", `diet ${recipe.diet}`, recipe.dietLabel || recipe.diet)
  );

  const title = el("h2", "", recipe.title);
  title.id = "modalTitle";
  const summary = el("p", "modal-summary", recipe.summary);

  const stats = el("div", "modal-stats");
  [
    ["Prep", recipe.prepTime],
    ["Cook", recipe.cookTime],
    ["Serves", recipe.servings],
    ["Level", recipe.difficulty],
  ].forEach(([k, v]) => {
    const box = el("div", "modal-stat");
    box.append(el("span", "", k), el("strong", "", v));
    stats.append(box);
  });

  const ingSection = el("div", "modal-section");
  ingSection.append(el("h3", "", "Ingredients"));
  const ingList = el("ul", "modal-list");
  recipe.ingredients.forEach((item) => ingList.append(el("li", "", item)));
  ingSection.append(ingList);

  const stepSection = el("div", "modal-section");
  stepSection.append(el("h3", "", "Method"));
  const stepList = el("ol", "modal-steps");
  recipe.steps.forEach((step) => stepList.append(el("li", "", step)));
  stepSection.append(stepList);

  modalBody.append(tags, title, summary, stats, ingSection, stepSection);

  if (recipe.chefTip) {
    const tipBox = el("div", "chef-tip-box");
    const strong = el("strong", "", "Chef's Secret Tip: ");
    tipBox.append(strong, document.createTextNode(recipe.chefTip));
    modalBody.append(tipBox);
  }

  const shareText = [
    `*${recipe.title}* — CURRYS 'N' CHUTNEY`,
    recipe.dayLabel,
    `Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Serves: ${recipe.servings}`,
    "",
    "Ingredients:",
    ...recipe.ingredients.map((i) => `• ${i}`),
    "",
    `Chef's Tip: ${recipe.chefTip || ""}`,
  ].join("\n");

  const shareBtn = el("a", "btn btn-whatsapp full-width", "Share Recipe on WhatsApp");
  shareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  shareBtn.target = "_blank";
  shareBtn.rel = "noopener noreferrer";
  modalBody.append(shareBtn);

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose?.addEventListener("click", closeRecipeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeRecipeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeRecipeModal();
});

// Dynamic Sub-Category Filters (Vegetarian / Non-Vegetarian / Starters / Kebabs)
const categoryFilterBar = document.getElementById("categoryFilterBar");
let activeFilter = "all";

mainSectionBar?.querySelectorAll(".section-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeSection = tab.dataset.section || "all";
    activeFilter = "all";
    mainSectionBar.querySelectorAll(".section-tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
    });
    renderCategoryFilters();
    renderRecipes(activeFilter);
  });
});

function renderCategoryFilters() {
  if (!categoryFilterBar) return;
  categoryFilterBar.replaceChildren();

  const makeBtn = (key, label) => {
    const btn = el("button", key === activeFilter ? "filter-btn active" : "filter-btn", label);
    btn.type = "button";
    btn.dataset.filter = key;
    btn.addEventListener("click", () => {
      activeFilter = key;
      categoryFilterBar.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === key);
      });
      renderRecipes(activeFilter);
    });
    return btn;
  };

  if (activeSection === "kebabs") {
    categoryFilterBar.append(
      makeBtn("all", "All Kebabs"),
      makeBtn("veg", "Veg Kebabs"),
      makeBtn("nonveg", "Non-Veg Kebabs")
    );
    return;
  }

  if (activeSection === "starters") {
    categoryFilterBar.append(
      makeBtn("all", "All Starters"),
      makeBtn("veg", "Veg Starters"),
      makeBtn("nonveg", "Non-Veg Starters")
    );
    return;
  }

  const base = getSectionBaseRecipes();
  const seen = new Map();
  base.forEach((r) => {
    const key = r.category || "other";
    if (!seen.has(key)) {
      seen.set(key, r.categoryLabel || key);
    }
  });

  if (activeFilter !== "all" && !seen.has(activeFilter)) {
    activeFilter = "all";
  }

  const allLabel =
    activeSection === "veg"
      ? "All Veg"
      : activeSection === "nonveg"
      ? "All Non-Veg"
      : "All";
  categoryFilterBar.append(makeBtn("all", allLabel));
  const sortedEntries = Array.from(seen.entries()).sort(([a], [b]) => {
    if (a === "ingredients") return -1;
    if (b === "ingredients") return 1;
    return 0;
  });
  sortedEntries.forEach(([key, label]) => {
    categoryFilterBar.append(makeBtn(key, label));
  });
}

// Render Complete All Recipes Directory with Search
function renderAllRecipes(query = "") {
  if (!allRecipesList) return;
  allRecipesList.replaceChildren();

  const q = query.trim().toLowerCase();
  const matches = !q
    ? recipes
    : recipes.filter((r) => {
        const haystack = [
          r.title,
          r.categoryLabel,
          r.dietLabel,
          r.summary,
          r.dayLabel,
          ...(r.ingredients || []),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

  if (allRecipesCount) {
    allRecipesCount.textContent = `Showing ${matches.length} of ${recipes.length} recipes`;
  }

  if (matches.length === 0) {
    allRecipesList.append(
      el("div", "all-recipe-empty", "No matching recipes found. Try another keyword!")
    );
    return;
  }

  matches.forEach((recipe, idx) => {
    const themeIdx = getRecipeThemeIndex(recipe, idx);
    const row = el("article", `all-recipe-row recipe-accent-${themeIdx}`);

    const numTile = el(
      "div",
      `all-recipe-num thumb-theme-${themeIdx}`,
      String(idx + 1).padStart(2, "0")
    );

    const main = el("div", "all-recipe-main");
    const badges = el("div", "all-recipe-badges");
    badges.append(
      el("span", `diet ${recipe.diet}`, recipe.dietLabel || recipe.diet),
      el("span", "all-recipe-cat", recipe.categoryLabel || recipe.category),
      el("span", "all-recipe-date", recipe.dayLabel || "")
    );

    const title = el("h3", "", recipe.title);
    const chefCredit = recipe.chefName
      ? el(
          "div",
          "chef-credit-pill",
          `By ${recipe.chefName}${recipe.chefDesignation ? ` • ${recipe.chefDesignation}` : ""}`
        )
      : null;
    const snippet = recipe.summary ? el("p", "all-recipe-summary", recipe.summary) : null;
    const meta = el(
      "div",
      "all-recipe-meta",
      `Prep: ${recipe.prepTime}  •  Cook: ${recipe.cookTime}  •  Serves: ${recipe.servings}  •  ${recipe.difficulty}`
    );

    main.append(badges, title);
    if (chefCredit) main.append(chefCredit);
    if (snippet) main.append(snippet);
    main.append(meta);

    const viewBtn = el("a", "btn btn-primary btn-sm all-recipe-btn", "Open Recipe →");
    viewBtn.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
    viewBtn.addEventListener("click", (e) => e.stopPropagation());

    row.append(numTile, main, viewBtn);
    row.addEventListener("click", () => {
      window.location.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
    });
    allRecipesList.append(row);
  });
}

recipeSearch?.addEventListener("input", () => {
  renderAllRecipes(recipeSearch.value);
});

// Initial render (uses Firebase if configured, falls back to recipes.js)
renderFeaturedRecipe();
renderCategoryFilters();
renderRecipes(activeFilter);
renderAllRecipes("");

if (window.loadAllRecipes) {
  window.loadAllRecipes().then((loaded) => {
    recipes = loaded;
    if (recipeCountEl) {
      recipeCountEl.textContent = String(recipes.length);
    }
    renderFeaturedRecipe();
    renderCategoryFilters();
    renderRecipes(activeFilter);
    renderAllRecipes(recipeSearch?.value || "");
  });
}

// Scroll reveal animation
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// WhatsApp Recipe Request Form
const requestForm = document.getElementById("requestForm");
const reqName = document.getElementById("reqName");
const reqCategory = document.getElementById("reqCategory");
const reqDish = document.getElementById("reqDish");
const reqNotes = document.getElementById("reqNotes");
const nameError = document.getElementById("nameError");
const dishError = document.getElementById("dishError");
const formStatus = document.getElementById("formStatus");

requestForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;
  nameError.textContent = "";
  dishError.textContent = "";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const name = reqName.value.trim();
  const category = reqCategory.value;
  const dish = reqDish.value.trim();
  const notes = reqNotes.value.trim();

  if (name.length < 2) {
    nameError.textContent = "Please enter your name.";
    valid = false;
  }

  if (dish.length < 2) {
    dishError.textContent = "Please enter the dish name.";
    valid = false;
  }

  if (!valid) return;

  const lines = [
    "Hello CURRYS 'N' CHUTNEY! I would like to request a recipe.",
    `Name: ${name}`,
    `Category: ${category}`,
    `Dish: ${dish}`,
  ];
  if (notes) {
    lines.push(`Note: ${notes}`);
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  const fallbackLink = document.createElement("a");
  fallbackLink.href = whatsappUrl;
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener noreferrer";
  fallbackLink.style.textDecoration = "underline";
  fallbackLink.textContent = "tap here to send on WhatsApp";

  formStatus.append(`Opening WhatsApp for ${name}... If it didn't open, `, fallbackLink, ".");
  formStatus.classList.add("success");
});

// Restaurant & Kitchen Consulting WhatsApp Form
const consultingForm = document.getElementById("consultingForm");
const conName = document.getElementById("conName");
const conBusiness = document.getElementById("conBusiness");
const conCity = document.getElementById("conCity");
const conService = document.getElementById("conService");
const conMessage = document.getElementById("conMessage");
const conNameError = document.getElementById("conNameError");
const conCityError = document.getElementById("conCityError");
const conMsgError = document.getElementById("conMsgError");
const conStatus = document.getElementById("conStatus");

consultingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;
  conNameError.textContent = "";
  conCityError.textContent = "";
  conMsgError.textContent = "";
  conStatus.textContent = "";
  conStatus.className = "form-status";

  const name = conName.value.trim();
  const business = conBusiness.value.trim();
  const city = conCity.value.trim();
  const service = conService.value;
  const message = conMessage.value.trim();

  if (name.length < 2) {
    conNameError.textContent = "Please enter your name.";
    valid = false;
  }
  if (city.length < 2) {
    conCityError.textContent = "Please enter your city.";
    valid = false;
  }
  if (message.length < 8) {
    conMsgError.textContent = "Please share brief details about your project.";
    valid = false;
  }

  if (!valid) return;

  const lines = [
    "Hello Chef Ali Akhtar! I am interested in Restaurant / Kitchen Consulting.",
    `Name: ${name}`,
    business ? `Restaurant / Business: ${business}` : null,
    `City: ${city}`,
    `Service: ${service}`,
    `Details: ${message}`,
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  const fallbackLink = document.createElement("a");
  fallbackLink.href = whatsappUrl;
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener noreferrer";
  fallbackLink.style.textDecoration = "underline";
  fallbackLink.textContent = "tap here to message on WhatsApp";

  conStatus.append(`Opening WhatsApp for ${name}... If it didn't open, `, fallbackLink, ".");
  conStatus.classList.add("success");
});

// Hero 4-Clip Auto-Cycling Culinary Motion Reel
const heroSlides = document.querySelectorAll("#heroReelBg .hero-reel-slide");
const heroChips = document.querySelectorAll("#heroReelBar .reel-chip");
if (heroSlides.length > 1) {
  let currentSlide = 0;
  const showHeroSlide = (idx) => {
    currentSlide = idx % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    heroChips.forEach((c, i) => c.classList.toggle("active", i === currentSlide));
  };

  let reelTimer = setInterval(() => showHeroSlide(currentSlide + 1), 4500);

  heroChips.forEach((chip, i) => {
    chip.addEventListener("click", () => {
      showHeroSlide(i);
      clearInterval(reelTimer);
      reelTimer = setInterval(() => showHeroSlide(currentSlide + 1), 4500);
    });
  });
}
