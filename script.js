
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


/* =========================================
   8. SCROLL-DRIVEN SITE NAVIGATION & DEPTH
   Section-aware atmosphere, progress and
   restrained parallax across the full page.
========================================= */
(() => {
    const pageSections = [...document.querySelectorAll("main > section[id]")];
    if (!pageSections.length) return;

    const rail = document.createElement("aside");
    rail.className = "scroll-experience-rail";
    rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = '<div class="scroll-rail-track"><span class="scroll-rail-fill"></span><span class="scroll-rail-marker"></span></div><div class="scroll-rail-copy"><span>PORTFOLIO / EXPLORATION</span><strong class="scroll-rail-title">01 / HOME</strong><small class="scroll-rail-percent">00% COMPLETE</small></div>';
    document.body.appendChild(rail);

    const title = rail.querySelector(".scroll-rail-title");
    const railTrack = rail.querySelector(".scroll-rail-track");
    const marker = rail.querySelector(".scroll-rail-marker");
    const percentLabel = rail.querySelector(".scroll-rail-percent");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navLinks = [...document.querySelectorAll(".nav-links a")];
    let activeIndex = 0;
    let scheduled = false;

    const getSectionLabel = (section, index) => {
        const link = navLinks.find(item => item.getAttribute("href") === "#" + section.id);
        const language = document.documentElement.lang === "en" ? "en" : "fa";
        const label = link ? (link.dataset[language] || link.textContent.trim()) : section.id.toUpperCase();
        const englishLabel = {
            home: "HOME", about: "ABOUT", expertise: "EXPERTISE",
            approach: "SYSTEMS METHOD", projects: "PROJECTS", research: "RESEARCH", contact: "CONTACT"
        }[section.id] || label.toUpperCase();
        return String(index + 1).padStart(2, "0") + " / " + englishLabel;
    };

    const updateScrollExperience = () => {
        scheduled = false;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        document.body.style.setProperty("--scroll-progress", progress.toFixed(4));
        const progressPercent = Math.round(progress * 100);
        document.body.style.setProperty("--scroll-progress-percent", progressPercent + "%");
        if (percentLabel) percentLabel.textContent = String(progressPercent).padStart(2, "0") + "% COMPLETE";
        if (railTrack && marker) {
            const markerTravel = Math.max(0, railTrack.clientHeight - marker.offsetHeight);
            marker.style.top = (progress * markerTravel) + "px";
        }

        const viewportAnchor = window.innerHeight * 0.52;
        let nextIndex = 0;
        let nearestDistance = Infinity;

        pageSections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const distance = viewportAnchor < rect.top
                ? rect.top - viewportAnchor
                : viewportAnchor > rect.bottom
                    ? viewportAnchor - rect.bottom
                    : 0;
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nextIndex = index;
            }
            const localProgress = Math.min(1, Math.max(0,
                (viewportAnchor - rect.top) / Math.max(1, rect.height)));
            section.style.setProperty("--section-progress", localProgress.toFixed(3));
        });

        if (nextIndex !== activeIndex || !title.textContent) {
            activeIndex = nextIndex;
            pageSections.forEach((section, index) => {
                section.classList.toggle("scroll-current", index === activeIndex);
            });
            title.textContent = getSectionLabel(pageSections[activeIndex], activeIndex);
            rail.classList.toggle("is-hidden", activeIndex === 0 && progress < .015);
        }

        const hero = document.querySelector(".hero-visual");
        if (hero && !reducedMotion) {
            const heroRect = hero.getBoundingClientRect();
            const shift = Math.min(58, Math.max(-12, -heroRect.top * .075));
            hero.style.setProperty("--hero-scroll-shift", shift.toFixed(1) + "px");
        }
    };

    const requestUpdate = () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(updateScrollExperience);
    };

    pageSections.forEach((section, sectionIndex) => {
        section.querySelectorAll(".expertise-card,.project-card,.research-item,.info-card").forEach((card, cardIndex) => {
            card.style.setProperty("--card-index", Math.min(cardIndex, 7));
        });
        section.classList.toggle("scroll-current", sectionIndex === 0);
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("orientationchange", requestUpdate, { passive: true });
    requestUpdate();

    if (typeof MutationObserver !== "undefined") {
        const languageObserver = new MutationObserver(() => {
            title.textContent = getSectionLabel(pageSections[activeIndex], activeIndex);
        });
        languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
})();


/* 9. Interactive project-card depth */
(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !finePointer) return;
    document.querySelectorAll(".project-card-link").forEach((card) => {
        let frame = 0;
        card.addEventListener("pointermove", (event) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - .5;
                const y = (event.clientY - rect.top) / rect.height - .5;
                card.style.setProperty("--card-tilt-x", (x * 4.2).toFixed(2) + "deg");
                card.style.setProperty("--card-tilt-y", (y * -4.2).toFixed(2) + "deg");
            });
        });
        card.addEventListener("pointerleave", () => {
            cancelAnimationFrame(frame);
            card.style.setProperty("--card-tilt-x", "0deg");
            card.style.setProperty("--card-tilt-y", "0deg");
        });
    });
})();


/* 10. Fine pointer spotlight for project cards */
(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll(".project-card-link").forEach((card) => {
        let frame = 0;
        const reset = () => {
            card.style.setProperty("--pointer-x", "50%");
            card.style.setProperty("--pointer-y", "50%");
        };
        card.addEventListener("pointermove", (event) => {
            if (frame) cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
                const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
                card.style.setProperty("--pointer-x", x.toFixed(1) + "%");
                card.style.setProperty("--pointer-y", y.toFixed(1) + "%");
            });
        }, { passive: true });
        card.addEventListener("pointerleave", () => {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            reset();
        });
        card.addEventListener("blur", reset, true);
    });
})();


/* 11. Interactive systems-method narrative */
(() => {
    const panel = document.querySelector(".method-interface");
    if (!panel) return;
    const tabs = [...panel.querySelectorAll("[data-method-target]")];
    const copies = [...panel.querySelectorAll("[data-method-copy]")];
    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.dataset.methodTarget;
            panel.dataset.method = target;
            tabs.forEach((item) => {
                const active = item === tab;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            copies.forEach((copy) => {
                copy.classList.toggle("is-active", copy.dataset.methodCopy === target);
            });
        });
    });
})();


/* 12. Whole-page ambient interaction — expertise, profile and research cards */
(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;
    const targets = document.querySelectorAll(".expertise-card, .info-card, .research-item");
    targets.forEach((card) => {
        let frame = 0;
        card.addEventListener("pointermove", (event) => {
            if (frame) cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
                const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
                card.style.setProperty("--card-pointer-x", x.toFixed(1) + "%");
                card.style.setProperty("--card-pointer-y", y.toFixed(1) + "%");
            });
        }, { passive: true });
        card.addEventListener("pointerleave", () => {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            card.style.setProperty("--card-pointer-x", "50%");
            card.style.setProperty("--card-pointer-y", "50%");
        });
    });
})();
