const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");
const dateInput = document.getElementById("date");

// Footer year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Default reservation date to today
if (dateInput) {
  const today = new Date();
  const iso = today.toISOString().split("T")[0];
  dateInput.min = iso;
  if (!dateInput.value) {
    dateInput.value = iso;
  }
}

// Theme toggle with persistence
const savedTheme = localStorage.getItem("saffron-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.setAttribute("data-theme", "dark");
}

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("saffron-theme", nextTheme);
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

// Menu category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    menuCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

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

// Reservation form validation
const reserveForm = document.getElementById("reserveForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const guestsSelect = document.getElementById("guests");
const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const dateError = document.getElementById("dateError");
const formStatus = document.getElementById("formStatus");

reserveForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;
  nameError.textContent = "";
  phoneError.textContent = "";
  dateError.textContent = "";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const dateVal = dateInput?.value || "";
  const guests = guestsSelect?.value || "2";
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) {
    nameError.textContent = "Please enter your name.";
    valid = false;
  }

  if (digits.length < 10) {
    phoneError.textContent = "Please enter a valid 10-digit phone number.";
    valid = false;
  }

  if (!dateVal) {
    dateError.textContent = "Please choose a reservation date.";
    valid = false;
  }

  if (!valid) return;

  formStatus.textContent = `Table confirmed for ${name} (${guests} guests on ${dateVal}). We look forward to hosting you!`;
  formStatus.classList.add("success");
  reserveForm.reset();
  if (dateInput) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }
});
