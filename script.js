// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Handle smooth scrolling and close menu when a link is clicked
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle anchor links
        if (href && href.startsWith('#')) {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Close menu if on mobile
                if (hamburger && navMenu) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
                
                // Smooth scroll to target with custom animation
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 80;
                const startPosition = window.scrollY;
                const distance = targetPosition - startPosition;
                const duration = 1000; // 1 second animation
                let start = null;
                
                function easeInOutCubic(t) {
                    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                }
                
                function smoothScroll(currentTime) {
                    if (start === null) start = currentTime;
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const ease = easeInOutCubic(progress);
                    
                    window.scrollTo(0, startPosition + distance * ease);
                    
                    if (elapsed < duration) {
                        requestAnimationFrame(smoothScroll);
                    }
                }
                
                requestAnimationFrame(smoothScroll);
            }
        } else {
            // Close menu if hamburger is visible (mobile view)
            if (hamburger && navMenu) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// Carousel Scroll Function - Optimized for performance
function scrollCarousel(direction) {
    const carousel = document.querySelector('.carousel-track');
    if (!carousel) return;

    const scrollAmount = 350;
    // Use regular scroll without smooth behavior for better performance
    if (direction === 'left') {
        carousel.scrollLeft -= scrollAmount;
    } else {
        carousel.scrollLeft += scrollAmount;
    }
}

// Certificate View Modal
function viewCertificate(button) {
    const certCard = button.closest('.cert-card');
    const certImage = certCard.querySelector('.cert-image img');
    const certTitle = certCard.querySelector('h3').textContent;

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        display: flex;
        position: fixed;
        z-index: 2000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        position: relative;
        background-color: #1a1a1a;
        padding: 2rem;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        border: 2px solid #d4af37;
        animation: slideUp 0.3s ease;
    `;

    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        right: 1.5rem;
        top: 1rem;
        font-size: 2rem;
        font-weight: bold;
        color: #d4af37;
        cursor: pointer;
        transition: all 0.3s ease;
    `;

    closeBtn.onmouseover = () => closeBtn.style.transform = 'scale(1.2)';
    closeBtn.onmouseout = () => closeBtn.style.transform = 'scale(1)';

    const img = document.createElement('img');
    img.src = certImage.src;
    img.style.cssText = `
        width: 100%;
        border-radius: 10px;
        margin-bottom: 1rem;
    `;

    const title = document.createElement('h2');
    title.textContent = certTitle;
    title.style.cssText = `
        color: #d4af37;
        margin-bottom: 1rem;
        text-align: center;
    `;

    const description = document.createElement('p');
    description.textContent = 'This is a professional certification credential that demonstrates expertise and commitment to professional development.';
    description.style.cssText = `
        color: #e8e6e1;
        text-align: center;
        line-height: 1.6;
    `;

    modalContent.appendChild(closeBtn);
    modalContent.appendChild(img);
    modalContent.appendChild(title);
    modalContent.appendChild(description);
    modal.appendChild(modalContent);

    document.body.appendChild(modal);

    function closeModal() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }

    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeModal();
        }
    };
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements that should animate on scroll
document.querySelectorAll('.skill-card, .education-card, .cert-card, .project-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Use native smooth scroll behavior with reduced overhead
// Removed custom bounce animation to improve scroll performance

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                const offsetTop = element.offsetTop - 70;
                bounceScroll(offsetTop);
            }
        }
    });
});

// Add keyframe animations to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Active nav link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#d4af37';
        } else {
            link.style.color = '#e8e6e1';
        }
    });
});
