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

const chefAuthSection = document.getElementById("chefAuthSection");
const chefDashSection = document.getElementById("chefDashSection");
const chefLogoutBtn = document.getElementById("chefLogoutBtn");

const tabSignUp = document.getElementById("tabSignUp");
const tabSignIn = document.getElementById("tabSignIn");
const chefSignUpForm = document.getElementById("chefSignUpForm");
const chefSignInForm = document.getElementById("chefSignInForm");
const suStatus = document.getElementById("suStatus");
const siStatus = document.getElementById("siStatus");

const chefWelcomeTitle = document.getElementById("chefWelcomeTitle");
const chefProfileSubtitle = document.getElementById("chefProfileSubtitle");
const chefRecipeForm = document.getElementById("chefRecipeForm");
const cSubmitBtn = document.getElementById("cSubmitBtn");
const cStatus = document.getElementById("cStatus");
const mySubList = document.getElementById("mySubList");
const mySubCount = document.getElementById("mySubCount");

const CATEGORY_MAP = {
  ingredients: { label: "Ingredients", thumb: "thumb-curry" },
  curries: { label: "Curries", thumb: "thumb-kebab" },
  "biryani-rice": { label: "Biryani & Rice", thumb: "thumb-rice" },
  "south-indian": { label: "South Indian Food", thumb: "thumb-dal" },
  chutneys: { label: "Chutneys", thumb: "thumb-dal" },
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

function setStatus(el, msg, type = "") {
  if (!el) return;
  el.textContent = msg;
  el.className = type ? `form-status ${type}` : "form-status";
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function todayLabel() {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

tabSignUp?.addEventListener("click", () => {
  tabSignUp.classList.add("active");
  tabSignIn.classList.remove("active");
  chefSignUpForm.classList.remove("hidden");
  chefSignInForm.classList.add("hidden");
});

tabSignIn?.addEventListener("click", () => {
  tabSignIn.classList.add("active");
  tabSignUp.classList.remove("active");
  chefSignInForm.classList.remove("hidden");
  chefSignUpForm.classList.add("hidden");
});

if (window.isFirebaseConfigured && window.isFirebaseConfigured()) {
  const [
    { initializeApp, getApps },
    {
      getAuth,
      onAuthStateChanged,
      createUserWithEmailAndPassword,
      signInWithEmailAndPassword,
      signOut,
    },
    {
      getFirestore,
      collection,
      doc,
      setDoc,
      getDoc,
      getDocs,
      query,
      where,
    },
  ] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
  ]);

  const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_CONFIG);
  const auth = getAuth(app);
  const db = getFirestore(app);

  let currentUser = null;

  async function loadChefProfile(uid) {
    try {
      const snap = await getDoc(doc(db, "chefs", uid));
      if (snap.exists()) {
        const p = snap.data();
        document.getElementById("cChefName").value = p.name || "";
        document.getElementById("cChefDesignation").value = p.designation || "";
        document.getElementById("cChefPhone").value = p.phone || "";
        document.getElementById("cChefCity").value = p.city || "";
        chefWelcomeTitle.textContent = `Welcome, ${p.name || "Chef"}!`;
        chefProfileSubtitle.textContent = `${p.designation || "Chef"}${p.city ? ` • ${p.city}` : ""} — Submit your recipe for review.`;
      }
    } catch (err) {
      console.warn("Could not load chef profile:", err);
    }
  }

  async function loadMySubmissions(uid) {
    mySubList.replaceChildren();
    try {
      const q = query(collection(db, "recipe_submissions"), where("chefUid", "==", uid));
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => ({ ...d.data(), docId: d.id }))
        .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));

      mySubCount.textContent = String(items.length);

      if (items.length === 0) {
        const empty = document.createElement("p");
        empty.className = "admin-muted";
        empty.textContent = "You haven't submitted any recipes yet. Use the form to send your first recipe!";
        mySubList.append(empty);
        return;
      }

      items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "admin-recipe-item";

        const info = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = item.title;
        const meta = document.createElement("span");
        meta.textContent = `${item.categoryLabel || item.category} • ${item.dayLabel || ""}`;
        info.append(title, meta);

        const badge = document.createElement("span");
        const st = item.status || "pending";
        badge.className = `sub-status-pill ${st}`;
        badge.textContent =
          st === "approved"
            ? "Approved & Live"
            : st === "rejected"
            ? "Not Approved"
            : "Pending Review";

        row.append(info, badge);
        mySubList.append(row);
      });
    } catch (err) {
      console.warn("Could not load submissions:", err);
      const p = document.createElement("p");
      p.className = "admin-muted";
      p.textContent = "Unable to load submissions right now. Check Firestore rules.";
      mySubList.append(p);
    }
  }

  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (user) {
      chefAuthSection.classList.add("hidden");
      chefDashSection.classList.remove("hidden");
      chefLogoutBtn.classList.remove("hidden");
      await loadChefProfile(user.uid);
      await loadMySubmissions(user.uid);
    } else {
      chefDashSection.classList.add("hidden");
      chefLogoutBtn.classList.add("hidden");
      chefAuthSection.classList.remove("hidden");
    }
  });

  chefLogoutBtn.addEventListener("click", () => signOut(auth));

  chefSignUpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("suName").value.trim();
    const designation = document.getElementById("suDesignation").value.trim();
    const phone = document.getElementById("suPhone").value.trim();
    const city = document.getElementById("suCity").value.trim();
    const specialty = document.getElementById("suSpecialty").value.trim();
    const email = document.getElementById("suEmail").value.trim();
    const password = document.getElementById("suPassword").value;

    if (!name || !designation || phone.replace(/\D/g, "").length < 10 || !email || password.length < 6) {
      setStatus(suStatus, "Please enter Name, Designation, valid 10-digit Contact Number, Email & Password (min 6 chars).", "error");
      return;
    }

    setStatus(suStatus, "Creating your chef account...");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "chefs", cred.user.uid), {
        uid: cred.user.uid,
        name,
        designation,
        phone,
        city,
        specialty,
        email,
        joinedLabel: todayLabel(),
        createdAt: Date.now(),
      });
      setStatus(suStatus, "");
    } catch (err) {
      setStatus(suStatus, err?.message || "Could not create account.", "error");
    }
  });

  chefSignInForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus(siStatus, "Signing in...");
    try {
      const email = document.getElementById("siEmail").value.trim();
      const password = document.getElementById("siPassword").value;
      await signInWithEmailAndPassword(auth, email, password);
      setStatus(siStatus, "");
    } catch (err) {
      setStatus(siStatus, "Invalid email or password.", "error");
    }
  });

  chefRecipeForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentUser) return;

    const chefName = document.getElementById("cChefName").value.trim();
    const chefDesignation = document.getElementById("cChefDesignation").value.trim();
    const chefPhone = document.getElementById("cChefPhone").value.trim();
    const chefCity = document.getElementById("cChefCity").value.trim();
    const title = document.getElementById("cTitle").value.trim();
    const category = document.getElementById("cCategory").value;
    const catInfo = CATEGORY_MAP[category] || CATEGORY_MAP.curries;
    const diet = document.getElementById("cDiet").value;
    const prepTime = document.getElementById("cPrep").value.trim();
    const cookTime = document.getElementById("cCook").value.trim();
    const servings = document.getElementById("cServings").value.trim();
    const difficulty = document.getElementById("cDifficulty").value;
    const youtubeUrl = document.getElementById("cYoutube").value.trim();
    const summary = document.getElementById("cSummary").value.trim();
    const ingredients = document
      .getElementById("cIngredients")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const steps = document
      .getElementById("cSteps")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const chefTip = document.getElementById("cTip").value.trim();

    if (!chefName || !chefDesignation || chefPhone.replace(/\D/g, "").length < 10 || !title || !summary || ingredients.length === 0 || steps.length === 0) {
      setStatus(cStatus, "Please fill all required recipe, chef & valid contact number fields.", "error");
      return;
    }

    const subId = `${slugify(title) || "recipe"}-${Date.now()}`;
    cSubmitBtn.disabled = true;
    setStatus(cStatus, "Submitting recipe for approval...");

    try {
      await setDoc(doc(db, "chefs", currentUser.uid), {
        uid: currentUser.uid,
        name: chefName,
        designation: chefDesignation,
        phone: chefPhone,
        city: chefCity,
        email: currentUser.email || "",
        updatedAt: Date.now(),
      }, { merge: true });

      await setDoc(doc(db, "recipe_submissions", subId), {
        submissionId: subId,
        recipeId: slugify(title) || subId,
        status: "pending",
        chefUid: currentUser.uid,
        chefEmail: currentUser.email || "",
        chefName,
        chefDesignation,
        chefPhone,
        chefCity,
        title,
        category,
        categoryLabel: catInfo.label,
        diet,
        dietLabel: diet === "veg" ? "Veg" : "Non-Veg",
        prepTime,
        cookTime,
        servings,
        difficulty,
        dayLabel: todayLabel(),
        youtubeUrl,
        summary,
        ingredients,
        steps,
        chefTip,
        thumbClass: catInfo.thumb,
        submittedAt: Date.now(),
      });

      chefRecipeForm.reset();
      document.getElementById("cChefName").value = chefName;
      document.getElementById("cChefDesignation").value = chefDesignation;
      document.getElementById("cChefPhone").value = chefPhone;
      document.getElementById("cChefCity").value = chefCity;

      setStatus(
        cStatus,
        `Submitted "${title}"! Our admin will verify the recipe and publish it with your name & designation.`,
        "success"
      );
      await loadMySubmissions(currentUser.uid);
    } catch (err) {
      console.error(err);
      setStatus(cStatus, "Submission failed. Please check Firestore rules.", "error");
    } finally {
      cSubmitBtn.disabled = false;
    }
  });
}
