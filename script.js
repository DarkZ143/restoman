// --- 1. Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- 2. Mobile/Tablet Hamburger Toggle System ---
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
});

// Manage active underlines and auto-close drawers on link selections
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Update active class indicators
        document.querySelector('.nav-link.active')?.classList.remove('active');
        link.classList.add('active');

        // Close sidebar if picking an entry inside responsive views
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
    });
});


// --- 3. Initial GSAP Entrance Animations ---
const tl = gsap.timeline();

tl.from("header", { y: -50, opacity: 0, duration: 1, ease: "power3.out" })
    .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
    .from(".hero-title", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
    .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
    .from(".contact-link", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");


// --- 4. Hero Slider Implementation ---
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let isAnimating = false;

function goToSlide(index) {
    if (isAnimating || index === currentSlide) return;
    isAnimating = true;

    gsap.to(slides[currentSlide], {
        opacity: 0,
        duration: 1,
        ease: "power2.inOut"
    });
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    gsap.to(slides[currentSlide], {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => { isAnimating = false; }
    });
    dots[currentSlide].classList.add('active');
}

let slideInterval = setInterval(() => {
    let nextSlide = (currentSlide + 1) % slides.length;
    goToSlide(nextSlide);
}, 6000);

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        goToSlide(index);

        slideInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % slides.length;
            goToSlide(nextSlide);
        }, 6000);
    });
});

// --- 5. Smooth Menu Tab Switch System (GSAP) ---
const tabButtons = document.querySelectorAll('.tab-btn');
const menuPanels = document.querySelectorAll('.menu-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. Exit early if clicking the already open tab
        if (button.classList.contains('active')) return;

        const targetId = button.getAttribute('data-target');
        const targetPanel = document.getElementById(targetId);

        // Safety check: Make sure the target panel actually exists in the HTML
        if (!targetPanel) {
            console.error(`Menu panel with id "${targetId}" not found.`);
            return;
        }

        // 2. Swap Active States for Buttons
        const currentActiveButton = document.querySelector('.tab-btn.active');
        if (currentActiveButton) currentActiveButton.classList.remove('active');
        button.classList.add('active');

        // 3. Find the currently visible panel
        const activePanel = document.querySelector('.menu-panel.active');

        if (activePanel) {
            // Animate out the currently active panel
            gsap.to(activePanel, {
                opacity: 0,
                y: -15,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => {
                    activePanel.classList.remove('active');
                    switchPanel(targetPanel);
                }
            });
        } else {
            // Fallback: If no panel has the active class, just show the target immediately
            switchPanel(targetPanel);
        }
    });
});

// Helper function to animate the incoming panel
function switchPanel(panel) {
    panel.classList.add('active');

    // Reset initial state before animating in
    gsap.set(panel, { display: "grid", opacity: 0, y: 15 });

    // Animate the panel grid in
    gsap.to(panel, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
    });

    // Staggered reveal effect for individual rows
    const items = panel.querySelectorAll('.menu-item');
    if (items.length > 0) {
        gsap.fromTo(items,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power1.out" }
        );
    }
}


// --- 6. Testimonial Slider System (GSAP) ---
const tSlides = document.querySelectorAll('.testimonial-slide');
const tDots = document.querySelectorAll('.t-dot');
let currentTestimonial = 0;
let isTestimonialAnimating = false;

function goToTestimonial(index) {
    if (isTestimonialAnimating || index === currentTestimonial) return;
    isTestimonialAnimating = true;

    const currentSlide = tSlides[currentTestimonial];
    const nextSlide = tSlides[index];

    // Fade out current text slide cleanly
    gsap.to(currentSlide, {
        opacity: 0,
        y: -10,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
            currentSlide.classList.remove('active');
            tDots[currentTestimonial].classList.remove('active');

            // Swap focus tracking configurations
            currentTestimonial = index;

            // Prepare next element position tracking states natively
            nextSlide.classList.add('active');
            tDots[currentTestimonial].classList.add('active');
            gsap.set(nextSlide, { opacity: 0, y: 10 });

            // Fade and elevate slide text in smoothly
            gsap.to(nextSlide, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
                onComplete: () => { isTestimonialAnimating = false; }
            });
        }
    });
}

// Auto roll rotation loop timer (7-second intervals)
let testimonialInterval = setInterval(() => {
    let nextIndex = (currentTestimonial + 1) % tSlides.length;
    goToTestimonial(nextIndex);
}, 7000);

// Setup click logic for structural dots tracking
tDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(testimonialInterval); // Reset auto-timer tracking on direct user inputs
        goToTestimonial(index);

        // Re-ignite cycle clocks once click sequences complete
        testimonialInterval = setInterval(() => {
            let nextIndex = (currentTestimonial + 1) % tSlides.length;
            goToTestimonial(nextIndex);
        }, 7000);
    });
});

// --- 7. Scroll to Top Button ---
const scrollToTopBtn = document.getElementById('scrollToTop');

