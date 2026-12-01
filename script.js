
/* =========================================
   NEHA AJMANI - WEBSITE INTERACTIONS
========================================= */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const preloader = document.getElementById("preloader");
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-links a");
    const topButton = document.getElementById("topButton");
    const sections = document.querySelectorAll("main section[id]");
    const photoLightbox = document.getElementById("photoLightbox");
    const photoLightboxImage = document.getElementById("photoLightboxImage");
    const photoLightboxClose = document.getElementById("photoLightboxClose");

    // PHOTO LIGHTBOX
    function openPhoto(photo) {
        photoLightboxImage.src = photo.src;
        photoLightboxImage.alt = photo.alt;
        photoLightbox.showModal();
    }

    document.querySelectorAll(".zoomable-photo").forEach(photo => {
        photo.addEventListener("click", () => {
            openPhoto(photo);
        });

        photo.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openPhoto(photo);
            }
        });
    });

    photoLightboxClose.addEventListener("click", () => {
        photoLightbox.close();
    });

    photoLightbox.addEventListener("click", event => {
        if (event.target === photoLightbox) {
            photoLightbox.close();
        }
    });

    // PRELOADER
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hidden");
        }, 600);
    });

    // FALLBACK FOR LOADING
    setTimeout(() => {
        preloader.classList.add("hidden");
    }, 3000);


    // MOBILE NAVIGATION
    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        document.body.classList.toggle("menu-open", isOpen);

    });

    // CLOSE MENU AFTER CLICKING A LINK
    navItems.forEach(link => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });


    // SCROLL EFFECTS
    function handleScroll() {

        const scrollPosition = window.scrollY;

        // STICKY HEADER
        if (scrollPosition > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // BACK TO TOP BUTTON
        if (scrollPosition > 500) {
            topButton.classList.add("visible");
        } else {
            topButton.classList.remove("visible");
        }

        // ACTIVE NAVIGATION LINK
        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 180;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("show");
        });

    }


    // BACK TO TOP
    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // CURRENT YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();


    // FLOATING FLOWER PARTICLES
    function createFlower() {

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const flower = document.createElement("span");
        flower.classList.add("flower-particle");

        const flowers = ["✿", "❀", "✧", "♡"];

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.position = "fixed";
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.top = "-30px";
        flower.style.fontSize = (12 + Math.random() * 12) + "px";
        flower.style.color = Math.random() > 0.5
            ? "#e7a1bb"
            : "#e8c46c";

        flower.style.opacity = "0.55";
        flower.style.pointerEvents = "none";
        flower.style.zIndex = "999";
        flower.style.transition =
            "transform 7s linear, opacity 7s linear";

        document.body.appendChild(flower);

        requestAnimationFrame(() => {

            flower.style.transform =
                `translateY(${window.innerHeight + 80}px) rotate(360deg)`;

            flower.style.opacity = "0";

        });

        setTimeout(() => {
            flower.remove();
        }, 7500);

    }

    // PARTICLE INTERVAL
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        setInterval(() => {

            // Keep the number of decorative elements limited.
            if (document.querySelectorAll(".flower-particle").length >= 12) {
                return;
            }

            createFlower();

        }, 1600);

    }

    // KEYBOARD ACCESSIBILITY
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

});
