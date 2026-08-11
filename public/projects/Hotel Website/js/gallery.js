/* ==========================================================================
   THE MULIA HOTELS & RESORTS - GALLERY & SUITES CAROUSEL CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Destination Tabs on Hero (Bali vs Jakarta)
  const destTabs = document.querySelectorAll('.dest-tab');

  destTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      destTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // 2. Smooth Scroll Down Button
  const scrollDownBtn = document.getElementById('scroll-down-btn');
  const targetSection = document.getElementById('brand-intro-section');

  if (scrollDownBtn && targetSection) {
    scrollDownBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.lenis) {
        window.lenis.scrollTo(targetSection, { offset: -80, duration: 1.5 });
      } else {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 3. Intersection Observer for Fade-In Reveals
  const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => scrollObserver.observe(el));

  // 4. Suites & Rooms Centered Carousel (Matching Gambar 1 Layout & Vertical Scroll Locked on Hover)
  function initSuitesCarousel() {
    const section = document.getElementById('property-section');
    const track = document.getElementById('suites-carousel-track');
    const container = document.getElementById('suites-carousel-track-container');
    const prevBtn = document.getElementById('suites-prev-btn');
    const nextBtn = document.getElementById('suites-next-btn');
    const dotsContainer = document.getElementById('suites-carousel-dots');

    if (!track || !container) return;

    const slides = Array.from(track.children);
    const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

    if (slides.length === 0) return;

    let currentIndex = 0; // Default center slide index

    function updateCarousel() {
      const containerWidth = container.offsetWidth;
      const activeSlide = slides[currentIndex];
      if (!activeSlide) return;

      const slideWidth = activeSlide.offsetWidth;
      const slideLeft = activeSlide.offsetLeft;

      // Calculate translation to bring active slide precisely to container center
      const centerOffset = (containerWidth / 2) - (slideWidth / 2);
      const translateX = centerOffset - slideLeft;

      track.style.transform = `translateX(${translateX}px)`;

      // Update active slide states
      slides.forEach((slide, index) => {
        if (index === currentIndex) {
          slide.classList.add('active-slide');
        } else {
          slide.classList.remove('active-slide');
        }
      });

      // Update active pagination dot
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function goToSlide(index) {
      if (index < 0) {
        currentIndex = slides.length - 1;
      } else if (index >= slides.length) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }
      updateCarousel();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      });
    }

    slides.forEach((slide, index) => {
      slide.addEventListener('click', (e) => {
        // Only switch slide if clicking on adjacent un-focused slide
        if (index !== currentIndex && !e.target.closest('.trigger-booking-modal')) {
          goToSlide(index);
        }
      });
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => goToSlide(index));
    });

    // Handle Window Resize
    window.addEventListener('resize', updateCarousel);

    // 5. Disable Vertical Scroll Completely on Hover & Intercept Wheel Exclusively for Carousel (Narrowed to Carousel Wrapper Area inside Red Lines)
    const hoverArea = document.querySelector('.suites-carousel-wrapper') || container;
    let isWheelThrottled = false;
    let wheelAccumulator = 0;

    // Pause Lenis smooth scroll while cursor is inside section
    hoverArea.addEventListener('mouseenter', () => {
      if (window.lenis) {
        window.lenis.stop();
      }
    });

    // Resume Lenis smooth scroll when cursor leaves section
    hoverArea.addEventListener('mouseleave', () => {
      if (window.lenis) {
        window.lenis.start();
      }
    });

    hoverArea.addEventListener('wheel', (e) => {
      // 100% prevent vertical page scroll while mouse is inside this area
      e.preventDefault();

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

      if (Math.abs(delta) < 3) return;

      if (isWheelThrottled) return;

      wheelAccumulator += delta;

      if (Math.abs(wheelAccumulator) >= 20) {
        if (wheelAccumulator > 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
        wheelAccumulator = 0;
        isWheelThrottled = true;
        setTimeout(() => {
          isWheelThrottled = false;
        }, 280);
      }
    }, { passive: false });

    // 6. Touch & Mouse Drag to Horizontal Scroll
    let isMouseDown = false;
    let startX = 0;
    let diffX = 0;

    container.addEventListener('mousedown', (e) => {
      if (e.target.closest('.expand-card-btn') || e.target.closest('.cta-explore-link') || e.target.closest('.carousel-nav-btn')) return;
      isMouseDown = true;
      startX = e.clientX;
      diffX = 0;
      container.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      diffX = startX - e.clientX;
    });

    window.addEventListener('mouseup', () => {
      if (!isMouseDown) return;
      isMouseDown = false;
      container.style.cursor = 'grab';

      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }
    });

    // Touch Swipe Support for Mobile
    container.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      diffX = 0;
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
      diffX = startX - e.touches[0].clientX;
    }, { passive: true });

    container.addEventListener('touchend', () => {
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }
    }, { passive: true });

    // Initial positioning
    setTimeout(updateCarousel, 50);
  }

  initSuitesCarousel();
});
