(function ($) {
    "use strict";
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    
    
    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 90) {
            $('.nav-bar').addClass('nav-sticky');
            $('.carousel, .page-header').css("margin-top", "73px");
        } else {
            $('.nav-bar').removeClass('nav-sticky');
            $('.carousel, .page-header').css("margin-top", "0");
        }
    });
    
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });


    // Testimonials carousel
    $(".testimonials-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
    
    // Blogs carousel
    $(".blog-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
    
    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });

    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('filter-active');
        $(this).addClass('filter-active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });
    
})(jQuery);

document.addEventListener("DOMContentLoaded", function() {
    // Initialize all YouTube players
    document.querySelectorAll('.youtube-player').forEach(function(player) {
        // Create thumbnail image
        const img = document.createElement('img');
        img.src = `https://img.youtube.com/vi/${player.dataset.id}/maxresdefault.jpg`;
        img.alt = 'YouTube video thumbnail';
        
        // Create play button
        const playBtn = document.createElement('div');
        playBtn.className = 'play';
        
        // Append elements
        player.appendChild(img);
        player.appendChild(playBtn);
        
        // Add click handler
        player.addEventListener('click', function() {
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube.com/embed/${player.dataset.id}?autoplay=1&rel=0`;
            iframe.frameBorder = '0';
            iframe.allowFullscreen = true;
            iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
            
            // Replace player contents with iframe
            player.innerHTML = '';
            player.appendChild(iframe);
        });
    });
});
 // Modal functionality
 const modal = document.getElementById('consultModal');
 const modalTitle = document.getElementById('modalTitle');
 const modalMessage = document.getElementById('modalMessage');
 const whatsappLink = document.getElementById('whatsappLink');
 const closeBtn = document.querySelector('.close-btn');
 let selectedService = '';

 // Open modal
 document.querySelectorAll('.quick-consult').forEach(button => {
     button.addEventListener('click', function() {
         selectedService = this.getAttribute('data-service');
         modal.style.display = 'flex';
         document.body.style.overflow = 'hidden';
         
         const serviceTitles = {
             'litigation': 'Litigation',
             'corporate': 'Corporate Law',
             'family': 'Family Law',
             'real-estate': 'Real Estate',
             'ip': 'Intellectual Property',
             'estate': 'Estate Planning'
         };
         
         modalTitle.textContent = `${serviceTitles[selectedService]} Consultation`;
         modalMessage.textContent = `Get expert advice for your ${serviceTitles[selectedService]} matter.`;
         
         const msg = `Hello, I need help with ${serviceTitles[selectedService]} services.`;
         const phone = "201070264606"; // REPLACE with your WhatsApp number
         whatsappLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
     });
 });

 // Close modal
 closeBtn.addEventListener('click', () => {
     modal.style.display = 'none';
     document.body.style.overflow = 'auto';
 });

 window.addEventListener('click', e => {
     if (e.target === modal) {
         modal.style.display = 'none';
         document.body.style.overflow = 'auto';
     }
 });

 // Form submission
 document.getElementById('consultForm').addEventListener('submit', function(e) {
     e.preventDefault();
   
     const name = document.getElementById('userName').value.trim();
     const email = document.getElementById('userEmail').value.trim();
     const message = document.getElementById('userMsg').value.trim();
   
     // Show loading state
     const submitBtn = this.querySelector('button');
     submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
     submitBtn.disabled = true;
   
     // Simulate form submission (replace with actual AJAX)
     setTimeout(() => {
         // Success message
         modal.innerHTML = `
             <div style="text-align: center; padding: 2rem;">
                 <i class="fas fa-check-circle" style="color: #25D366; font-size: 3rem;"></i>
                 <h3>Request Sent!</h3>
                 <p>We'll contact you within 1 business day.</p>
                 <button onclick="modal.style.display='none'; document.body.style.overflow='auto'" 
                         style="margin-top: 1rem; background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                     Close
                 </button>
             </div>
         `;
     }, 1500);
 });

 // Helper function
 function capitalize(word) {
     return word.charAt(0).toUpperCase() + word.slice(1);
 }
// Testimonial Carousel
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.js-testimonial-slide');
    const dots = document.querySelectorAll('.js-carousel-dot');
    let currentIndex = 0;
    
    function showSlide(index) {
      slides.forEach(slide => {
        slide.classList.remove('is-active', 'is-next', 'is-prev');
      });
      
      dots.forEach(dot => dot.classList.remove('is-active'));
      dots[index].classList.add('is-active');
      
      slides[index].classList.add('is-active');
      slides[(index + 1) % slides.length].classList.add('is-next');
      slides[(index - 1 + slides.length) % slides.length].classList.add('is-prev');
    }
    
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentIndex = index;
        showSlide(currentIndex);
      });
    });
    
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }, 5000);
    
    showSlide(0);
    
    // Accordion Functionality
    const accordionTitles = document.querySelectorAll('[data-toggle="accordion"]');
    let lastClickedTitle = null;
    
    accordionTitles.forEach(title => {
      const target = document.querySelector(title.getAttribute('href'));
      
      title.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Check if this item is currently open
        const wasOpen = target.classList.contains('is-open');
        
        // Close all other items
        document.querySelectorAll('.accordion-content.is-open').forEach(content => {
          if (content !== target) {
            content.classList.remove('is-open');
            const associatedTitle = document.querySelector(`[href="#${content.id}"]`);
            associatedTitle.classList.remove('is-active', 'is-persistent');
          }
        });
        
        // Toggle current item
        target.classList.toggle('is-open');
        this.classList.toggle('is-active');
        
        // Update persistent state
        accordionTitles.forEach(t => t.classList.remove('is-persistent'));
        
        if (!wasOpen && !target.classList.contains('is-open')) {
          // Item was closed without being opened (shouldn't happen)
          this.classList.remove('is-persistent');
        } else if (!target.classList.contains('is-open')) {
          // Item was just closed - add persistent state
          this.classList.add('is-persistent');
        }
        
        lastClickedTitle = this;
      });
    });
  });

  //js for nav-bar
        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');

        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Sticky Navbar on Scroll
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        // Load navbar
        fetch('nav-bar.html')
            .then(response => response.text())
            .then(data => {
                document.getElementById('navbar-container').innerHTML = data;
                console.log(data)
                initializeNavbar(); // Call this after loading
            });

        // Load footer
        fetch('footer.html')
            .then(response => response.text())
            .then(data => {
                document.getElementById('footer-container').innerHTML = data;
                initializeNavbar(); // Call this after loading
            });

        // Initialize navbar functionality
        function initializeNavbar() {
            // Mobile Menu Toggle
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const navMenu = document.getElementById('navMenu');

            if (mobileMenuBtn && navMenu) {
                mobileMenuBtn.addEventListener('click', () => {
                    navMenu.classList.toggle('active');
                    mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                        ? '<i class="fas fa-times"></i>' 
                        : '<i class="fas fa-bars"></i>';
                });

                // Close menu when clicking a link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.addEventListener('click', () => {
                        navMenu.classList.remove('active');
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    });
                });
            }

            // Sticky Navbar on Scroll
            const navbar = document.getElementById('navbar');
            if (navbar) {
                window.addEventListener('scroll', () => {
                    if (window.scrollY > 50) {
                        navbar.classList.add('sticky');
                    } else {
                        navbar.classList.remove('sticky');
                    }
                });
            }

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }
// back-top button && year footer
// Back to Top Button
const backToTopButton = document.getElementById('backToTop');
                
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('active');
    } else {
        backToTopButton.classList.remove('active');
    }
});

backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Current Year for Copyright
document.addEventListener('DOMContentLoaded', () => {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', new Date().getFullYear());
    }
});