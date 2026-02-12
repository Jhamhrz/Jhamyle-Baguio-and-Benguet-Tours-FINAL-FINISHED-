     /* =========================
       NAV + SMOOTH SCROLL
    ========================== */
    document.querySelectorAll("nav ul li a").forEach(link => {
        link.addEventListener("click", e => {
            const targetId = link.getAttribute("href");
            if (targetId.startsWith("#")) {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    /* =========================
       SECTIONS & SCROLL ANIMATIONS
    ========================== */
    const sections = document.querySelectorAll("section");
    const revealOnScroll = () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                section.style.opacity = 1;
                section.style.transform = "translateY(0)";
            }
        });
    };
    
    // Initial state for sections
    sections.forEach(s => {
        s.style.opacity = 0;
        s.style.transform = "translateY(50px)";
        s.style.transition = "all 0.8s ease";
    });
    window.addEventListener("scroll", revealOnScroll);

    /* =========================
       MOBILE MENU
    ========================== */
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector("nav ul");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
    }

    /* =========================
   SETTINGS DROPDOWN LOGIC
========================== */
window.toggleSettingsDropdown = function() {
    const dropdown = document.getElementById('settingsDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
};

// Close the dropdown if the user clicks OUTSIDE of it
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('settingsDropdown');
    const settingsToggle = document.querySelector('.settings-toggle');
    
    if (dropdown && dropdown.classList.contains('active')) {
        if (!dropdown.contains(event.target) && !settingsToggle.contains(event.target)) {
            dropdown.classList.remove('active');
        }
    }
});

/* =========================
   DARK MODE LOGIC (UNIFIED)
========================== */
document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    // Note: Added a fallback in case themeLabel ID is missing in HTML
    const themeLabel = document.querySelector(".setting-label"); 

    if (themeToggle) {
        // 1. Load saved theme
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
            themeToggle.checked = true;
            if (themeLabel) themeLabel.textContent = "Dark Mode";
        }

        // 2. Event Listener for Toggle
        themeToggle.addEventListener("change", function () {
            if (this.checked) {
                document.body.classList.add("dark-mode");
                localStorage.setItem("theme", "dark");
                if (themeLabel) themeLabel.textContent = "Dark Mode";
            } else {
                document.body.classList.remove("dark-mode");
                localStorage.setItem("theme", "light");
                if (themeLabel) themeLabel.textContent = "Light Mode";
            }
        });
    }
});

/* =========================
   OTHER SETTINGS & TOUR LOGIC
========================== */
document.getElementById("languageSelect")?.addEventListener("change", (e) => {
    alert(`Language changed to ${e.target.value}`);
});

window.revealCards = function(selector, buttonId) {
    const cards = document.querySelectorAll(selector);
    cards.forEach((card, i) => {
        setTimeout(() => {
            card.classList.remove("hidden");
            card.classList.add("show");
        }, i * 150);
    });
    const btn = document.getElementById(buttonId);
    if (btn) btn.style.display = "none";
};

document.getElementById("loadMoreBenguet")?.addEventListener("click", () => {
    revealCards(".benguet-extra.hidden", "loadMoreBenguet");
});

    /* =========================
       AUTH MODAL LOGIC
    ========================== */
    const modal = document.getElementById("authModal");
    const form = document.getElementById("authForm");
    const switchText = document.getElementById("switchAuth");
    const nameField = document.getElementById("nameField");
    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const rememberMe = document.getElementById("rememberMe");

    let isSignup = false;

    if (localStorage.getItem("remembered") === "true") {
        if (modal) modal.style.display = "none";
        document.body.style.overflow = "auto";
        sections.forEach(s => {
            s.style.opacity = 1;
            s.style.transform = "translateY(0)";
            s.style.transition = "none";
        });
    } else {
        if (modal) {
            setTimeout(() => modal.classList.add("show"), 200);
            document.body.style.overflow = "hidden";
        }
    }

    if (switchText) {
        switchText.addEventListener("click", () => {
            isSignup = !isSignup;
            nameField.hidden = !isSignup;
            title.textContent = isSignup ? "Create Account" : "Welcome Back";
            subtitle.textContent = isSignup ? "Sign up to get started" : "Please log in to continue";
            switchText.textContent = isSignup ? "Already have an account? Log in" : "No account? Sign up now!";
        });
    }

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            if (rememberMe && rememberMe.checked) localStorage.setItem("remembered", "true");
            modal.classList.remove("show");
            setTimeout(() => modal.style.display = "none", 600);
            document.body.style.overflow = "auto";
            revealOnScroll();
        });
    }

    /* =========================
       TOUR CARD LOGIC
    ========================== */
    window.revealCards = function(selector, buttonId) {
        const cards = document.querySelectorAll(selector);
        cards.forEach((card, i) => {
            setTimeout(() => {
                card.classList.remove("hidden");
                card.classList.add("show");
            }, i * 150);
        });
        const btn = document.getElementById(buttonId);
        if (btn) btn.style.display = "none";
    };

    document.getElementById("loadMoreBenguet")?.addEventListener("click", () => {
        revealCards(".benguet-extra.hidden", "loadMoreBenguet");
    });

    const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.checked = true;
    themeLabel.textContent = "Dark Mode";
} else {
    themeLabel.textContent = "Light Mode";
}

themeToggle.addEventListener("change", function () {
    if (this.checked) {
        document.body.classList.add("dark-mode");
        themeLabel.textContent = "Dark Mode";
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        themeLabel.textContent = "Light Mode";
        localStorage.setItem("theme", "light");
    }
});

function toggleSettingsDropdown() {
    const dropdown = document.getElementById('settingsDropdown');
    dropdown.classList.toggle('active');
}

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    
    // Check for saved user preference
    if (localStorage.getItem('dark-mode') === 'enabled') {
        document.body.classList.add('dark-mode');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('dark-mode', 'enabled');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('dark-mode', 'disabled');
        }
    });
});

/* =========================
    BOOK NOW LOGIC (FIXED)
========================= */
const bookNowBtn = document.getElementById("bookNow");

if (bookNowBtn) {
    bookNowBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const bookingSection = document.getElementById("booking");
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}