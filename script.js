
// =================================
// NENSI CHAUHAN - PORTFOLIO JAVASCRIPT
// =================================

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        }
    });
}

// Animated Skills Progress Bars
const skillBars = document.querySelectorAll(".progress-fill");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.getAttribute("data-progress");

            entry.target.style.width = progress + "%";

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

skillBars.forEach(bar => {
    observer.observe(bar);
});

// Automatic Footer Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
// =================================
// EMAILJS CONTACT FORM
// =================================

emailjs.init({
    publicKey: "rmf2Lv1fPFyLiArsd"
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formMessage.textContent = "Sending your message...";
        formMessage.style.color = "#087f70";

        emailjs.sendForm(
            "service_zssepat",
            "template_uzaexuq",
            contactForm
        )
        .then(function() {
            formMessage.textContent =
                "Thank you! Your message has been sent successfully. ❤️";

            formMessage.style.color = "#087f70";
            contactForm.reset();
        })
        .catch(function(error) {
            console.error("EmailJS Error:", error);

            formMessage.textContent =
                "Message could not be sent. Please try again.";

            formMessage.style.color = "red";
        });
    });
}

// NAVBAR ACTIVE LINK
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop && 
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});
