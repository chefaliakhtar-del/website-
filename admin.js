const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("cnc-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.setAttribute("data-theme", "dark");
}
themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("cnc-theme", next);
});

const setupNotice = document.getElementById("setupNotice");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const logoutBtn = document.getElementById("logoutBtn");
const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");
const recipeForm = document.getElementById("recipeForm");
const recipeStatus = document.getElementById("recipeStatus");
const formHeading = document.getElementById("formHeading");
const saveRecipeBtn = document.getElementById("saveRecipeBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const editingIdInput = document.getElementById("editingId");
const adminRecipeList = document.getElementById("adminRecipeList");
const adminRecipeCount = document.getElementById("adminRecipeCount");
const pendingSubmissionsList = document.getElementById("pendingSubmissionsList");
const pendingCount = document.getElementById("pendingCount");
const adminChefsList = document.getElementById("adminChefsList");
const adminChefCount = document.getElementById("adminChefCount");
const installAppBtn = document.getElementById("installAppBtn");
const bulkJsonInput = document.getElementById("bulkJsonInput");
const bulkLoadFormBtn = document.getElementById("bulkLoadFormBtn");
const bulkUploadBtn = document.getElementById("bulkUploadBtn");
const bulkClearBtn = document.getElementById("bulkClearBtn");
const bulkStatus = document.getElementById("bulkStatus");

// PWA Service Worker & Install Prompt
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("admin-sw.js").catch(() => {});
  });
}

let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installAppBtn?.classList.remove("hidden");
});

installAppBtn?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installAppBtn.classList.add("hidden");
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installAppBtn?.classList.add("hidden");
});

const rCategorySelect = document.getElementById("rCategory");
const customCategoryField = document.getElementById("customCategoryField");
const rCustomCategory = document.getElementById("rCustomCategory");

const CATEGORY_MAP = {
  curries: { label: "Curries", thumb: "thumb-kebab" },
  "biryani-rice": { label: "Biryani & Rice", thumb: "thumb-rice" },
  "south-indian": { label: "South Indian Food", thumb: "thumb-dal" },
  rice: { label: "Breads & Rice", thumb: "thumb-rice" },
  chutneys: { label: "Chutneys", thumb: "thumb-dal" },
  ingredients: { label: "Ingredients", thumb: "thumb-curry" },
  starters: { label: "Starters", thumb: "thumb-starter" },
  kebabs: { label: "Kebabs", thumb: "thumb-kebab" },
  breads: { label: "Breads & Roti", thumb: "thumb-rice" },
  dal: { label: "Dal & Lentils", thumb: "thumb-dal" },
  tandoor: { label: "Tandoor", thumb: "thumb-starter" },
  snacks: { label: "Snacks & Street Food", thumb: "thumb-starter" },
  soups: { label: "Soups", thumb: "thumb-curry" },
  salads: { label: "Salads", thumb: "thumb-dal" },
  desserts: { label: "Desserts & Sweets", thumb: "thumb-dessert" },
  drinks: { label: "Drinks & Chai", thumb: "thumb-dessert" },
};

const THUMB_CLASSES = [
  "thumb-kebab",
  "thumb-curry",
  "thumb-dal",
  "thumb-starter",
  "thumb-rice",
  "thumb-dessert",
];

function getCategoryInfo(key, customLabel = "") {
  if (CATEGORY_MAP[key]) {
    return { category: key, label: customLabel || CATEGORY_MAP[key].label, thumb: CATEGORY_MAP[key].thumb };
  }
  const slug = slugify(customLabel || key) || "other";
  const label =
    customLabel ||
    String(key || "Other")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  const thumb = THUMB_CLASSES[slug.length % THUMB_CLASSES.length];
  return { category: slug, label, thumb };
}

rCategorySelect?.addEventListener("change", () => {
  const isCustom = rCategorySelect.value === "__custom__";
  customCategoryField?.classList.toggle("hidden", !isCustom);
  if (isCustom) rCustomCategory?.focus();
});

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function setStatus(el, msg, type = "") {
  if (!el) return;
  el.textContent = msg;
  el.className = type ? `form-status ${type}` : "form-status";
}

