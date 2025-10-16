// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Video play functionality
document.querySelectorAll('.play-button').forEach(button => {
    button.addEventListener('click', function() {
        // This would typically open a video modal or redirect to YouTube
        alert('Video player would open here!');
    });
});

// Newsletter form submission
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const zip = this.querySelector('input[type="text"]').value;
    const country = this.querySelector('select').value;
    
    if (email) {
        alert('Thank you for signing up! We\'ll keep you updated on Maaneland news.');
        this.reset();
    } else {
        alert('Please enter a valid email address.');
    }
});

// Tour date hover effects
document.querySelectorAll('.tour-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.background = '#222';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.background = '#1a1a1a';
    });
});

// Merch item interactions
document.querySelectorAll('.merch-item button').forEach(button => {
    button.addEventListener('click', function() {
        const itemName = this.closest('.merch-item').querySelector('h3').textContent;
        alert(`${itemName} added to cart! (This is a demo)`);
    });
});

// Tour ticket button interactions
document.querySelectorAll('.tour-tickets button').forEach(button => {
    button.addEventListener('click', function() {
        const tourItem = this.closest('.tour-item');
        const venue = tourItem.querySelector('.tour-venue').textContent;
        const city = tourItem.querySelector('.tour-city').textContent;
        alert(`Redirecting to ticket purchase for ${venue} in ${city}!`);
    });
});

// Mobile menu toggle (for future mobile optimization)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Add some dynamic content loading simulation
window.addEventListener('load', function() {
    // Simulate loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.release-card, .tour-item, .video-item, .merch-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
