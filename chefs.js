const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");
const chefsGrid = document.getElementById("chefsGrid");
const chefSearch = document.getElementById("chefSearch");
const chefMemberCount = document.getElementById("chefMemberCount");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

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

function getInitials(name) {
  return String(name || "C")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

let allMembers = [];
let publishedByChef = new Map();

function renderMembers(query = "") {
  if (!chefsGrid) return;
  chefsGrid.replaceChildren();

  const q = query.trim().toLowerCase();
  const filtered = !q
    ? allMembers
    : allMembers.filter((m) =>
        [m.name, m.designation, m.city, m.specialty, m.phone]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );

  if (chefMemberCount) {
    chefMemberCount.textContent = `Showing ${filtered.length} of ${allMembers.length} Chef Members`;
  }

  if (filtered.length === 0) {
    chefsGrid.append(
      el(
        "div",
        "collection-empty-card",
        allMembers.length === 0
          ? "No chef members have signed up yet. Be the first to join!"
          : "No chef member matched your search."
      )
    );
    return;
  }

  filtered.forEach((m, idx) => {
    const card = el("article", `chef-member-card recipe-accent-${idx % 10}`);
    const top = el("div", "chef-member-top");
    const avatar = el("div", `chef-member-avatar thumb-theme-${idx % 10}`, getInitials(m.name));
    const head = el("div", "chef-member-head");
    head.append(
      el("h3", "", m.name || "Chef Member"),
      el("span", "chef-member-role", m.designation || "Chef")
    );
    top.append(avatar, head);

    const details = el("div", "chef-member-details");
    if (m.specialty) {
      details.append(el("p", "", `Specialty: ${m.specialty}`));
    }
    if (m.city) {
      details.append(el("p", "", `Kitchen / City: ${m.city}`));
    }
    if (m.phone) {
      const phoneP = el("p");
      phoneP.append("Contact: ");
      const a = el("a", "", m.phone);
      a.href = `tel:${m.phone.replace(/\s+/g, "")}`;
      a.style.textDecoration = "underline";
      phoneP.append(a);
      details.append(phoneP);
    }
    const recipeTotal = publishedByChef.get((m.name || "").toLowerCase()) || 0;
    details.append(
      el("p", "", `Published Recipes: ${recipeTotal}${m.joinedLabel ? `  •  Joined ${m.joinedLabel}` : ""}`)
    );

    card.append(top, details);
    chefsGrid.append(card);
  });
}

chefSearch?.addEventListener("input", () => renderMembers(chefSearch.value));

if (window.isFirebaseConfigured && window.isFirebaseConfigured()) {
  try {
    const [{ initializeApp, getApps }, { getFirestore, collection, getDocs, query, orderBy }] =
      await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
      ]);

    const app = getApps().length ? getApps()[0] : initializeApp(window.FIREBASE_CONFIG);
    const db = getFirestore(app);

    const [chefSnap, recSnap] = await Promise.all([
      getDocs(query(collection(db, "chefs"), orderBy("createdAt", "desc"))),
      getDocs(collection(db, "recipes")),
    ]);

    recSnap.docs.forEach((d) => {
      const n = String(d.data().chefName || "").trim().toLowerCase();
      if (n) publishedByChef.set(n, (publishedByChef.get(n) || 0) + 1);
    });

    allMembers = chefSnap.docs.map((d) => d.data());
    renderMembers("");
  } catch (err) {
    console.warn("Could not load chef members:", err);
    if (chefMemberCount) chefMemberCount.textContent = "Unable to load members (check Firestore rules)";
  }
} else {
  renderMembers("");
}
