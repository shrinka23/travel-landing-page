// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(
  ".country__card, .banner__content, .header__content"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("show");
    } else {
      el.classList.remove("show");
    }
  });
}

// Navbar scroll effect
function handleNavScroll() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

// Image lazy loading enhancement
function initLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// ===== Smooth Scroll Buttons =====
function initSmoothScroll() {
  document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Different scroll behavior based on button context
      if (btn.textContent.includes('Read more')) {
        document.querySelector('.journey__container').scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      } else if (btn.textContent.includes('See Tours')) {
        document.querySelector('.map__container').scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      } else {
        window.scrollBy({
          top: window.innerHeight,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===== Extra Info on Hover (Destinations) =====
function initCardHoverEffects() {
  const countryCards = document.querySelectorAll(".country__card");

  countryCards.forEach((card) => {
    const info = document.createElement("p");
    info.className = "extra-info";
    info.innerText = "This place is known for its stunning views and unforgettable experiences!";
    info.style.cssText = `
      display: none;
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
      color: #444;
      background: rgba(255, 255, 255, 0.95);
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      margin: 0;
      border-radius: 0 0 12px 12px;
    `;

    card.style.position = 'relative';
    card.appendChild(info);

    card.addEventListener("mouseenter", () => {
      info.style.display = "block";
      info.style.opacity = "0";
      setTimeout(() => {
        info.style.transition = "opacity 0.5s ease";
        info.style.opacity = "1";
      }, 50);
    });

    card.addEventListener("mouseleave", () => {
      info.style.opacity = "0";
      setTimeout(() => {
        info.style.display = "none";
      }, 300);
    });
  });
}

// Performance optimization
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Initialize all functionality
function init() {
  // Initial animations
  revealOnScroll();
  
  // Event listeners with throttling for performance
  window.addEventListener('scroll', throttle(() => {
    revealOnScroll();
    handleNavScroll();
  }, 100));
  
  window.addEventListener('load', () => {
    revealOnScroll();
    handleNavScroll();
    initLazyLoading();
  });

  // Initialize other features
  initSmoothScroll();
  initCardHoverEffects();
}

// Start the application
document.addEventListener('DOMContentLoaded', init);

// Error handling for images
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG') {
    e.target.style.display = 'none';
    console.warn('Image failed to load:', e.target.src);
  }
}, true);