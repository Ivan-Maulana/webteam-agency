/* ==========================================================================
   THE MULIA HOTELS & RESORTS - MAIN APPLICATION & LENIS SMOOTH SCROLL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lenis Smooth Scroll
  let lenis = null;

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
      infinite: false
    });

    window.lenis = lenis;

    // RequestAnimationFrame Loop for Lenis
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    console.log('✨ Lenis Smooth Scroll initialized successfully.');
  } else {
    console.warn('Lenis library not loaded.');
  }

  // 2. Smooth Scroll for Internal Anchor Links (#target)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#' && href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();

          // Close mega menu if open
          const megaMenu = document.getElementById('mega-menu');
          if (megaMenu && megaMenu.classList.contains('open')) {
            megaMenu.classList.remove('open');
            document.body.style.overflow = '';
            if (window.lenis) window.lenis.start();
          }

          // Close booking modal if open
          const bookingModal = document.getElementById('booking-modal');
          if (bookingModal && bookingModal.classList.contains('open')) {
            bookingModal.classList.remove('open');
            document.body.style.overflow = '';
            if (window.lenis) window.lenis.start();
          }

          if (window.lenis) {
            window.lenis.scrollTo(targetElement, {
              offset: -80,
              duration: 1.4,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
          } else {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });

  // 3. Word-by-Word Scroll Reveal Animation for Brand Intro Section
  function initTextScrollReveal() {
    const titleEl = document.querySelector('.brand-intro-title');
    const descEl = document.querySelector('.brand-intro-desc');
    const section = document.getElementById('brand-intro-section');
    if (!titleEl || !section) return;

    // Split title text into words
    const titleText = titleEl.textContent.trim();
    const titleWords = titleText.split(/\s+/);
    titleEl.innerHTML = titleWords.map(word => `<span class="reveal-word">${word}</span>`).join(' ');
    const titleSpans = titleEl.querySelectorAll('.reveal-word');

    // Split desc text into words
    if (descEl) {
      const descText = descEl.textContent.trim();
      const descWords = descText.split(/\s+/);
      descEl.innerHTML = descWords.map(word => `<span class="reveal-word-desc">${word}</span>`).join(' ');
    }
    const descSpans = descEl ? descEl.querySelectorAll('.reveal-word-desc') : [];

    function updateScrollProgress() {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate viewport reveal progress (Delayed start - triggers when section is well centered in screen)
      const startPoint = windowHeight * 0.45;
      const endPoint = windowHeight * 0.05;
      const range = startPoint - endPoint;
      const currentPos = startPoint - rect.top;
      const progress = Math.max(0, Math.min(1, currentPos / range));

      // Reveal title words progressively
      const totalTitleWords = titleSpans.length;
      titleSpans.forEach((span, i) => {
        const threshold = (i / totalTitleWords) * 0.75;
        if (progress >= threshold) {
          const itemProgress = Math.min(1, (progress - threshold) / 0.12);
          span.style.opacity = (0.2 + (0.8 * itemProgress)).toFixed(2);
          span.style.transform = `translateY(${((1 - itemProgress) * 8).toFixed(1)}px)`;
          if (itemProgress > 0.5) {
            span.classList.add('active');
          } else {
            span.classList.remove('active');
          }
        } else {
          span.style.opacity = '0.2';
          span.style.transform = 'translateY(8px)';
          span.classList.remove('active');
        }
      });

      // Reveal desc words progressively
      const totalDescWords = descSpans.length;
      descSpans.forEach((span, i) => {
        const threshold = (i / totalDescWords) * 0.65;
        if (progress >= threshold) {
          const itemProgress = Math.min(1, (progress - threshold) / 0.15);
          span.style.opacity = (0.25 + (0.75 * itemProgress)).toFixed(2);
          span.style.transform = `translateY(${((1 - itemProgress) * 6).toFixed(1)}px)`;
        } else {
          span.style.opacity = '0.25';
          span.style.transform = 'translateY(6px)';
        }
      });
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    if (window.lenis) {
      window.lenis.on('scroll', updateScrollProgress);
    }
    updateScrollProgress();
  }

  initTextScrollReveal();
});
