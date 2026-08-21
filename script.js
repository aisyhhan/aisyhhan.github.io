// Menambahkan efek bayangan pada navbar saat discroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

// Smooth Scroll untuk navigasi (opsional jika scroll-behavior di CSS sudah aktif)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Menu navigasi mobile
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        mobileMenu.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        mobileMenu.querySelector('i').className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileMenu.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-label', 'Buka menu navigasi');
            mobileMenu.querySelector('i').className = 'fas fa-bars';
        });
    });
}

// Simple Animation saat Skill Card muncul (opsional)
const cards = document.querySelectorAll('.skill-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.5s ease-out";
    observer.observe(card);
});

// Slider drag / scroll behavior untuk projek dan sertifikat
function setupSlider(sliderSelector, trackSelector, prevSelector, nextSelector, cardSelector) {
    const slider = document.querySelector(sliderSelector);
    const track = document.querySelector(trackSelector);
    const prevButton = document.querySelector(prevSelector);
    const nextButton = document.querySelector(nextSelector);

    if (!slider || !track) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const scrollAmount = () => {
        const firstCard = track.querySelector(cardSelector);
        return firstCard ? firstCard.getBoundingClientRect().width + 24 : 320;
    };

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            slider.scrollBy({
                left: -scrollAmount(),
                behavior: 'smooth'
            });
        });
    }

    if (nextButton) {
        nextButton.addEventListener('click', () => {
            slider.scrollBy({
                left: scrollAmount(),
                behavior: 'smooth'
            });
        });
    }

    slider.addEventListener('pointerdown', (e) => {
        isDown = true;
        slider.classList.add('dragging');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('pointerleave', () => {
        isDown = false;
        slider.classList.remove('dragging');
    });

    slider.addEventListener('pointerup', () => {
        isDown = false;
        slider.classList.remove('dragging');
    });

    slider.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.6;
        slider.scrollLeft = scrollLeft - walk;
    });
}

setupSlider('.project-slider', '.project-track', '.prev-btn', '.next-btn', '.project-card');
setupSlider('.certificate-slider', '.certificate-track', '.cert-prev-btn', '.cert-next-btn', '.certificate-card');