function todayLabel() {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function resetRecipeForm() {
  recipeForm.reset();
  editingIdInput.value = "";
  formHeading.textContent = "Add New Recipe";
  saveRecipeBtn.textContent = "Publish Recipe";
  cancelEditBtn.classList.add("hidden");
  customCategoryField?.classList.add("hidden");
  if (rCustomCategory) rCustomCategory.value = "";
  document.getElementById("rDate").value = todayLabel();
}

function fillFormForEdit(recipe) {
  editingIdInput.value = recipe.id;
  document.getElementById("rTitle").value = recipe.title || "";
  const catVal = recipe.category || "curries";
  const hasOption = Array.from(rCategorySelect.options).some(
    (opt) => opt.value === catVal && opt.value !== "__custom__"
  );
  if (hasOption) {
    rCategorySelect.value = catVal;
    customCategoryField?.classList.add("hidden");
    if (rCustomCategory) rCustomCategory.value = "";
  } else {
    rCategorySelect.value = "__custom__";
    customCategoryField?.classList.remove("hidden");
    if (rCustomCategory) rCustomCategory.value = recipe.categoryLabel || catVal;
  }
  document.getElementById("rDiet").value = recipe.diet || "nonveg";
  document.getElementById("rPrep").value = recipe.prepTime || "";
  document.getElementById("rCook").value = recipe.cookTime || "";
  document.getElementById("rServings").value = recipe.servings || "";
  document.getElementById("rDifficulty").value = recipe.difficulty || "Medium";
  document.getElementById("rDate").value = recipe.dayLabel || todayLabel();
  document.getElementById("rYoutube").value = recipe.youtubeUrl || "";
  document.getElementById("rSummary").value = recipe.summary || "";
  document.getElementById("rIngredients").value = (recipe.ingredients || []).join("\n");
  document.getElementById("rSteps").value = (recipe.steps || []).join("\n");
  document.getElementById("rTip").value = recipe.chefTip || "";

  formHeading.textContent = `Edit: ${recipe.title}`;
  saveRecipeBtn.textContent = "Update Recipe";
  cancelEditBtn.classList.remove("hidden");
  setStatus(recipeStatus, "");
  recipeForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

if (!window.isFirebaseConfigured || !window.isFirebaseConfigured()) {
  setupNotice.classList.remove("hidden");
} else {
  const [
    { initializeApp, getApps },
    { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut },
    { getFirestore, collection, getDocs, getDoc, doc, setDoc, deleteDoc, query, orderBy },
  ] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
  ]);

  const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_CONFIG);
  const auth = getAuth(app);
  const db = getFirestore(app);

  async function refreshList() {
    adminRecipeList.replaceChildren();
    const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    adminRecipeCount.textContent = String(snap.size);

    if (snap.empty) {
      const empty = document.createElement("p");
      empty.className = "admin-muted";
      empty.textContent = "No recipes published yet. Add your first recipe using the form!";
      adminRecipeList.append(empty);
      return;
    }

    snap.docs.forEach((docSnap) => {
      const r = { ...docSnap.data(), id: docSnap.id };
      const row = document.createElement("div");
      row.className = "admin-recipe-item";

      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = r.title;
      const meta = document.createElement("span");
      meta.textContent = `${r.categoryLabel || r.category} • ${r.dayLabel || ""}`;
      info.append(title, meta);

      const btns = document.createElement("div");
      btns.className = "admin-item-actions";

      const viewA = document.createElement("a");
      viewA.className = "btn btn-ghost btn-sm";
      viewA.href = `recipe.html?id=${encodeURIComponent(r.id)}`;
      viewA.target = "_blank";
      viewA.rel = "noopener noreferrer";
      viewA.textContent = "View";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-primary btn-sm";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => fillFormForEdit(r));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger btn-sm";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", async () => {
        if (!confirm(`Delete "${r.title}"?`)) return;
        await deleteDoc(doc(db, "recipes", r.id));
        if (editingIdInput.value === r.id) resetRecipeForm();
        await refreshList();
      });

      btns.append(viewA, editBtn, delBtn);
      row.append(info, btns);
      adminRecipeList.append(row);
    });
  }

  async function refreshSubmissions() {
    if (!pendingSubmissionsList || !pendingCount) return;
    pendingSubmissionsList.replaceChildren();
    try {
      const q = query(collection(db, "recipe_submissions"), orderBy("submittedAt", "desc"));
      const snap = await getDocs(q);
      const pending = snap.docs
        .map((d) => ({ ...d.data(), docId: d.id }))
        .filter((s) => (s.status || "pending") === "pending");

      pendingCount.textContent = `${pending.length} Pending`;

      if (pending.length === 0) {
        const empty = document.createElement("p");
        empty.className = "admin-muted";
        empty.textContent = "No pending chef recipe requests right now.";
        pendingSubmissionsList.append(empty);
        return;
      }

      pending.forEach((sub) => {
        const card = document.createElement("div");
        card.className = "pending-sub-card";

        const head = document.createElement("div");
        head.className = "pending-sub-head";

        const info = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = sub.title;
        const chefMeta = document.createElement("div");
        chefMeta.className = "pending-chef-meta";
        chefMeta.textContent = `By ${sub.chefName || "Chef"} • ${sub.chefDesignation || "Chef"}${
          sub.chefCity ? ` (${sub.chefCity})` : ""
        }${sub.chefPhone ? ` • 📞 ${sub.chefPhone}` : ""} • ${sub.categoryLabel || sub.category} • ${sub.dietLabel || sub.diet}`;
        info.append(title, chefMeta);

        const btns = document.createElement("div");
        btns.className = "admin-item-actions";

        const approveBtn = document.createElement("button");
        approveBtn.type = "button";
        approveBtn.className = "btn btn-whatsapp btn-sm";
        approveBtn.textContent = "Approve & Publish";
        approveBtn.addEventListener("click", async () => {
          approveBtn.disabled = true;
          try {
            const baseSlug = sub.recipeId || slugify(sub.title) || sub.docId;
            const existing = await getDoc(doc(db, "recipes", baseSlug));
            const finalId = existing.exists() ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

            await setDoc(doc(db, "recipes", finalId), {
              id: finalId,
              title: sub.title,
              category: sub.category,
              categoryLabel: sub.categoryLabel,
              diet: sub.diet,
              dietLabel: sub.dietLabel,
              prepTime: sub.prepTime,
              cookTime: sub.cookTime,
              servings: sub.servings,
              difficulty: sub.difficulty,
              dayLabel: sub.dayLabel || todayLabel(),
              youtubeUrl: sub.youtubeUrl || "",
              summary: sub.summary || "",
              ingredients: sub.ingredients || [],
              steps: sub.steps || [],
              chefTip: sub.chefTip || "",
              thumbClass: sub.thumbClass || "thumb-curry",
              chefName: sub.chefName || "",
              chefDesignation: sub.chefDesignation || "",
              chefCity: sub.chefCity || "",
              createdAt: Date.now(),
            });

            await setDoc(
              doc(db, "recipe_submissions", sub.docId),
              { status: "approved", publishedRecipeId: finalId, reviewedAt: Date.now() },
              { merge: true }
            );

            await Promise.all([refreshSubmissions(), refreshList()]);
          } catch (err) {
            console.error(err);
            alert("Could not approve recipe. Check Firestore rules.");
            approveBtn.disabled = false;
          }
        });

        const rejectBtn = document.createElement("button");
        rejectBtn.type = "button";
        rejectBtn.className = "btn btn-danger btn-sm";
        rejectBtn.textContent = "Reject";
        rejectBtn.addEventListener("click", async () => {
          if (!confirm(`Reject "${sub.title}"?`)) return;
          await setDoc(
            doc(db, "recipe_submissions", sub.docId),
            { status: "rejected", reviewedAt: Date.now() },
            { merge: true }
          );
          await refreshSubmissions();
        });

        btns.append(approveBtn, rejectBtn);
        head.append(info, btns);

        const details = document.createElement("details");
        details.className = "pending-sub-details";
        const sumToggle = document.createElement("summary");
        sumToggle.textContent = "Inspect Full Recipe (Ingredients, Steps & Tip)";
        details.append(sumToggle);

        const body = document.createElement("div");
        body.className = "pending-sub-body";
        const pSum = document.createElement("p");
        pSum.textContent = sub.summary || "";
        const ingH = document.createElement("strong");
        ingH.textContent = `Ingredients (${(sub.ingredients || []).length}):`;
        const ingUl = document.createElement("ul");
        (sub.ingredients || []).forEach((i) => {
          const li = document.createElement("li");
          li.textContent = i;
          ingUl.append(li);
        });
        const stepH = document.createElement("strong");
        stepH.textContent = `Method (${(sub.steps || []).length} steps):`;
        const stepOl = document.createElement("ol");
        (sub.steps || []).forEach((s) => {
          const li = document.createElement("li");
          li.textContent = s;
          stepOl.append(li);
        });
        body.append(pSum, ingH, ingUl, stepH, stepOl);
        if (sub.chefTip) {
          const tipP = document.createElement("p");
          tipP.textContent = `Chef Tip: ${sub.chefTip}`;
          body.append(tipP);
        }
        details.append(body);

        card.append(head, details);
        pendingSubmissionsList.append(card);
      });
    } catch (err) {
      console.warn("Could not load pending submissions:", err);
    }
  }

  async function refreshChefs() {
    if (!adminChefsList || !adminChefCount) return;
    adminChefsList.replaceChildren();
    try {
      const q = query(collection(db, "chefs"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      adminChefCount.textContent = String(snap.size);

      if (snap.empty) {
        const empty = document.createElement("p");
        empty.className = "admin-muted";
        empty.textContent = "No signed-up chef members yet.";
        adminChefsList.append(empty);
        return;
      }

      snap.docs.forEach((docSnap) => {
        const c = { ...docSnap.data(), uid: docSnap.id };
        const row = document.createElement("div");
        row.className = "admin-recipe-item";

        const info = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = `${c.name || "Chef"} (${c.designation || "Chef"})`;
        const meta = document.createElement("span");
        meta.textContent = [
          c.phone ? `📞 ${c.phone}` : "",
          c.city || "",
          c.specialty || "",
          c.email || "",
        ]
          .filter(Boolean)
          .join(" • ");
        info.append(title, meta);

        const btns = document.createElement("div");
        btns.className = "admin-item-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-primary btn-sm";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", async () => {
          const newName = prompt("Chef Name:", c.name || "");
          if (newName === null) return;
          const newDesignation = prompt("Designation:", c.designation || "");
          if (newDesignation === null) return;
          const newPhone = prompt("Contact Number:", c.phone || "");
          if (newPhone === null) return;
          const newCity = prompt("City / Kitchen:", c.city || "");
          if (newCity === null) return;
          const newSpecialty = prompt("Specialty:", c.specialty || "");
          if (newSpecialty === null) return;

          await setDoc(
            doc(db, "chefs", c.uid),
            {
              name: newName.trim(),
              designation: newDesignation.trim(),
              phone: newPhone.trim(),
              city: newCity.trim(),
              specialty: newSpecialty.trim(),
              updatedAt: Date.now(),
            },
            { merge: true }
          );
          await refreshChefs();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger btn-sm";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", async () => {
          if (!confirm(`Delete chef member "${c.name || c.email}" from Chef Members page?`)) return;
          await deleteDoc(doc(db, "chefs", c.uid));
          await refreshChefs();
        });

        btns.append(editBtn, delBtn);
        row.append(info, btns);
        adminChefsList.append(row);
      });
    } catch (err) {
      console.warn("Could not load chef members:", err);
    }
  }

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      loginSection.classList.add("hidden");
      dashboardSection.classList.remove("hidden");
      logoutBtn.classList.remove("hidden");
      if (!document.getElementById("rDate").value) {
        document.getElementById("rDate").value = todayLabel();
      }
      await Promise.all([refreshList(), refreshSubmissions(), refreshChefs()]);
    } else {
      dashboardSection.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      loginSection.classList.remove("hidden");
    }
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus(loginStatus, "Signing in...");
    try {
      const email = document.getElementById("loginEmail").value.trim();
      const pass = document.getElementById("loginPassword").value;
      await signInWithEmailAndPassword(auth, email, pass);
      setStatus(loginStatus, "");
    } catch (err) {
      setStatus(loginStatus, "Invalid email or password.", "error");
    }
  });

  logoutBtn.addEventListener("click", () => signOut(auth));
  cancelEditBtn.addEventListener("click", () => {
    resetRecipeForm();
    setStatus(recipeStatus, "");
  });

  recipeForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("rTitle").value.trim();
    const selectedCat = rCategorySelect.value;
    const customCatText = (rCustomCategory?.value || "").trim();
    if (selectedCat === "__custom__" && !customCatText) {
      setStatus(recipeStatus, "Please enter a custom category name.", "error");
      rCustomCategory?.focus();
      return;
    }
    const catInfo =
      selectedCat === "__custom__"
        ? getCategoryInfo(customCatText, customCatText)
        : getCategoryInfo(selectedCat);
    const category = catInfo.category;
    const diet = document.getElementById("rDiet").value;
    const prepTime = document.getElementById("rPrep").value.trim();
    const cookTime = document.getElementById("rCook").value.trim();
    const servings = document.getElementById("rServings").value.trim();
    const difficulty = document.getElementById("rDifficulty").value;
    const dayLabel = document.getElementById("rDate").value.trim() || todayLabel();
    const youtubeUrl = document.getElementById("rYoutube").value.trim();
    const summary = document.getElementById("rSummary").value.trim();
    const ingredients = document
      .getElementById("rIngredients")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const steps = document
      .getElementById("rSteps")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const chefTip = document.getElementById("rTip").value.trim();

    if (!title || !summary || ingredients.length === 0 || steps.length === 0) {
      setStatus(recipeStatus, "Please fill all required fields.", "error");
      return;
    }

    const editingId = editingIdInput.value;
    const id = editingId || slugify(title) || `recipe-${Date.now()}`;

    const payload = {
      id,
      title,
      category,
      categoryLabel: catInfo.label,
      diet,
      dietLabel: diet === "veg" ? "Veg" : "Non-Veg",
      prepTime,
      cookTime,
      servings,
      difficulty,
      dayLabel,
      youtubeUrl,
      summary,
      ingredients,
      steps,
      chefTip,
      thumbClass: catInfo.thumb,
      createdAt: editingId ? Date.now() : Date.now(),
    };

    saveRecipeBtn.disabled = true;
    try {
      // Prevent silently overwriting an existing recipe when adding a new one
      if (!editingId) {
        const existingSnap = await getDoc(doc(db, "recipes", id));
        if (existingSnap.exists()) {
          setStatus(
            recipeStatus,
            `"${title}" already exists! Click Edit in Published Recipes to update it, or change the title slightly to publish a new copy.`,
            "error"
          );
          saveRecipeBtn.disabled = false;
          return;
        }
      }
      setStatus(recipeStatus, editingId ? "Updating..." : "Publishing...");
      await setDoc(doc(db, "recipes", id), payload, { merge: true });
      resetRecipeForm();
      setStatus(
        recipeStatus,
        editingId ? `Updated "${title}" live!` : `Published "${title}" live!`,
        "success"
      );
      await refreshList();
    } catch (err) {
      console.error(err);
      setStatus(recipeStatus, "Failed to save. Check Firestore rules.", "error");
    } finally {
      saveRecipeBtn.disabled = false;
    }
  });

  bulkLoadFormBtn?.addEventListener("click", () => {
    const raw = (bulkJsonInput?.value || "").trim();
    if (!raw) {
      setStatus(bulkStatus, "Please paste recipes JSON first.", "error");
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      setStatus(bulkStatus, "Invalid JSON format. Please check commas/brackets.", "error");
      return;
    }

    const list = Array.isArray(parsed) ? parsed : [parsed];
    if (list.length === 0 || !list[0] || typeof list[0] !== "object") {
      setStatus(bulkStatus, "JSON list is empty.", "error");
      return;
    }

    const first = list[0];
    fillFormForEdit({ ...first, id: "" });
    formHeading.textContent = `Review & Publish: ${first.title || "New Recipe"}`;
    saveRecipeBtn.textContent = "Publish Recipe";
    cancelEditBtn.classList.remove("hidden");
    setStatus(
      recipeStatus,
      list.length > 1
        ? `Loaded "${first.title || "Recipe"}" (1 of ${list.length}). Edit anything and click Publish Recipe!`
        : `Loaded "${first.title || "Recipe"}" into form. Edit anything and click Publish Recipe!`,
      "success"
    );
    setStatus(bulkStatus, "Loaded into form above — review/edit and click Publish Recipe.", "success");
  });

  bulkClearBtn?.addEventListener("click", () => {
    if (bulkJsonInput) bulkJsonInput.value = "";
    setStatus(bulkStatus, "");
  });

  bulkUploadBtn?.addEventListener("click", async () => {
    const raw = (bulkJsonInput?.value || "").trim();
    if (!raw) {
      setStatus(bulkStatus, "Please paste recipes JSON first.", "error");
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      setStatus(bulkStatus, "Invalid JSON format. Please check commas/brackets.", "error");
      return;
    }

    const list = Array.isArray(parsed) ? parsed : [parsed];
    if (list.length === 0) {
      setStatus(bulkStatus, "JSON list is empty.", "error");
      return;
    }

    bulkUploadBtn.disabled = true;
    setStatus(bulkStatus, `Uploading ${list.length} recipe(s)...`);
    let savedCount = 0;

    try {
      const baseTime = Date.now();
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const title = String(item.title || "").trim();
        if (!title) continue;

        const rawCat = String(item.category || "curries").trim();
        const catInfo = getCategoryInfo(rawCat, String(item.categoryLabel || "").trim());
        const category = catInfo.category;
        const diet = item.diet === "veg" ? "veg" : "nonveg";
        const id = item.id ? slugify(String(item.id)) : slugify(title) || `recipe-${baseTime + i}`;

        const payload = {
          id,
          title,
          category,
          categoryLabel: item.categoryLabel || catInfo.label,
          diet,
          dietLabel: item.dietLabel || (diet === "veg" ? "Veg" : "Non-Veg"),
          prepTime: String(item.prepTime || "15 min"),
          cookTime: String(item.cookTime || "30 min"),
          servings: String(item.servings || "4"),
          difficulty: String(item.difficulty || "Medium"),
          dayLabel: String(item.dayLabel || todayLabel()),
          youtubeUrl: String(item.youtubeUrl || "").trim(),
          summary: String(item.summary || "").trim(),
          ingredients: Array.isArray(item.ingredients)
            ? item.ingredients.map((s) => String(s).trim()).filter(Boolean)
            : [],
          steps: Array.isArray(item.steps)
            ? item.steps.map((s) => String(s).trim()).filter(Boolean)
            : [],
          chefTip: String(item.chefTip || "").trim(),
          thumbClass: item.thumbClass || catInfo.thumb,
          createdAt: baseTime - i * 1000,
        };

        await setDoc(doc(db, "recipes", id), payload, { merge: true });
        savedCount++;
      }

      if (bulkJsonInput) bulkJsonInput.value = "";
      setStatus(
        bulkStatus,
        `Uploaded ${savedCount} recipe(s) live to Firebase Firestore!`,
        "success"
      );
      await refreshList();
    } catch (err) {
      console.error(err);
      setStatus(bulkStatus, "Upload failed. Check Firestore rules or login status.", "error");
    } finally {
      bulkUploadBtn.disabled = false;
    }
  });
}
