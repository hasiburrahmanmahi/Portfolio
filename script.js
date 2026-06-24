// ==========================
// DARK / LIGHT MODE
// ==========================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("light-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }
    else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});

// ==========================
// TYPING ANIMATION
// ==========================

const typingText = document.getElementById("typing-text");

const words = [

    "AI Enthusiast",
    "Machine Learning Researcher",
    "Data Science Learner",
    "Python Developer",
    "CSE Undergraduate"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    }

    else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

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

// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const revealElements = document.querySelectorAll(

    ".section, .project-card, .skill-card, .achievement-card, .contact-card, .gallery-item"

);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.classList.add("active");
        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

// ==========================
// ACTIVE NAVBAR LINK
// ==========================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current =
                section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
                .includes(current)
        ) {

            link.classList.add("active");
        }

    });

});

// ==========================
// HERO IMAGE PARALLAX
// ==========================

const heroImage =
    document.querySelector(".hero-image img");

window.addEventListener("mousemove", (e) => {

    const x =
        (window.innerWidth / 2 - e.pageX) / 40;

    const y =
        (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
        `translate(${x}px,${y}px)`;
});

// ==========================
// SMOOTH BUTTON EFFECT
// ==========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform =
            "translateY(-5px)";
    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform =
            "translateY(0px)";
    });

});

// ==========================
// MOBILE MENU TOGGLE
// ==========================

const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.querySelector(".nav-links");

if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
        navLinksContainer.classList.toggle("open");
        const menuIcon = menuToggle.querySelector("i");
        if (navLinksContainer.classList.contains("open")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinksContainer.classList.remove("open");
            const menuIcon = menuToggle.querySelector("i");
            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }
        });
    });
}

// ==========================
// PARTICLE BACKGROUND
// ==========================

function initParticles() {
    const canvas = document.getElementById("hero-particles");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    const numberOfParticles = 65;

    // Set canvas size relative to hero
    function setCanvasSize() {
        const heroSection = document.getElementById("home");
        if (heroSection) {
            canvas.width = heroSection.offsetWidth;
            canvas.height = heroSection.offsetHeight;
        }
    }

    setCanvasSize();

    window.addEventListener("resize", () => {
        setCanvasSize();
        particlesArray = [];
        createParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1.2;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = document.body.classList.contains("light-mode")
                ? `rgba(2, 132, 199, ${Math.random() * 0.35 + 0.15})`
                : `rgba(0, 191, 255, ${Math.random() * 0.45 + 0.25})`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function connectParticles() {
        let opacityValue = 1;
        const maxDistance = 115;
        const isLightMode = document.body.classList.contains("light-mode");
        const connectionColor = isLightMode ? "2, 132, 199" : "0, 191, 255";

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                    + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

                if (distance < maxDistance * maxDistance) {
                    opacityValue = 1 - (distance / (maxDistance * maxDistance));
                    ctx.strokeStyle = `rgba(${connectionColor}, ${opacityValue * (isLightMode ? 0.08 : 0.16)})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animate);
    }

    // Adapt particle color on theme switch
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            setTimeout(() => {
                particlesArray.forEach(p => {
                    p.color = document.body.classList.contains("light-mode")
                        ? `rgba(2, 132, 199, ${Math.random() * 0.35 + 0.15})`
                        : `rgba(0, 191, 255, ${Math.random() * 0.45 + 0.25})`;
                });
            }, 80);
        });
    }

    createParticles();
    animate();
}

window.addEventListener("DOMContentLoaded", initParticles);

// Execute immediately if DOMContentLoaded has already fired
if (document.readyState === "complete" || document.readyState === "interactive") {
    initParticles();
}

// ==========================
// LIGHTBOX GALLERY
// ==========================

function openLightbox(element) {
    const img = element.querySelector("img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// Close lightbox with Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
});

console.log("Portfolio Loaded Successfully 🚀");