const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");
const scrollTopBtn = document.querySelector(".scroll-top");
const header = document.querySelector(".header");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

const setTheme = (theme) => {
  if (theme === "light") {
    root.classList.add("light");
  } else {
    root.classList.remove("light");
  }
  localStorage.setItem("preferred-theme", theme);
};

const currentTheme = localStorage.getItem("preferred-theme");
if (currentTheme) {
  setTheme(currentTheme);
} else if (prefersLight.matches) {
  setTheme("light");
}

prefersLight.addEventListener("change", (event) => {
  if (!localStorage.getItem("preferred-theme")) {
    setTheme(event.matches ? "light" : "dark");
  }
});

themeToggle.addEventListener("click", () => {
  const isLight = root.classList.toggle("light");
  localStorage.setItem("preferred-theme", isLight ? "light" : "dark");
  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
});

if (root.classList.contains("light")) {
  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

navToggle?.addEventListener("click", () => {
  const isOpen = navList.classList.toggle("nav__list--open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.classList.toggle("nav__toggle--active", isOpen);
});

navList?.addEventListener("click", (event) => {
  if (event.target.tagName === "A" && navList.classList.contains("nav__list--open")) {
    navList.classList.remove("nav__list--open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.classList.remove("nav__toggle--active");
  }
});

const handleScroll = () => {
  const scrolled = window.scrollY > 320;
  scrollTopBtn.classList.toggle("scroll-top--visible", scrolled);
  header.classList.toggle("header--scrolled", window.scrollY > 12);
};

window.addEventListener("scroll", handleScroll);
handleScroll();

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("copyright-year").textContent = new Date().getFullYear();

document.querySelector(".contact__form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const name = formData.get("name");
  const email = formData.get("email");
  const mission = formData.get("mission");
  const message = formData.get("message");

  const mailtoLink = `mailto:contact@example.com?subject=Contact%20Portfolio%20-%20${encodeURIComponent(
    name
  )}&body=${encodeURIComponent(
    `Nom: ${name}\nEmail: ${email}\nMission: ${mission || "Non précisée"}\n\nMessage:\n${message}`
  )}`;

  window.location.href = mailtoLink;
  form.reset();
});

// Animations au scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observer les sections
document.querySelectorAll(".section").forEach((section) => {
  observer.observe(section);
});

// Observer les éléments individuels avec délai
const observeElements = () => {
  const elements = [
    ...document.querySelectorAll(".timeline__item"),
    ...document.querySelectorAll(".project-card"),
    ...document.querySelectorAll(".about__highlights article"),
    ...document.querySelectorAll(".credential-list li"),
    ...document.querySelectorAll(".skills__column"),
  ];

  elements.forEach((element) => {
    observer.observe(element);
  });
};

// Attendre que le DOM soit chargé
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", observeElements);
} else {
  observeElements();
}

