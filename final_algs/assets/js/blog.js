// Mobile Navigation
function setupMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('active');
      });
    }
  }
  
  // Smooth scrolling for anchor links
  function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }
  
  // Initialize all functions when DOM loads
  document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupSmoothScrolling();
    
    // Initialize page-specific scripts
    if (document.querySelector('.team-grid')) initTeamPage();
    if (document.getElementById('contact-form')) initContactForm();
  });
  
  // Team Page Functionality
  function initTeamPage() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
      });
    });
    
    // Filter functionality
    const filterButtons = document.querySelectorAll('[data-filter]');
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filterValue = button.dataset.filter;
        
        teamCards.forEach(card => {
          if (filterValue === 'all' || card.dataset.practice === filterValue) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
  
  // Contact Form Functionality
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });
      
      // Here you would normally send to a server
      console.log('Form submitted:', data);
      alert('Thank you for your message! We will contact you soon.');
      form.reset();
    });
  }
  //article smooth
  
  // TOC toggle functionality
document.querySelectorAll('.js-toc-toggle').forEach(toggle => {
toggle.addEventListener('click', () => {
const toc = document.querySelector('.js-toc');
const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

toggle.setAttribute('aria-expanded', !isExpanded);
toc.classList.toggle('is-collapsed');
toggle.querySelector('i').classList.toggle('fa-chevron-up');
toggle.querySelector('i').classList.toggle('fa-chevron-down');
});
});

// Highlight current section in TOC while scrolling
window.addEventListener('scroll', () => {
const sections = document.querySelectorAll('section[id]');
const scrollPosition = window.scrollY + 100;

sections.forEach(section => {
const sectionTop = section.offsetTop;
const sectionHeight = section.offsetHeight;
const sectionId = section.getAttribute('id');

if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
  document.querySelector(`.c-toc__item[data-section="${sectionId}"] .c-toc__link`).classList.add('is-active');
} else {
  document.querySelector(`.c-toc__item[data-section="${sectionId}"] .c-toc__link`).classList.remove('is-active');
}
});
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
e.preventDefault();

const targetId = this.getAttribute('href');
const targetElement = document.querySelector(targetId);

if (targetElement) {
  window.scrollTo({
      top: targetElement.offsetTop - 80,
      behavior: 'smooth'
  });
  
  // Update URL without page jump
  history.pushState(null, null, targetId);
}
});
});
