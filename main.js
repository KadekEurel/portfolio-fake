// Intersection Observer for Scroll Reveals
const revealElements = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

revealElements.forEach(el => revealObserver.observe(el));

// Parallax Effects
const heroTexts = document.querySelectorAll('.hero .reveal-text');
const parallaxImages = document.querySelectorAll('.parallax-img .img-placeholder');

function animate() {
    updateScrollParallax();
    requestAnimationFrame(animate);
}
animate();

function updateScrollParallax() {
    const scrollY = window.scrollY;
    
    // Hero Text Parallax
    heroTexts.forEach(el => {
        const speed = el.getAttribute('data-speed') || 0.4;
        el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
    
    // Image Parallax
    parallaxImages.forEach(img => {
        const parent = img.parentElement;
        const rect = parent.getBoundingClientRect();
        
        // Only animate if in viewport
        if(rect.top < window.innerHeight && rect.bottom > 0) {
            const parentCenter = rect.top + rect.height / 2;
            const viewportCenter = window.innerHeight / 2;
            const offset = parentCenter - viewportCenter;
            
            const speed = parent.getAttribute('data-speed') || 0.15;
            img.style.transform = `translate3d(0, ${offset * speed}px, 0)`;
        }
    });
}

// 3D Tilt Effect for Glass Cards
const tiltElements = document.querySelectorAll('.glass-hero, .project-card');

tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        el.style.transition = 'none';
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.transform = '';
        el.style.transition = 'transform 0.5s ease';
    });
});

// Magnetic Hover Effect for Links
const magneticLinks = document.querySelectorAll('nav .links a, .social-links a');

magneticLinks.forEach(link => {
    link.addEventListener('mousemove', (e) => {
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = `translate(0px, 0px)`;
    });
});
