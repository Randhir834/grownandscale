/**
 * Grow & Scale - Premium Digital Marketing Agency JS Logic
 * Features: Background canvas particles, Custom Cursor, Scroll Reveal, Form Submission
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Page Loader
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }
    }, 800); // Premium brief loading animation
  });

  // 2. Custom Cursor
  const cursor = document.getElementById('customCursor');
  const cursorFollower = document.getElementById('customCursorFollower');
  
  if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      
      // Delay the follower slightly for a premium lag effect
      cursorFollower.style.left = `${e.clientX}px`;
      cursorFollower.style.top = `${e.clientY}px`;
    });

    const hoverableElements = document.querySelectorAll('a, button, input, textarea, .filter-btn, .portfolio-card, .service-card');
    hoverableElements.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering-link');
      });
      elem.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering-link');
      });
    });
  }

  // 3. Scroll Header Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 4. Mobile Menu
  const menuBtn = document.getElementById('menuBtn');
  const navMenu = document.getElementById('navMenu');
  
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (icon.classList.contains('fa-bars')) {
        icon.classList.replace('fa-bars', 'fa-times');
      } else {
        icon.classList.replace('fa-times', 'fa-bars');
      }
    });

    // Close menu when clicking links
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        if (icon) icon.classList.replace('fa-times', 'fa-bars');
      });
    });
  }

  // 5. Canvas Background Particle Animation (3D Glass Spheres Effect)
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = (canvas.width = window.innerWidth);
      height = (canvas.height = window.innerHeight);
    });

    const particles = [];
    const particleCount = 45;
    const colors = ['#3b82f6', '#8b5cf6', '#22d3ee']; // Blue, Purple, Cyan

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 8 + 2;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.3 + 0.15;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off bounds
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        // 3D Glass Sphere look with radial gradient
        const grad = ctx.createRadialGradient(
          this.x - this.radius * 0.3,
          this.y - this.radius * 0.3,
          this.radius * 0.1,
          this.x,
          this.y,
          this.radius
        );
        
        // Dynamic hex to rgba helper
        const baseColor = this.color;
        const color1 = hexToRgba(baseColor, this.alpha + 0.2);
        const color2 = hexToRgba(baseColor, 0);

        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.2, color1);
        grad.addColorStop(1, color2);

        ctx.fillStyle = grad;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }
    }

    // Helper to convert hex to RGBA
    function hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      // Draw subtle grids (very tech)
      drawGrid();
      
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    function drawGrid() {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    animate();
  }

  // 6. Interactive Card Mouse Tracking (Glow border follow)
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 7. Interactive Parallax 3D Card Stack (Inspired by Reference)
  const heroSection = document.querySelector('.hero-section');
  const cardsContainer = document.querySelector('.cards-container-3d');
  const cardWebsite = document.querySelector('.card-website');
  const cardPackaging = document.querySelector('.card-packaging');
  const cardLeads = document.querySelector('.card-leads');
  const tabs3d = document.querySelectorAll('.tab-3d');
  const heroCards = document.querySelectorAll('.hero-card');
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  
  // Switch focused card function
  function switchFocus(targetService) {
    if (!cardsContainer) return;
    
    // Remove existing focus classes
    cardsContainer.classList.remove('focus-website', 'focus-packaging', 'focus-leads');
    // Add new focus class
    cardsContainer.classList.add(`focus-${targetService}`);
    
    // Update active tab class
    tabs3d.forEach(tab => {
      if (tab.getAttribute('data-target') === targetService) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  // Bind click listeners on tabs
  tabs3d.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      switchFocus(target);
    });
  });

  // Bind click listeners on the cards themselves
  heroCards.forEach(card => {
    card.addEventListener('click', () => {
      const service = card.getAttribute('data-service');
      switchFocus(service);
    });
  });

  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const xAxis = (window.innerWidth / 2 - e.clientX) / 30;
      const yAxis = (window.innerHeight / 2 - e.clientY) / 30;
      
      if (cardsContainer) {
        cardsContainer.style.setProperty('--rx', `${10 + yAxis * 0.8}deg`);
        cardsContainer.style.setProperty('--ry', `${-12 - xAxis * 0.8}deg`);
        
        // Update CSS variables for individual card translation offsets
        cardsContainer.style.setProperty('--tx', `${xAxis * 0.25}px`);
        cardsContainer.style.setProperty('--ty', `${yAxis * 0.25}px`);
        
        cardsContainer.style.setProperty('--tx-pack', `${-xAxis * 0.35}px`);
        cardsContainer.style.setProperty('--ty-pack', `${-yAxis * 0.35}px`);
        
        cardsContainer.style.setProperty('--tx-leads', `${xAxis * 0.15}px`);
        cardsContainer.style.setProperty('--ty-leads', `${yAxis * 0.15}px`);
      }
      
      if (orb1) {
        orb1.style.transform = `translate(${xAxis * 0.8}px, ${yAxis * 0.8}px)`;
      }
      
      if (orb2) {
        orb2.style.transform = `translate(${-xAxis * 0.6}px, ${-yAxis * 0.6}px)`;
      }
    });

    heroSection.addEventListener('mouseleave', () => {
      if (cardsContainer) {
        cardsContainer.style.setProperty('--rx', `10deg`);
        cardsContainer.style.setProperty('--ry', `-12deg`);
        cardsContainer.style.setProperty('--tx', `0px`);
        cardsContainer.style.setProperty('--ty', `0px`);
        cardsContainer.style.setProperty('--tx-pack', `0px`);
        cardsContainer.style.setProperty('--ty-pack', `0px`);
        cardsContainer.style.setProperty('--tx-leads', `0px`);
        cardsContainer.style.setProperty('--ty-leads', `0px`);
      }
      if (orb1) orb1.style.transform = `translate(0, 0)`;
      if (orb2) orb2.style.transform = `translate(0, 0)`;
    });
  }

  // 8. Portfolio Filtering System
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 9. Intersection Observer (Reveal on scroll)
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });

  // 10. Form Validation & Interactive Feedback
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const message = document.getElementById('formMsg').value.trim();

      if (!name || !email || !message) {
        showStatus(formError, 'Please fill in all details.');
        return;
      }

      // Simulate API submit
      const submitBtn = contactForm.querySelector('.submit-btn');
      const origText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending inquiry... <i class="fas fa-spinner fa-spin"></i>';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origText;
        showStatus(formSuccess, 'Inquiry received! We will contact you within 2 hours.');
        contactForm.reset();
      }, 1500);
    });
  }

  function showStatus(element, message) {
    if (!element) return;
    element.textContent = message;
    element.style.display = 'block';
    
    setTimeout(() => {
      element.style.opacity = '1';
    }, 10);

    setTimeout(() => {
      element.style.opacity = '0';
      setTimeout(() => {
        element.style.display = 'none';
      }, 400);
    }, 6000);
  }
});
