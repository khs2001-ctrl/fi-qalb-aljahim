// ================================================
//   في قلب الجحيم - Main JavaScript
//   Design: Khalid Hassan
// ================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Custom Cursor ----
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (cursor && follower) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        cursor.style.background = '#a31212';
        follower.style.borderColor = 'rgba(200,132,26,0.8)';
        follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.background = '#8b0000';
        follower.style.borderColor = 'rgba(200,132,26,0.5)';
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });
  }

  // ---- Navigation Scroll ----
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    });
  }

  // ---- Mobile Menu ----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = document.querySelector('.close-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
    if (closeMenu) closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ---- Intersection Observer - Generic Reveal ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .tagline-word, .tagline-sub, .feature-card, .clue-item').forEach(el => {
    observer.observe(el);
  });

  // Stagger feature cards
  document.querySelectorAll('.feature-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });

  // ---- Scroll Cinematic Section ----
  const cinematicSection = document.querySelector('.scroll-cinematic');
  if (cinematicSection) {
    const images = cinematicSection.querySelectorAll('.cinematic-img');
    const texts = cinematicSection.querySelectorAll('.cinematic-text');
    const dots = cinematicSection.querySelectorAll('.cinematic-dot');
    const total = images.length;
    let current = 0;

    function setScene(index) {
      images.forEach(img => img.classList.remove('active'));
      texts.forEach(text => text.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));
      if (images[index]) images[index].classList.add('active');
      if (texts[index]) texts[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
      current = index;
    }

    setScene(0);

    window.addEventListener('scroll', () => {
      const rect = cinematicSection.getBoundingClientRect();
      const sectionHeight = cinematicSection.offsetHeight;
      const scrolled = -rect.top;
      if (scrolled < 0 || scrolled > sectionHeight) return;
      const progress = scrolled / (sectionHeight - window.innerHeight);
      const index = Math.min(Math.floor(progress * total), total - 1);
      if (index !== current && index >= 0) setScene(index);
    });
  }

  // ---- Parallax backgrounds ----
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length > 0) {
    window.addEventListener('scroll', () => {
      parallaxEls.forEach(el => {
        const rate = parseFloat(el.dataset.parallax) || 0.3;
        const rect = el.getBoundingClientRect();
        const offset = (window.innerHeight / 2 - rect.top - rect.height / 2) * rate;
        el.style.transform = `translateY(${offset}px)`;
      });
    });
  }

  // ---- Book Cover 3D Tilt ----
  const bookCover = document.querySelector('.book-cover-3d');
  if (bookCover) {
    const wrap = bookCover.parentElement;
    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      bookCover.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 15}deg)`;
    });
    wrap.addEventListener('mouseleave', () => {
      bookCover.style.transform = 'rotateY(-8deg) rotateX(3deg)';
    });
  }

  // ---- Candle flicker particles (hero) ----
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    createParticles(heroSection);
  }

  function createParticles(container) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 5; opacity: 0.6;
    `;
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const resize = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(Math.random() * 1.5 + 0.5);
        this.life = 1;
        this.decay = Math.random() * 0.005 + 0.002;
        this.size = Math.random() * 2 + 0.5;
        this.color = Math.random() > 0.5 ? '200, 132, 26' : '139, 0, 0';
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        this.vx += (Math.random() - 0.5) * 0.05;
        if (this.life <= 0) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.life * 0.4})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.y = Math.random() * canvas.height;
      p.life = Math.random();
      particles.push(p);
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ---- Typewriter for hero (subtle) ----
  const heroEyebrow = document.querySelector('.hero-eyebrow');
  if (heroEyebrow) {
    const text = heroEyebrow.textContent;
    heroEyebrow.textContent = '';
    let i = 0;
    setTimeout(() => {
      const interval = setInterval(() => {
        heroEyebrow.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 60);
    }, 800);
  }

  // ---- Audio Ambience Toggle (optional) ----
  const ambientBtn = document.querySelector('.ambient-toggle');
  if (ambientBtn) {
    const audio = new Audio();
    audio.src = '';
    audio.loop = true; audio.volume = 0.15;
    let playing = false;
    ambientBtn.addEventListener('click', () => {
      if (playing) { audio.pause(); ambientBtn.classList.remove('active'); }
      else { audio.play().catch(() => {}); ambientBtn.classList.add('active'); }
      playing = !playing;
    });
  }

  // ---- Smooth reveal delays ----
  document.querySelectorAll('[data-delay]').forEach(el => {
    el.style.transitionDelay = el.dataset.delay + 's';
  });

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = 'var(--gold)';
    }
  });

});
