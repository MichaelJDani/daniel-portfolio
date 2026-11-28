
// Mobile hamburger navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("is-open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("is-open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navLinks.classList.remove("is-open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}



const MY_EMAIL = "ozordanielmichael@gmail.com";

// Connect form: opens the visitor's mail client with a HIS message
const connectForm = document.getElementById("connect-form");
if (connectForm) {
    connectForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailInput = document.getElementById("visitor-email");
        const visitorEmail = emailInput.value.trim();

        if (!visitorEmail) return;

        const subject = encodeURIComponent("Let's Connect");
        const body = encodeURIComponent(
            `Hello Daniel,\n\nI'd like to connect with you.\n\nMy email address is: ${visitorEmail}`
        );

        window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;

        connectForm.reset();
    });
}


// Mobile gallery indicators
const gallery = document.querySelector(".gallery-grid");
const galleryDots = document.querySelectorAll(".gallery-dot");

if (gallery && galleryDots.length) {
    gallery.addEventListener("scroll", function () {
        const itemWidth =
            gallery.querySelector(".gallery-item").offsetWidth + 12;

        const activeIndex = Math.round(
            gallery.scrollLeft / itemWidth
        );

        galleryDots.forEach(function (dot, index) {
            dot.classList.toggle("active", index === activeIndex);
        });
    });
}



// Footer year
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
