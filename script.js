
"use strict";

/* =====================================
   1. LANGUAGE SWITCHER
===================================== */

const languageSwitch = document.getElementById("languageSwitch");
const htmlElement = document.documentElement;
const bodyElement = document.body;

let currentLanguage = localStorage.getItem("amir-portfolio-language") || "fa";

function applyLanguage(language) {
    currentLanguage = language;

    const isEnglish = language === "en";

    htmlElement.lang = language;
    htmlElement.dir = isEnglish ? "ltr" : "rtl";

    bodyElement.classList.toggle("lang-en", isEnglish);

    document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
        element.textContent = isEnglish
            ? element.dataset.en
            : element.dataset.fa;
    });

    if (languageSwitch) {
        languageSwitch.querySelector("span").textContent =
            isEnglish ? "FA" : "EN";

        languageSwitch.setAttribute(
            "aria-label",
            isEnglish ? "Switch to Persian" : "Switch to English"
        );
    }

    document.title = isEnglish
        ? "Amir Rezvani | Portfolio"
        : "امیر رضوانی | وب‌سایت شخصی";

    localStorage.setItem("amir-portfolio-language", language);

    closeMobileMenu();
}

if (languageSwitch) {
    languageSwitch.addEventListener("click", () => {
        applyLanguage(currentLanguage === "fa" ? "en" : "fa");
    });
}

/* =====================================
   2. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (event) => {
        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {
            closeMobileMenu();
        }
    });
}

/* =====================================
   3. ACTIVE NAVIGATION ON SCROLL
===================================== */

const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let activeSection = "";

    const scrollPosition = window.scrollY + 160;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {
            activeSection = section.id;
        }
    });

    navigationItems.forEach((link) => {
        const target = link.getAttribute("href");

        link.classList.toggle(
            "active",
            target === `#${activeSection}` && activeSection !== ""
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

/* =====================================
   4. AUTOMATIC COPYRIGHT YEAR
===================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* =====================================
   5. INITIALIZATION
===================================== */

applyLanguage(currentLanguage);
updateActiveNavigation();

console.log("Amir Rezvani Portfolio initialized successfully.");
