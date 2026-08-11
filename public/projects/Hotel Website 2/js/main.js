/* ==========================================================================
   THE KAHALA HOTEL & RESORT - MAIN JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. INITIALIZE LENIS SMOOTH SCROLL & GSAP SCROLLTRIGGER INTEGRATION
  // ------------------------------------------------------------------------
  let lenis;
  
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }
  }

  // ------------------------------------------------------------------------
  // 2. HEADER SCROLL & STICKY NAVIGATION (SECTION 2 SINGLE-ROW NAVBAR)
  // ------------------------------------------------------------------------
  const header = document.querySelector('.main-header');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerClose = document.querySelector('.drawer-close');
  const burgerBtns = document.querySelectorAll('.burger-menu-btn, .mobile-toggle');
  
  function checkHeaderScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 60) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', checkHeaderScroll);
  if (lenis) {
    lenis.on('scroll', checkHeaderScroll);
  }
  checkHeaderScroll();

  // Mobile & Desktop Drawer Navigation Toggle
  function openDrawer() {
    mobileDrawer?.classList.add('open');
    drawerOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    drawerOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  burgerBtns.forEach(btn => {
    btn?.addEventListener('click', openDrawer);
  });

  drawerClose?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  // Close drawer on clicking menu links
  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // ------------------------------------------------------------------------
  // 3. GSAP ANIMATIONS & ENTRANCE REVEALS
  // ------------------------------------------------------------------------
  if (typeof gsap !== 'undefined') {
    // Hero Entrance Animation & Booking Bar Reveal
    const heroTl = gsap.timeline();

    heroTl.from('.hero-slide.active .hero-bg', {
      scale: 1.15,
      duration: 1.8,
      ease: 'power2.out',
    });

    // ------------------------------------------------------------------------
    // HERO IMAGE SLIDER & TRANSITION ENGINE
    // ------------------------------------------------------------------------
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    const heroPrev = document.getElementById('heroPrev');
    const heroNext = document.getElementById('heroNext');
    const heroSection = document.getElementById('hero');

    let currentSlide = 0;
    let slideTimer = null;
    const autoSlideInterval = 5500; // 5.5 seconds per slide

    function switchSlide(nextIndex) {
      if (nextIndex === currentSlide || !heroSlides.length) return;

      const prevSlide = heroSlides[currentSlide];
      const newSlide = heroSlides[nextIndex];

      // Update dot active state
      heroDots[currentSlide]?.classList.remove('active');
      heroDots[nextIndex]?.classList.add('active');

      // Update current index
      currentSlide = nextIndex;

      // GSAP Transition between slides
      heroSlides.forEach((slide, idx) => {
        if (idx !== nextIndex && idx !== currentSlide) {
          slide.classList.remove('active');
        }
      });

      prevSlide.classList.remove('active');
      newSlide.classList.add('active');

      // Animate text elements on active slide
      const newContent = newSlide.querySelector('.hero-slide-content');
      if (newContent) {
        gsap.fromTo(newContent.children, 
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
        );
      }

      // Animate image zoom (Ken Burns)
      const newBg = newSlide.querySelector('.hero-bg');
      if (newBg) {
        gsap.fromTo(newBg, 
          { scale: 1.12 },
          { scale: 1.0, duration: 6, ease: 'power1.out' }
        );
      }
    }

    function nextSlide() {
      const nextIndex = (currentSlide + 1) % heroSlides.length;
      switchSlide(nextIndex);
    }

    function prevSlide() {
      const prevIndex = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
      switchSlide(prevIndex);
    }

    function startAutoSlide() {
      stopAutoSlide();
      slideTimer = setInterval(nextSlide, autoSlideInterval);
    }

    function stopAutoSlide() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    // Event Listeners for Controls
    heroNext?.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });

    heroPrev?.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });

    heroDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        switchSlide(index);
        startAutoSlide();
      });
    });

    // Pause on mouse hover for enhanced UX
    heroSection?.addEventListener('mouseenter', stopAutoSlide);
    heroSection?.addEventListener('mouseleave', startAutoSlide);

    // Initialize auto-play
    startAutoSlide();

    // ScrollTrigger Animations
    if (typeof ScrollTrigger !== 'undefined') {
      // Story Section Reveal
      gsap.from('.story-images', {
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top 75%',
        },
        opacity: 0,
        x: -50,
        duration: 1.2,
        ease: 'power3.out',
      });

      gsap.from('.story-content', {
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top 75%',
        },
        opacity: 0,
        x: 50,
        duration: 1.2,
        ease: 'power3.out',
      });

      // Animated Stat Counters
      const statNumbers = document.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target') || '0', 10);
        
        ScrollTrigger.create({
          trigger: stat,
          start: 'top 85%',
          onEnter: () => {
            gsap.to(stat, {
              innerText: target,
              duration: 2,
              snap: { innerText: 1 },
              ease: 'power1.out',
            });
          },
          once: true
        });
      });

      // Stagger Room Cards
      gsap.from('.room-card', {
        scrollTrigger: {
          trigger: '.rooms-grid',
          start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });

      // Stagger Dining Cards & Slider Reveal
      gsap.from('.dining-card', {
        scrollTrigger: {
          trigger: '.dining-slider-wrapper',
          start: 'top 80%',
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.25,
        ease: 'power3.out',
      });

      // Stagger Offer Cards
      gsap.from('.offer-card', {
        scrollTrigger: {
          trigger: '.offers-grid',
          start: 'top 80%',
        },
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });

      // Experience Blocks Parallax Reveal
      document.querySelectorAll('.exp-block').forEach(block => {
        gsap.from(block, {
          scrollTrigger: {
            trigger: block,
            start: 'top 80%',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // DINING & SPA ROTATING CAROUSEL / SLIDER ENGINE
  // ------------------------------------------------------------------------
  const diningTrack = document.querySelector('.dining-slider-track');
  const diningCards = document.querySelectorAll('.dining-card');
  const diningDots = document.querySelectorAll('.dining-dot');
  const diningPrev = document.getElementById('diningPrev');
  const diningNext = document.getElementById('diningNext');
  const diningSection = document.getElementById('dining');
  const diningTabBtns = document.querySelectorAll('.dining-tab-btn');

  if (diningTrack && diningCards.length) {
    let currentDiningIndex = 0;
    let diningAutoTimer = null;
    const autoInterval = 4500; // 4.5 seconds per slide rotation

    function getVisibleCount() {
      return window.innerWidth > 992 ? 2 : 1;
    }

    function getMaxIndex() {
      const visible = getVisibleCount();
      const activeCards = Array.from(diningCards).filter(c => c.style.display !== 'none');
      return Math.max(0, activeCards.length - visible);
    }

    function updateDiningSlider(targetIndex) {
      const activeCards = Array.from(diningCards).filter(c => c.style.display !== 'none');
      if (!activeCards.length) return;

      const maxIdx = getMaxIndex();
      if (targetIndex > maxIdx) {
        currentDiningIndex = 0;
      } else if (targetIndex < 0) {
        currentDiningIndex = maxIdx;
      } else {
        currentDiningIndex = targetIndex;
      }

      if (activeCards[0]) {
        const cardWidth = activeCards[0].offsetWidth;
        const gap = 30;
        const offset = currentDiningIndex * (cardWidth + gap);
        diningTrack.style.transform = `translateX(-${offset}px)`;
      }

      diningDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentDiningIndex);
      });
    }

    function nextDiningSlide() {
      updateDiningSlider(currentDiningIndex + 1);
    }

    function prevDiningSlide() {
      updateDiningSlider(currentDiningIndex - 1);
    }

    function startDiningTimer() {
      stopDiningTimer();
      diningAutoTimer = setInterval(nextDiningSlide, autoInterval);
    }

    function stopDiningTimer() {
      if (diningAutoTimer) {
        clearInterval(diningAutoTimer);
        diningAutoTimer = null;
      }
    }

    diningNext?.addEventListener('click', () => {
      nextDiningSlide();
      startDiningTimer();
    });

    diningPrev?.addEventListener('click', () => {
      prevDiningSlide();
      startDiningTimer();
    });

    diningDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        updateDiningSlider(index);
        startDiningTimer();
      });
    });

    diningSection?.addEventListener('mouseenter', stopDiningTimer);
    diningSection?.addEventListener('mouseleave', startDiningTimer);

    window.addEventListener('resize', () => {
      updateDiningSlider(currentDiningIndex);
    });

    // Category Filter Tabs Logic
    diningTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        diningTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-dining-filter');

        diningCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            if (typeof gsap !== 'undefined') {
              gsap.fromTo(card, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4 });
            }
          } else {
            card.style.display = 'none';
          }
        });

        currentDiningIndex = 0;
        updateDiningSlider(0);
        startDiningTimer();
      });
    });

    startDiningTimer();
  }

  // ------------------------------------------------------------------------
  // FULL-WIDTH SPA BANNER OVERLAPPING LAYER COVER STACK ENGINE
  // ------------------------------------------------------------------------
  const spaStackSlides = document.querySelectorAll('.spa-stack-slide');
  const spaDots = document.querySelectorAll('#spa .spa-dot');
  const spaPrev = document.getElementById('spaPrev');
  const spaNext = document.getElementById('spaNext');
  const spaSection = document.getElementById('spa');

  if (spaStackSlides.length) {
    let currentSpaIndex = 0;
    let spaTimer = null;
    const spaAutoInterval = 4500; // 4.5 seconds auto switch timer

    function goToStackSlide(targetIndex) {
      const total = spaStackSlides.length;

      if (targetIndex >= total) {
        targetIndex = 0;
      } else if (targetIndex < 0) {
        targetIndex = total - 1;
      }

      spaStackSlides.forEach((slide, idx) => {
        slide.classList.remove('active', 'covered');

        if (idx < targetIndex) {
          slide.classList.add('covered');
        } else if (idx === targetIndex) {
          slide.classList.add('active');
        }
      });

      spaDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === targetIndex);
      });

      currentSpaIndex = targetIndex;

      const activeContent = spaStackSlides[currentSpaIndex]?.querySelector('.spa-parallax-content');
      if (activeContent && typeof gsap !== 'undefined') {
        gsap.fromTo(activeContent.children,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: 'power2.out', delay: 0.15 }
        );
      }
    }

    function nextSpaSlide() {
      goToStackSlide(currentSpaIndex + 1);
    }

    function prevSpaSlide() {
      goToStackSlide(currentSpaIndex - 1);
    }

    function startSpaTimer() {
      stopSpaTimer();
      spaTimer = setInterval(nextSpaSlide, spaAutoInterval);
    }

    function stopSpaTimer() {
      if (spaTimer) {
        clearInterval(spaTimer);
        spaTimer = null;
      }
    }

    // Touch & Mouse Drag Swipe Support
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    function handleDragStart(e) {
      isDragging = true;
      startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      currentX = startX;
      stopSpaTimer();
    }

    function handleDragMove(e) {
      if (!isDragging) return;
      currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    }

    function handleDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      const diffX = startX - currentX;

      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          nextSpaSlide();
        } else {
          prevSpaSlide();
        }
      }
      startSpaTimer();
    }

    spaSection?.addEventListener('touchstart', handleDragStart, { passive: true });
    spaSection?.addEventListener('touchmove', handleDragMove, { passive: true });
    spaSection?.addEventListener('touchend', handleDragEnd);

    spaSection?.addEventListener('mousedown', handleDragStart);
    spaSection?.addEventListener('mousemove', handleDragMove);
    spaSection?.addEventListener('mouseup', handleDragEnd);

    spaNext?.addEventListener('click', () => {
      nextSpaSlide();
      startSpaTimer();
    });

    spaPrev?.addEventListener('click', () => {
      prevSpaSlide();
      startSpaTimer();
    });

    spaDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToStackSlide(index);
        startSpaTimer();
      });
    });

    spaSection?.addEventListener('mouseenter', stopSpaTimer);
    spaSection?.addEventListener('mouseleave', startSpaTimer);

    goToStackSlide(0);
    startSpaTimer();
  }

  // ------------------------------------------------------------------------
  // 4. ACCOMMODATION TAB FILTER LOGIC
  // ------------------------------------------------------------------------
  const tabBtns = document.querySelectorAll('.room-tab-btn');
  const roomCards = document.querySelectorAll('.room-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      roomCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 5. INTERACTIVE MODALS & BOOKING SIMULATION
  // ------------------------------------------------------------------------
  const modalOverlay = document.getElementById('bookingModal');
  const modalClose = document.querySelector('.modal-close');
  const openModalBtns = document.querySelectorAll('.trigger-booking-modal');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay?.classList.add('active');
    });
  });

  modalClose?.addEventListener('click', () => {
    modalOverlay?.classList.remove('active');
  });

  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  // Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to The Kahala Hotel & Resort newsletter. Exclusive Hawaiian privileges will be delivered to your inbox.');
    newsletterForm.reset();
  });
});
