
/* =========================================
   BAA - BRAIN MARKET ANALYSIS
   Website JavaScript Functions
========================================= */


/* 1. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a navigation link

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* 2. HINDI AND ENGLISH LANGUAGE SWITCH */

const langToggle = document.getElementById("langToggle");

let currentLanguage = localStorage.getItem("baa-language") || "en";


function changeLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;

    const languageElements = document.querySelectorAll(
        "[data-en][data-hi]"
    );

    languageElements.forEach(function (element) {

        if (language === "hi") {

            element.textContent = element.getAttribute("data-hi");

        } else {

            element.textContent = element.getAttribute("data-en");

        }

    });

    if (langToggle) {

        langToggle.textContent =
            language === "en" ? "हिंदी" : "English";

    }

    localStorage.setItem("baa-language", language);

}


/* Language button click */

if (langToggle) {

    langToggle.addEventListener("click", function () {

        const nextLanguage =
            currentLanguage === "en" ? "hi" : "en";

        changeLanguage(nextLanguage);

    });

}


/* Save selected language */

changeLanguage(currentLanguage);


/* 3. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* 4. CONSOLE MESSAGE */

console.log(
    "BAA Website loaded successfully. Think Smart. Build Intelligent."
);
