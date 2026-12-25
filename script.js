
// ==============================
// 1. Smooth Navigation
// ==============================

document.querySelectorAll('.nav-links a, .logo, .nav-button, .hero-buttons a').forEach(link => {

    link.addEventListener('click', function (event) {

        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });

});


// ==============================
// 2. Reveal Sections on Scroll
// ==============================

const revealElements = document.querySelectorAll(
    '.section-heading, .about-content, .skill-card, .project-card, .contact'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ==============================
// 3. Dynamic Footer Year
// ==============================

const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Portfolio. Built with HTML, CSS & JavaScript.`;
}


// ==============================
// 4. Active Navigation Link
// ==============================

const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active-link');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active-link');
        }

    });

});
