document.addEventListener("DOMContentLoaded", () => {

    // Header Animation (Runs on both pages)
    gsap.to("header", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Page Specific Animations
    if (document.querySelector('.about-card')) {
        // Index Page
        gsap.to(".about-card", {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "back.out(1.7)", // Bouncy effect
            delay: 0.3
        });
    }

    if (document.querySelector('.social-grid')) {
        // Social Page
        gsap.to(".social-card", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            delay: 0.3
        });
    }

    // Footer Button Animation (Runs on both pages)
    gsap.to("footer", {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.8,
        ease: "power2.out"
    });

    // Hover effects
    const elementsToAnimate = document.querySelectorAll('.btn, .social-card');
    elementsToAnimate.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(el, { scale: 1.05, duration: 0.2 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, { scale: 1, duration: 0.2 });
        });
    });
});

// Initial states to avoid flash of unstyled content
gsap.set("header", { y: -20 });
gsap.set(".about-card", { y: 50 });
gsap.set(".social-card", { y: 30, opacity: 0 }); // Ensure opacity 0 for staggered from to work nicely if we used from, but here using to with opacity init in CSS
gsap.set("footer", { y: 20 });
