 // Wait for DOM to load
    document.addEventListener('DOMContentLoaded', function() {
      // Header scroll effect
      const header = document.getElementById('main-header');
      
      window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });

      // Intersection Observer for scroll animations
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Animate circles in about section
            if (entry.target.id === 'about') {
              const circles = document.querySelectorAll('.circle');
              circles.forEach((circle, index) => {
                setTimeout(() => {
                  circle.classList.add('animate');
                }, 300 * (index + 1));
              });
            }
            
            // Animate service boxes with delay
            if (entry.target.id === 'services') {
              const serviceBoxes = document.querySelectorAll('.service-box');
              serviceBoxes.forEach((box, index) => {
                setTimeout(() => {
                  box.classList.add('animate');
                }, 300 * index);
              });
            }
            
            // Animate portfolio items with delay
            if (entry.target.id === 'portfolio') {
              const portfolioItems = document.querySelectorAll('.portfolio-item');
              portfolioItems.forEach((item, index) => {
                setTimeout(() => {
                  item.classList.add('animate');
                }, 300 * index);
              });
            }
            
            // Animate contact details with delay
            if (entry.target.id === 'contact') {
              const contactInfo = document.querySelector('.contact-info');
              const contactForm = document.querySelector('.contact-form');
              const contactDetails = document.querySelectorAll('.contact-detail');
              const socialLinks = document.querySelectorAll('.social-links a');
              const formGroups = document.querySelectorAll('.form-group');
              const submitBtn = document.querySelector('.submit-btn');
              
              setTimeout(() => {
                contactInfo.classList.add('animate');
              }, 100);
              
              setTimeout(() => {
                contactForm.classList.add('animate');
              }, 300);
              
              contactDetails.forEach((detail, index) => {
                setTimeout(() => {
                  detail.classList.add('animate');
                }, 500 + (200 * index));
              });
              
              socialLinks.forEach((link, index) => {
                setTimeout(() => {
                  link.classList.add('animate');
                }, 1000 + (100 * index));
              });
              
              formGroups.forEach((group, index) => {
                setTimeout(() => {
                  group.classList.add('animate');
                }, 600 + (150 * index));
              });
              
              setTimeout(() => {
                submitBtn.classList.add('animate');
              }, 1300);
            }
            
            // Stop observing after animation
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      // Observe all sections
      const sections = document.querySelectorAll('section:not(.hero), footer');
      sections.forEach(section => {
        observer.observe(section);
      });
    });