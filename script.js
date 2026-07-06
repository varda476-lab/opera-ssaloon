/* =====================================================
   OPERA'S SALOON — V3 Futuristic Red Wine JS
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ── Lucide Icons ──
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // ── Preloader ──
    const preloader = document.getElementById('preloader');
    const hidePreloader = () => preloader.classList.add('loaded');
    window.addEventListener('load', () => setTimeout(hidePreloader, 1600));
    setTimeout(hidePreloader, 3200);

    // ── Custom Cursor ──
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    if (window.innerWidth > 768) {
        let mx = 0, my = 0, fx = 0, fy = 0;

        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cursor.style.left = mx + 'px';
            cursor.style.top = my + 'px';
        });

        (function loop() {
            const dx = mx - fx, dy = my - fy;
            fx += dx * 0.1; fy += dy * 0.1;
            const speed = Math.sqrt(dx * dx + dy * dy);
            const scaleX = Math.min(1 + speed * 0.002, 1.3);
            const angle = Math.atan2(dy, dx) * 57.2958;
            follower.style.left = fx + 'px';
            follower.style.top = fy + 'px';
            follower.style.transform = `translate(-50%,-50%) rotate(${angle}deg) scaleX(${scaleX})`;
            requestAnimationFrame(loop);
        })();

        document.querySelectorAll('a, button, .svc-card, .team-card, .gal-item, .price-card, .fil-btn, input, select, textarea').forEach(el => {
            el.addEventListener('mouseenter', () => { cursor.classList.add('hovering'); follower.classList.add('hovering'); });
            el.addEventListener('mouseleave', () => { cursor.classList.remove('hovering'); follower.classList.remove('hovering'); });
        });
    }

    // ── Navbar & Bottom Nav ──
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
        const y = window.scrollY;

        navbar.classList.toggle('scrolled', y > 80);

        const btt = document.getElementById('backToTop');
        if (btt) btt.classList.toggle('visible', y > 600);

        let current = '';
        sections.forEach(s => {
            const top = s.offsetTop - 150;
            if (y >= top && y < top + s.offsetHeight) current = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.dataset.section === current);
        });
        bottomNavItems.forEach(item => {
            item.classList.toggle('active', item.dataset.section === current);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const btt = document.getElementById('backToTop');
    if (btt) {
        btt.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Handle bottom navigation item click/tap for smooth scrolling
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const offset = 80;
                window.scrollTo({
                    top: targetEl.getBoundingClientRect().top + window.scrollY - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Mobile Nav ──
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    function closeMobileMenu() {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on clicking backdrop area
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                closeMobileMenu();
            }
        });
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }

    document.querySelectorAll('.mobile-nav-link, .mobile-cta').forEach(el => {
        el.addEventListener('click', closeMobileMenu);
    });

    // ── Hero Particles (dual-color: red + cyan) ──
    const particlesBox = document.getElementById('heroParticles');
    for (let i = 0; i < 45; i++) {
        const p = document.createElement('div');
        p.classList.add('hero-particle', i % 4 === 0 ? 'cyan' : 'red');
        p.style.left = Math.random() * 100 + '%';
        p.style.top = (35 + Math.random() * 65) + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (5 + Math.random() * 5) + 's';
        const sz = 2 + Math.random() * 4;
        p.style.width = sz + 'px'; p.style.height = sz + 'px';
        particlesBox.appendChild(p);
    }

    // ── Counter Animation ──
    const counters = document.querySelectorAll('.stat-num[data-count]');
    let counted = false;

    function animateCounters() {
        if (counted) return; counted = true;
        counters.forEach(c => {
            const target = +c.dataset.count;
            const start = performance.now();
            (function tick(now) {
                const p = Math.min((now - start) / 2200, 1);
                const val = Math.floor((1 - Math.pow(1 - p, 5)) * target);
                c.textContent = val.toLocaleString('en-IN');
                if (p < 1) requestAnimationFrame(tick);
            })(start);
        });
    }

    // ── Scroll Reveal ──
    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObs.unobserve(e.target);
                if (e.target.closest('.hero-stats')) animateCounters();
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.anim-up, .anim-left, .anim-right').forEach(el => revealObs.observe(el));

    // ── Gallery Filter ──
    const filterBtns = document.querySelectorAll('.fil-btn');
    const galItems = document.querySelectorAll('.gal-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;

            galItems.forEach((item, i) => {
                const cat = item.dataset.category;
                if (f === 'all' || cat === f) {
                    item.classList.remove('hidden');
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px) scale(.95)';
                    setTimeout(() => {
                        item.style.transition = 'all .5s cubic-bezier(.4,0,.2,1)';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0) scale(1)';
                    }, i * 70);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(.9)';
                    setTimeout(() => item.classList.add('hidden'), 300);
                }
            });
        });
    });

    // ── Testimonial Slider ──
    const track = document.getElementById('testiTrack');
    const cards = track.querySelectorAll('.testi-card');
    const dotsBox = document.getElementById('testiDots');
    let cur = 0, vis = 1;

    function updVis() {
        vis = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    }

    function totalSlides() { return Math.max(1, cards.length - vis + 1); }

    function makeDots() {
        dotsBox.innerHTML = '';
        const t = totalSlides();
        for (let i = 0; i < t; i++) {
            const d = document.createElement('div');
            d.classList.add('tn-dot');
            if (i === cur) d.classList.add('active');
            d.addEventListener('click', () => go(i));
            dotsBox.appendChild(d);
        }
    }

    function go(i) {
        cur = Math.max(0, Math.min(i, totalSlides() - 1));
        const w = cards[0].offsetWidth + 24;
        track.style.transform = `translateX(-${cur * w}px)`;
        dotsBox.querySelectorAll('.tn-dot').forEach((d, idx) => d.classList.toggle('active', idx === cur));
    }

    document.getElementById('prevT').addEventListener('click', () => go(cur - 1));
    document.getElementById('nextT').addEventListener('click', () => go(cur + 1));

    updVis(); makeDots(); go(0);

    window.addEventListener('resize', () => { updVis(); makeDots(); go(Math.min(cur, totalSlides() - 1)); });

    // Auto-play
    let autoPlay = setInterval(() => go((cur + 1) % totalSlides()), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoPlay));
    track.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => go((cur + 1) % totalSlides()), 5000);
    });

    // Touch swipe
    let tx0 = 0;
    track.addEventListener('touchstart', e => { tx0 = e.changedTouches[0].screenX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const diff = tx0 - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) go(diff > 0 ? cur + 1 : cur - 1);
    }, { passive: true });

    // Keyboard
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') go(cur - 1);
        else if (e.key === 'ArrowRight') go(cur + 1);
    });

    // ── Booking Form ──
    const form = document.getElementById('bookingForm');
    const dateInput = document.getElementById('bDate');
    const today = new Date();
    dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = document.getElementById('bookBtn');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span>Booking...</span><span class="spinner"></span>';
        btn.disabled = true; btn.style.opacity = '.7';

        setTimeout(() => {
            btn.innerHTML = orig; btn.disabled = false; btn.style.opacity = '1';
            showToast('✓ Appointment booked! We\'ll confirm via SMS shortly.');
            form.reset();
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 2000);
    });

    function showToast(msg) {
        document.querySelectorAll('.toast').forEach(t => t.remove());
        const t = document.createElement('div');
        t.className = 'toast';
        t.innerHTML = `<div class="toast-icon">✓</div><span>${msg}</span>`;
        document.body.appendChild(t);
        requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
        setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 600); }, 4500);
    }

    // ── Smooth Scroll ──
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            const id = this.getAttribute('href');
            if (id === '#') return;
            const el = document.querySelector(id);
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        });
    });

    // ── 3D Tilt on Cards (Desktop) ──
    if (window.innerWidth > 1024) {
        document.querySelectorAll('.svc-card, .team-card, .price-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const r = card.getBoundingClientRect();
                const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -4;
                const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 4;
                card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.01)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
                card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)';
                setTimeout(() => card.style.transition = '', 500);
            });
        });
    }

    // ── Hero Parallax ──
    if (window.innerWidth > 768) {
        const hc = document.querySelector('.hero-content');
        const hb = document.querySelector('.hero-bg-img');
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                const o = Math.max(0, 1 - y / (window.innerHeight * .75));
                hc.style.transform = `translateY(${y * .35}px)`;
                hc.style.opacity = o;
                if (hb) hb.style.transform = `scale(${1.1 + y * .0002}) translateY(${y * .08}px)`;
            }
        }, { passive: true });
    }

    // ── Gallery glow follow ──
    if (window.innerWidth > 768) {
        document.querySelectorAll('.gal-item').forEach(it => {
            it.addEventListener('mousemove', e => {
                const r = it.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width) * 100;
                const y = ((e.clientY - r.top) / r.height) * 100;
                it.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(168,32,64,.12) 0%, transparent 55%)`;
            });
            it.addEventListener('mouseleave', () => it.style.background = '');
        });
    }

    // ── Service Tabs Filtering ──
    const svcTabs = document.querySelectorAll('.svc-tab');
    const svcCards = document.querySelectorAll('.svc-card');
    
    svcTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            svcTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const category = tab.dataset.cat;
            
            svcCards.forEach((card, index) => {
                const cardCat = card.dataset.category;
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px) scale(0.97)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s var(--ease)';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, index * 45);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => card.classList.add('hidden'), 250);
                }
            });
        });
    });

    // ── Booking Drawer Controller (Mobile Only) ──
    const bookFormWrap = document.getElementById('bookFormWrap');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const closeBookDrawer = document.getElementById('closeBookDrawer');
    
    function openBookingDrawer(e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            bookFormWrap.classList.add('open');
            drawerBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeBookingDrawerFunc() {
        bookFormWrap.classList.remove('open');
        drawerBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Attach listener to all booking links (including nav bar CTA and bottom nav)
    document.querySelectorAll('a[href="#booking"], .svc-book').forEach(btn => {
        btn.addEventListener('click', openBookingDrawer);
    });
    
    if (closeBookDrawer) {
        closeBookDrawer.addEventListener('click', closeBookingDrawerFunc);
    }
    if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', closeBookingDrawerFunc);
    }

    // Adjust booking submit listener to close drawer
    const bookingFormEl = document.getElementById('bookingForm');
    if (bookingFormEl) {
        // We extend the existing form submit listener
        bookingFormEl.addEventListener('submit', () => {
            if (window.innerWidth <= 768) {
                setTimeout(closeBookingDrawerFunc, 2000);
            }
        });
    }

    // ── Collapsible Accordion Price Cards (Mobile Only) ──
    const priceCards = document.querySelectorAll('.price-card');
    
    priceCards.forEach(card => {
        const head = card.querySelector('.pc-head');
        if (head) {
            head.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    const isOpen = card.classList.contains('open');
                    
                    priceCards.forEach(c => c.classList.remove('open'));
                    
                    if (!isOpen) {
                        card.classList.add('open');
                        setTimeout(() => {
                            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }, 250);
                    }
                }
            });
        }
    });

    // ── Inject spinner style ──
    const ss = document.createElement('style');
    ss.textContent = `.spinner{display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite;margin-left:8px;vertical-align:middle}@keyframes spin{to{transform:rotate(360deg)}}`;
    document.head.appendChild(ss);

});
