/* ==========================================
   PORTFOLIO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       DARK MODE
    ========================================== */

    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {

        // Load saved theme
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark");
            themeToggle.textContent = "☀";
        }

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {

                localStorage.setItem("theme", "dark");
                themeToggle.textContent = "☀";

            } else {

                localStorage.setItem("theme", "light");
                themeToggle.textContent = "🌙";

            }

        });

    }

    /* ==========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(link => {

        const href = link.getAttribute("href");

        if (
            href === currentPage ||
            (currentPage === "" && href === "index.html")
        ) {
            link.classList.add("active");
        }

    });

    /* ==========================================
       SMOOTH SCROLL
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /* ==========================================
       CONTACT FORM
    ========================================== */

    const form = document.getElementById("contact-form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {

                alert("Please fill all required fields.");

                return;

            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }

            alert("🎉 Thank you! Your message has been sent successfully.");

            form.reset();

        });

    }

    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".card, .hero-content, .hero-image"
    );

    function revealOnScroll() {

        revealElements.forEach(el => {

            const windowHeight = window.innerHeight;

            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {

                el.style.opacity = "1";
                el.style.transform = "translateY(0)";

            }

        });

    }

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all 0.8s ease";

    });

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    /* ==========================================
       STICKY NAVBAR SHADOW
    ========================================== */

    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            navbar.style.boxShadow =
                "0 8px 25px rgba(0,0,0,.35)";

        } else {

            navbar.style.boxShadow = "none";

        }

    });

    /* ==========================================
       BACK TO TOP BUTTON
    ========================================== */

    const backTop = document.getElementById("backToTop");

    if (backTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {

                backTop.style.display = "flex";

            } else {

                backTop.style.display = "none";

            }

        });

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* ==========================================
       TYPING EFFECT (Optional)
    ========================================== */

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        const words = [

            "Web Developer",

            "Java Programmer",

            "Web Designer",

            "AWS Learner"

        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typingElement.textContent =
                    currentWord.substring(0, charIndex++);

                if (charIndex > currentWord.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1500);

                    return;

                }

            } else {

                typingElement.textContent =
                    currentWord.substring(0, charIndex--);

                if (charIndex === 0) {

                    deleting = false;

                    wordIndex++;

                    if (wordIndex >= words.length) {

                        wordIndex = 0;

                    }

                }

            }

            setTimeout(typeEffect, deleting ? 60 : 120);

        }

        typeEffect();

    }

});