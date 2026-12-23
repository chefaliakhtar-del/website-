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
const importBtn = document.getElementById("importBtn");

const CATEGORY_MAP = {
  curries: { label: "Curries", thumb: "thumb-kebab" },
  chutneys: { label: "Chutneys", thumb: "thumb-dal" },
  starters: { label: "Starters", thumb: "thumb-starter" },
  rice: { label: "Breads & Rice", thumb: "thumb-rice" },
  desserts: { label: "Desserts", thumb: "thumb-dessert" },
};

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
  document.getElementById("rDate").value = todayLabel();
}

function fillFormForEdit(recipe) {
  editingIdInput.value = recipe.id;
  document.getElementById("rTitle").value = recipe.title || "";
  document.getElementById("rCategory").value = recipe.category || "curries";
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
    { getFirestore, collection, getDocs, doc, setDoc, deleteDoc, query, orderBy },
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
      empty.textContent =
        "No recipes in cloud database yet. Click 'Import Starter Recipes (2)' or add your first recipe!";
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

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      loginSection.classList.add("hidden");
      dashboardSection.classList.remove("hidden");
      logoutBtn.classList.remove("hidden");
      if (!document.getElementById("rDate").value) {
        document.getElementById("rDate").value = todayLabel();
      }
      await refreshList();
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
    const category = document.getElementById("rCategory").value;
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
    const catInfo = CATEGORY_MAP[category] || CATEGORY_MAP.curries;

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
    setStatus(recipeStatus, editingId ? "Updating..." : "Publishing...");
    try {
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

  importBtn.addEventListener("click", async () => {
    const starter = Array.isArray(window.RECIPES) ? window.RECIPES : [];
    if (!starter.length) return;
    importBtn.disabled = true;
    setStatus(recipeStatus, "Importing starter recipes...");
    try {
      const baseTime = Date.now();
      for (let i = 0; i < starter.length; i++) {
        const r = starter[i];
        await setDoc(
          doc(db, "recipes", r.id),
          { ...r, createdAt: baseTime - i * 1000 },
          { merge: true }
        );
      }
      setStatus(recipeStatus, `Imported ${starter.length} starter recipes!`, "success");
      await refreshList();
    } catch (err) {
      console.error(err);
      setStatus(recipeStatus, "Import failed. Check Firestore rules.", "error");
    } finally {
      importBtn.disabled = false;
    }
  });
}
