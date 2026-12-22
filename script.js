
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


/* =====================================
   6. IMMERSIVE MOTION LAYER
   Subtle pointer depth + scroll reveals.
===================================== */
(() => {
    const reducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const heroVisual = document.querySelector(".hero-visual");
    const finePointer = window.matchMedia &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!reducedMotion && heroVisual && finePointer) {
        let pointerFrame = null;
        heroVisual.addEventListener("pointermove", (event) => {
            if (pointerFrame) cancelAnimationFrame(pointerFrame);
            pointerFrame = requestAnimationFrame(() => {
                const rect = heroVisual.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                heroVisual.style.setProperty("--hero-x", (x * 9).toFixed(2) + "px");
                heroVisual.style.setProperty("--hero-y", (y * 7).toFixed(2) + "px");
            });
        });
        heroVisual.addEventListener("pointerleave", () => {
            heroVisual.style.setProperty("--hero-x", "0px");
            heroVisual.style.setProperty("--hero-y", "0px");
        });
    }

    const revealTargets = document.querySelectorAll(
        ".section-heading, .about-main, .info-card, .expertise-card, " +
        ".project-card, .research-item, .contact-panel"
    );

    revealTargets.forEach((element) => element.classList.add("motion-reveal"));

    if (!reducedMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        revealTargets.forEach((element) => revealObserver.observe(element));
    } else {
        revealTargets.forEach((element) => element.classList.add("is-visible"));
    }

    const updateScrollState = () => {
        document.body.classList.toggle("has-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
})();


/* =====================================
   7. IMMERSIVE POINTER DEPTH — v2
===================================== */
(() => {
  const visual = document.querySelector(".hero-visual");
  const frame = document.querySelector(".visual-frame");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!visual || !frame || reduced || !fine) return;
  let raf = 0;
  visual.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = visual.getBoundingClientRect();
      const px = (event.clientX - r.left) / r.width - .5;
      const py = (event.clientY - r.top) / r.height - .5;
      frame.style.transform = `translateZ(42px) rotateY(${(-5 + px * 5).toFixed(2)}deg) rotateX(${(2 - py * 4).toFixed(2)}deg)`;
      visual.style.setProperty("--pointer-glow-x", `${(px * 30 + 50).toFixed(1)}%`);
      visual.style.setProperty("--pointer-glow-y", `${(py * 30 + 50).toFixed(1)}%`);
    });
  });
  visual.addEventListener("pointerleave", () => {
    cancelAnimationFrame(raf);
    frame.style.transform = "";
    visual.style.removeProperty("--pointer-glow-x");
    visual.style.removeProperty("--pointer-glow-y");
  });
})();
