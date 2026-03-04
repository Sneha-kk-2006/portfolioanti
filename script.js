// Custom Cursor
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add some lag for the outline to make it feel smooth
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: 'forwards' });
});

// Mobile Navigation
const navToggle = document.querySelector('.mobile-nav-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    const isExpanded = nav.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);

    // Toggle icon
    const icon = navToggle.querySelector('i');
    if (isExpanded) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile nav when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.querySelector('i').classList.remove('fa-xmark');
        navToggle.querySelector('i').classList.add('fa-bars');
    });
});

// Header Scroll Effect
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Active Link highlighting on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Typing Effect
const typingText = document.querySelector('.typing-text');
const words = ["MERN Stack Developer.", "Tech Enthusiast.", "Problem Solver."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    const currentChar = currentWord.substring(0, charIndex);

    typingText.textContent = currentChar;

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(typeEffect, 1200);
    }
}
typeEffect();

// Global Connected Particles (Alive Wallpaper)
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');

function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeBgCanvas);
resizeBgCanvas();

const bgParticles = [];
const numBgParticles = 150; // Increased density

class BgParticle {
    constructor() {
        this.x = Math.random() * bgCanvas.width;
        this.y = Math.random() * bgCanvas.height;
        this.size = Math.random() * 2.5; // Slightly larger
        this.speedX = (Math.random() - 0.5) * 0.8; // Slightly faster
        this.speedY = (Math.random() - 0.5) * 0.8;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > bgCanvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > bgCanvas.height) this.speedY *= -1;
    }
    draw() {
        bgCtx.fillStyle = 'rgba(212, 175, 55, 0.8)'; // Brighter Gold
        bgCtx.beginPath();
        bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        bgCtx.fill();
    }
}


function initBgParticles() {
    for (let i = 0; i < numBgParticles; i++) {
        bgParticles.push(new BgParticle());
    }
}
initBgParticles();

function animateBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let i = 0; i < bgParticles.length; i++) {
        bgParticles[i].update();
        bgParticles[i].draw();

        // Connect
        for (let j = i; j < bgParticles.length; j++) {
            const dx = bgParticles[i].x - bgParticles[j].x;
            const dy = bgParticles[i].y - bgParticles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                bgCtx.beginPath();
                bgCtx.strokeStyle = `rgba(212, 175, 55, ${0.1 - dist / 1500})`;
                bgCtx.lineWidth = 0.5;
                bgCtx.moveTo(bgParticles[i].x, bgParticles[i].y);
                bgCtx.lineTo(bgParticles[j].x, bgParticles[j].y);
                bgCtx.stroke();
            }
        }
    }
    requestAnimationFrame(animateBg);
}
animateBg();

// 3D Tilt Effect
const cards = document.querySelectorAll('.project-card, .service-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;

        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;

        const rotateX = (mouseY / cardRect.height) * 20; // Max rotation deg
        const rotateY = -(mouseX / cardRect.width) * 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});


// Golden Fluid Cursor Effect
const fluidCanvas = document.getElementById('fluid-canvas');
const fCtx = fluidCanvas.getContext('2d');
let fluidParticles = [];

function resizeFluidCanvas() {
    fluidCanvas.width = window.innerWidth;
    fluidCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFluidCanvas);
resizeFluidCanvas();

class FluidParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 1; // Tiny particles
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        // Golden shades
        const lightness = Math.random() * 40 + 40; // 40-80%
        this.color = `hsl(45, 100%, ${lightness}%)`;
        this.life = 100;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 2;
        if (this.size > 0.1) this.size -= 0.05;
    }
    draw() {
        fCtx.fillStyle = this.color;
        fCtx.globalAlpha = this.life / 100;
        fCtx.beginPath();
        fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.globalAlpha = 1;
    }
}

function handleFluid(e) {
    // Spawn more particles for "fluid" feel
    for (let i = 0; i < 5; i++) {
        fluidParticles.push(new FluidParticle(e.clientX, e.clientY));
    }
}
window.addEventListener('mousemove', handleFluid);

function animateFluid() {
    fCtx.clearRect(0, 0, fluidCanvas.width, fluidCanvas.height);
    for (let i = 0; i < fluidParticles.length; i++) {
        fluidParticles[i].update();
        fluidParticles[i].draw();

        if (fluidParticles[i].life <= 0 || fluidParticles[i].size <= 0.1) {
            fluidParticles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animateFluid);
}
animateFluid();
