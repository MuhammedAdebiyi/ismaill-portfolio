const sectionFade = document.querySelectorAll('.section-fade');
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const heroIntro = document.querySelector('.hero-intro');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const open = nav.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('nav-open') &&
            !nav.contains(event.target) &&
            !event.target.closest('.nav-toggle')
        ) {
            nav.classList.remove('nav-open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

// Parallax effect for hero
let ticking = false;
function updateParallax() {
    if (!ticking) {
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            if (heroIntro) {
                heroIntro.style.transform = `translateY(${rate}px)`;
            }
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', updateParallax);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    },
    {
        threshold: 0.18,
    }
);

sectionFade.forEach((section) => revealObserver.observe(section));

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navLinks.forEach((link) => {
                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === `#${entry.target.id}`
                    );
                });
            }
        });
    },
    {
        threshold: 0.5,
    }
);

sections.forEach((section) => sectionObserver.observe(section));
