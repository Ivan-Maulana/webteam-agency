/* ==========================================================================
   WEBTEAM AGENCY - INTERACTIVE JAVASCRIPT
   Features: Lenis Smooth Scroll, GSAP & ScrollTrigger Animations,
   Interactive Traffic Cost Calculator, Portfolio Filter, FAQ Accordion, Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. LENIS SMOOTH SCROLL INITIALIZATION
    // ----------------------------------------------------------------------
    let lenis;
    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Sync GSAP ScrollTrigger with Lenis
        if (typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);

            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);
        }
    }

    // ----------------------------------------------------------------------
    // ----------------------------------------------------------------------
    // 2. NAVBAR TRANSPARENCY & MOBILE NAVIGATION TOGGLE
    // ----------------------------------------------------------------------
    const siteHeader = document.querySelector('.site-header');
    const mobileMenuBtn = document.getElementById('mobileToggle') || document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    // Header scroll background toggle
    function updateHeaderState() {
        if (window.scrollY > 20) {
            siteHeader?.classList.add('scrolled');
        } else {
            siteHeader?.classList.remove('scrolled');
        }
    }

    // Initial check
    updateHeaderState();

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            const isActive = navLinks.classList.toggle('active');
            siteHeader?.classList.toggle('mobile-open', isActive);
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.className = isActive ? 'ri-close-line' : 'ri-menu-3-line';
            }
        });

        // Close menu on link click
        navLinks.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                siteHeader?.classList.remove('mobile-open');
                if (mobileMenuBtn.querySelector('i')) {
                    mobileMenuBtn.querySelector('i').className = 'ri-menu-3-line';
                }
            });
        });
    }

    // Active nav link highlights on scroll & navbar transparency scroll effect
    const sections = document.querySelectorAll('main section, main header, section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    const handleScroll = () => {
        updateHeaderState();

        let current = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (current && item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    if (lenis) {
        lenis.on('scroll', handleScroll);
    }

    // ----------------------------------------------------------------------
    // 3. GSAP & SCROLLTRIGGER ANIMATIONS
    // ----------------------------------------------------------------------
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Stagger Animation (menggunakan 'to' agar tidak ada state opacity:0 permanen)
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroCta = document.querySelector('.hero-cta-group');
        const bentoCards = document.querySelectorAll('.hero-bento-grid .bento-card');

        if (heroTitle && heroSubtitle && heroCta) {
            // Set initial state
            gsap.set([heroTitle, heroSubtitle, heroCta], { y: 20, opacity: 0 });
            if (bentoCards.length > 0) {
                gsap.set(bentoCards, { y: 30, opacity: 0 });
            }

            // Animate to final visible state
            const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            heroTl
                .to(heroTitle,   { y: 0, opacity: 1, duration: 0.8 })
                .to(heroSubtitle,{ y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
                .to(heroCta,     { y: 0, opacity: 1, duration: 0.7 }, '-=0.5');

            if (bentoCards.length > 0) {
                heroTl.to(bentoCards, { 
                    y: 0,
                    opacity: 1, 
                    duration: 0.7, 
                    stagger: 0.1, 
                }, '-=0.4');
            }
        }

        // ScrollTrigger Animations for Generic Data Attributes
        gsap.utils.toArray('[data-gsap="fade-up"]').forEach(elem => {
            const delay = elem.getAttribute('data-gsap-delay') || 0;
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: parseFloat(delay),
                ease: 'power3.out'
            });
        });

        gsap.utils.toArray('[data-gsap="scale-up"]').forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                scale: 0.95,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out'
            });
        });

        // Counter Animation for Stats
        ScrollTrigger.create({
            trigger: '.hero-bento-grid',
            start: 'top 80%',
            onEnter: () => {
                const counters = document.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    gsap.to(counter, {
                        innerText: target,
                        duration: 1.5,
                        snap: { innerText: 1 },
                        onUpdate: function() {
                            counter.innerText = 'Rp ' + counter.innerText;
                        }
                    });
                });

                const counterFloats = document.querySelectorAll('.counter-float');
                counterFloats.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    gsap.to(counter, {
                        innerText: target,
                        duration: 2,
                        snap: { innerText: 0.1 }
                    });
                });
            }
        });
    }

    // ----------------------------------------------------------------------
    // 4. INTERACTIVE PRICING TOGGLE
    // ----------------------------------------------------------------------
    const pricingToggle = document.getElementById('pricingToggle');
    const toggleTerm1 = document.getElementById('toggleTerm1');
    const toggleTerm2 = document.getElementById('toggleTerm2');

    if (pricingToggle && toggleTerm1 && toggleTerm2) {
        pricingToggle.addEventListener('change', () => {
            if (pricingToggle.checked) {
                toggleTerm2.classList.add('active');
                toggleTerm1.classList.remove('active');
            } else {
                toggleTerm1.classList.add('active');
                toggleTerm2.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 5. TRAFFIC COST CALCULATOR LOGIC
    // ----------------------------------------------------------------------
    const trafficSlider = document.getElementById('trafficSlider');
    const trafficValueDisplay = document.getElementById('trafficValue');
    const calcTerm1 = document.getElementById('calcTerm1');
    const calcTerm2 = document.getElementById('calcTerm2');
    const radioTabs = document.querySelectorAll('.radio-tab');

    const resBasePrice = document.getElementById('resBasePrice');
    const resTrafficAddon = document.getElementById('resTrafficAddon');
    const resTotalMonthly = document.getElementById('resTotalMonthly');
    const resTotalContract = document.getElementById('resTotalContract');

    function formatRupiah(number) {
        return 'Rp ' + number.toLocaleString('id-ID');
    }

    function calculateEstimatedCost() {
        if (!trafficSlider) return;

        const visitors = parseInt(trafficSlider.value);
        const isTwoYear = calcTerm2 ? calcTerm2.checked : true;
        const termYears = isTwoYear ? 2 : 1;
        const baseMonthlyRate = isTwoYear ? 67000 : 100000;

        // Base Included Visitors = 10,000 / month
        const includedVisitors = 10000;
        let addonMonthly = 0;

        if (visitors > includedVisitors) {
            const extraVisitors = visitors - includedVisitors;
            const extraBlocks = Math.ceil(extraVisitors / 10000);
            addonMonthly = extraBlocks * 25000; // Rp 25.000 per 10k extra visitors
        }

        const totalMonthly = baseMonthlyRate + addonMonthly;
        const totalContractAmount = totalMonthly * 12 * termYears;

        // Format Text Updates
        if (trafficValueDisplay) {
            trafficValueDisplay.innerText = visitors.toLocaleString('id-ID') + ' Visitors / Bulan';
        }

        if (resBasePrice) {
            resBasePrice.innerText = formatRupiah(baseMonthlyRate) + ' / bln';
        }

        if (resTrafficAddon) {
            resTrafficAddon.innerText = addonMonthly > 0 ? formatRupiah(addonMonthly) + ' / bln' : 'Rp 0 (Termasuk)';
        }

        if (resTotalMonthly) {
            resTotalMonthly.innerHTML = `${formatRupiah(totalMonthly)}<small>/bulan</small>`;
        }

        if (resTotalContract) {
            resTotalContract.innerText = `Ditagihkan per ${termYears} tahun: ${formatRupiah(totalContractAmount)}`;
        }
    }

    if (trafficSlider) {
        trafficSlider.addEventListener('input', calculateEstimatedCost);
    }

    const calcTermRadios = document.querySelectorAll('input[name="calcTerm"]');
    calcTermRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            radioTabs.forEach(tab => tab.classList.remove('active'));
            const parentTab = e.target.closest('.radio-tab');
            if (parentTab) parentTab.classList.add('active');
            calculateEstimatedCost();
        });
    });

    // Initial Calculation Run
    calculateEstimatedCost();

    // ----------------------------------------------------------------------
    // 6. PORTFOLIO SHOWCASE FILTER
    // ----------------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(card, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 });
                    }
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ----------------------------------------------------------------------
    // 7. FAQ ACCORDION TOGGLE
    // ----------------------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all accordion items
                faqItems.forEach(i => i.classList.remove('active'));

                // Open clicked item if it wasn't already active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // ----------------------------------------------------------------------
    // 8. CONSULTATION MODAL & WHATSAPP GENERATOR
    // ----------------------------------------------------------------------
    const consultModal = document.getElementById('consultModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const openModalTriggers = document.querySelectorAll('.open-modal-trigger');
    const consultForm = document.getElementById('consultForm');
    const clientPackageSelect = document.getElementById('clientPackage');

    function openModal(packageName = null) {
        if (consultModal) {
            consultModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            if (packageName && clientPackageSelect) {
                clientPackageSelect.value = packageName;
            }
        }
    }

    function closeModal() {
        if (consultModal) {
            consultModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => openModal());
    }

    openModalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const pkg = trigger.getAttribute('data-package');
            openModal(pkg);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (consultModal) {
        consultModal.addEventListener('click', (e) => {
            if (e.target === consultModal) {
                closeModal();
            }
        });
    }

    // Form Submission -> WhatsApp Redirect
    if (consultForm) {
        consultForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('clientName').value.trim();
            const waNumber = document.getElementById('clientWa').value.trim();
            const selectedPkg = document.getElementById('clientPackage').value;
            const notes = document.getElementById('clientNotes').value.trim();

            const waText = `Halo Tim Webteam Agency! Saya berminat untuk klaim *Website Gratis* dengan detail berikut:

👤 *Nama/Usaha:* ${name}
📱 *No WhatsApp:* ${waNumber}
📦 *Pilihan Paket:* ${selectedPkg}
📝 *Catatan Kebutuhan:* ${notes || 'Ingin konsultasi dulu'}

Mohon bantuan dan konsultasi lanjutannya. Terima kasih!`;

            const encodedText = encodeURIComponent(waText);
            // Official Webteam WhatsApp Target
            const waUrl = `https://wa.me/6281234567890?text=${encodedText}`;

            window.open(waUrl, '_blank');
            closeModal();
        });
    }

    // CTA Contact Form Submission -> WhatsApp
    const ctaContactForm = document.getElementById('ctaContactForm');
    if (ctaContactForm) {
        ctaContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('ctaName')?.value.trim() || '';
            const email = document.getElementById('ctaEmail')?.value.trim() || '';
            const message = document.getElementById('ctaMessage')?.value.trim() || '';

            const waText = `Halo Tim Webteam Agency! Saya mengirim pesan dari Formulir Kontak Website:

👤 *Nama/Usaha:* ${name}
📧 *Email:* ${email}
💬 *Pesan:* ${message}

Mohon dapat dihubungi kembali. Terima kasih!`;

            const encodedText = encodeURIComponent(waText);
            const waUrl = `https://wa.me/6281234567890?text=${encodedText}`;

            window.open(waUrl, '_blank');
            ctaContactForm.reset();
        });
    }

    // ----------------------------------------------------------------------
    // 7. FLOATING 3D MODEL RODIN V2 BACKGROUND & FINE-TUNING CONTROLLER
    // ----------------------------------------------------------------------
    const rodinWidget = document.getElementById('rodin3dWidget');
    const rodinViewer = document.getElementById('rodinModelViewer');
    const tunerToggle = document.getElementById('rodinTunerToggle');
    const tunerPanel = document.getElementById('rodinTunerPanel');
    const tunerClose = document.getElementById('rodinTunerClose');

    if (rodinViewer && rodinWidget) {
        // Tuner Input Elements
        const inputs = {
            rotX: document.getElementById('tuneRotX'),
            rotY: document.getElementById('tuneRotY'),
            rotZ: document.getElementById('tuneRotZ'),
            scale: document.getElementById('tuneScale'),
            size: document.getElementById('tuneSize'),
            posRight: document.getElementById('tunePosRight'),
            posTop: document.getElementById('tunePosTop'),
            autoRotate: document.getElementById('tuneAutoRotate'),
            scrollSync: document.getElementById('tuneScrollSync')
        };

        const badges = {
            rotX: document.getElementById('valRotX'),
            rotY: document.getElementById('valRotY'),
            rotZ: document.getElementById('valRotZ'),
            scale: document.getElementById('valScale'),
            size: document.getElementById('valSize'),
            posRight: document.getElementById('valPosRight'),
            posTop: document.getElementById('valPosTop')
        };

        const resetBtn = document.getElementById('tuneResetBtn');
        const copyBtn = document.getElementById('tuneCopyBtn');
        const toast = document.getElementById('tunerToast');

        const defaultSettings = {
            rotX: 0,
            rotY: 0,
            rotZ: 0,
            scale: 1.0,
            size: 520,
            posRight: 2,
            posTop: 50,
            autoRotate: false,
            scrollSync: true
        };

        // Load saved settings from localStorage if available
        let currentSettings = { ...defaultSettings };
        try {
            const saved = localStorage.getItem('rodin_3d_tuner_settings');
            if (saved) {
                currentSettings = { ...defaultSettings, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Could not read 3D tuner settings from localStorage', e);
        }

        // Apply settings to model-viewer & canvas element
        function apply3DSettings() {
            const { rotX, rotY, rotZ, scale, size, posRight, posTop, autoRotate } = currentSettings;

            // 1. Model Orientation & Scale
            rodinViewer.setAttribute('orientation', `${rotX}deg ${rotY}deg ${rotZ}deg`);
            rodinViewer.setAttribute('scale', `${scale} ${scale} ${scale}`);

            // 2. Auto rotate toggle
            if (autoRotate) {
                rodinViewer.setAttribute('auto-rotate', '');
            } else {
                rodinViewer.removeAttribute('auto-rotate');
            }

            // 3. Canvas Positioning & Size (dynamically expanding WebGL viewport so scale never clips the mesh edges)
            if (window.innerWidth > 992) {
                const expandedViewportSize = Math.round(size * Math.max(1, scale * 1.3));
                rodinWidget.style.width = `${expandedViewportSize}px`;
                rodinWidget.style.height = `${expandedViewportSize}px`;
                rodinWidget.style.right = `${posRight}%`;
                rodinWidget.style.top = `${posTop}%`;
            }

            // 4. Update UI input values & badges
            if (inputs.rotX) inputs.rotX.value = rotX;
            if (inputs.rotY) inputs.rotY.value = rotY;
            if (inputs.rotZ) inputs.rotZ.value = rotZ;
            if (inputs.scale) inputs.scale.value = scale;
            if (inputs.size) inputs.size.value = size;
            if (inputs.posRight) inputs.posRight.value = posRight;
            if (inputs.posTop) inputs.posTop.value = posTop;
            if (inputs.autoRotate) inputs.autoRotate.checked = autoRotate;
            if (inputs.scrollSync) inputs.scrollSync.checked = currentSettings.scrollSync;

            if (badges.rotX) badges.rotX.textContent = `${rotX}°`;
            if (badges.rotY) badges.rotY.textContent = `${rotY}°`;
            if (badges.rotZ) badges.rotZ.textContent = `${rotZ}°`;
            if (badges.scale) badges.scale.textContent = `${scale}x`;
            if (badges.size) badges.size.textContent = `${size}px`;
            if (badges.posRight) badges.posRight.textContent = `${posRight}%`;
            if (badges.posTop) badges.posTop.textContent = `${posTop}%`;

            // Save to localStorage
            try {
                localStorage.setItem('rodin_3d_tuner_settings', JSON.stringify(currentSettings));
            } catch (e) {}
        }

        // Sync 3D rotation with page scroll if scrollSync is enabled
        function update3DModelScrollSync() {
            if (!currentSettings.scrollSync) return;
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (maxScroll <= 0) return;

            const scrollFraction = scrollTop / maxScroll;
            const scrollDeg = Math.round(scrollFraction * 720);
            rodinViewer.cameraOrbit = `${scrollDeg}deg 75deg auto`;
        }

        // Setup Event Listeners for inputs
        function setupInputListeners() {
            const addSliderListener = (key, parser = parseFloat) => {
                if (!inputs[key]) return;
                inputs[key].addEventListener('input', (e) => {
                    currentSettings[key] = parser(e.target.value);
                    apply3DSettings();
                });
            };

            addSliderListener('rotX', parseInt);
            addSliderListener('rotY', parseInt);
            addSliderListener('rotZ', parseInt);
            addSliderListener('scale', parseFloat);
            addSliderListener('size', parseInt);
            addSliderListener('posRight', parseInt);
            addSliderListener('posTop', parseInt);

            if (inputs.autoRotate) {
                inputs.autoRotate.addEventListener('change', (e) => {
                    currentSettings.autoRotate = e.target.checked;
                    apply3DSettings();
                });
            }

            if (inputs.scrollSync) {
                inputs.scrollSync.addEventListener('change', (e) => {
                    currentSettings.scrollSync = e.target.checked;
                    apply3DSettings();
                    if (e.target.checked) update3DModelScrollSync();
                });
            }

            // Reset button
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    currentSettings = { ...defaultSettings };
                    apply3DSettings();
                    showToast('🔄 Settingan 3D di-reset ke awal');
                });
            }

            // Copy code button
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    const code = `orientation="${currentSettings.rotX}deg ${currentSettings.rotY}deg ${currentSettings.rotZ}deg" scale="${currentSettings.scale} ${currentSettings.scale} ${currentSettings.scale}"`;
                    if (navigator.clipboard) {
                        navigator.clipboard.writeText(code).then(() => {
                            showToast('✅ Atribut 3D disalin ke Clipboard!');
                        });
                    } else {
                        showToast(`Salin: ${code}`);
                    }
                });
            }
        }

        // Toggle tuner panel visibility
        if (tunerToggle && tunerPanel) {
            tunerToggle.addEventListener('click', () => {
                tunerPanel.classList.toggle('active');
            });
        }

        if (tunerClose && tunerPanel) {
            tunerClose.addEventListener('click', () => {
                tunerPanel.classList.remove('active');
            });
        }

        function showToast(msg) {
            if (!toast) return;
            toast.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // Listen for scroll events
        if (typeof lenis !== 'undefined' && lenis) {
            lenis.on('scroll', update3DModelScrollSync);
        } else {
            window.addEventListener('scroll', update3DModelScrollSync, { passive: true });
        }

        // Initial setup
        setupInputListeners();
        apply3DSettings();
        update3DModelScrollSync();
    }

});



