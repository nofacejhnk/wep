/* ===== CUSTOM CURSOR (dot instant, ring lags) ===== */

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
});

function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, button, .skill-row").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
});

/* ===== SCROLL PROGRESS ===== */

const progress = document.querySelector(".scroll-progress");
const navEl = document.querySelector("nav");

function onScroll() {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progress.style.width = scrolled + "%";

    if (h.scrollTop > 40) {
        navEl.classList.add("scrolled");
    } else {
        navEl.classList.remove("scrolled");
    }

    revealOnScroll();
}

window.addEventListener("scroll", onScroll);

/* ===== SCROLL REVEAL ===== */

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

revealOnScroll();

/* ===== MAGNETIC BUTTONS ===== */

document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${relX * 0.18}px, ${relY * 0.35}px)`;
    });

    el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0, 0)";
    });
});

/* ===== TYPING STATUS (terminal cursor line already CSS-driven) ===== */
