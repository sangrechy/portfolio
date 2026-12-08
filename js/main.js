/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER — MITHUN PORTFOLIO (2027 EDITION)
 * Theme Toggle · Scroll Companions (Bike & Hanging Scrollbar) · IST Clock
 * Portfolio Filters · Interactive Project Detail Modal
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    if (typeof window.initPortfolioSprites === 'function') {
        window.initPortfolioSprites();
    }

    const htmlEl = document.documentElement;
    const THEME_STORAGE_KEY = 'portfolio_theme_blue';

    // ========================================================================
    // 1. THEME ENGINE (Defaults to Dark #121212 + Royal Blue)
    // ========================================================================
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeJane = document.getElementById('theme-jane');

    function applyTheme(theme) {
        const valid = theme === 'light' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', valid);
        try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (e) {}

        if (themeJane) {
            themeJane.src = valid === 'dark' ? 'res/chibi_jane/night.png' : 'res/chibi_jane/day.png';
        }
    }

    let initialTheme = 'dark';
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'dark' || stored === 'light') initialTheme = stored;
    } catch (e) {}
    applyTheme(initialTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // ========================================================================
    // 2. LIVE CHENNAI (IST) CLOCK
    // ========================================================================
    const istClockEl = document.getElementById('ist-clock');
    function updateIstClock() {
        if (!istClockEl) return;
        try {
            const formatted = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            }).format(new Date());
            istClockEl.textContent = `Chennai, IN · ${formatted.toUpperCase()} IST`;
        } catch (e) {
            istClockEl.textContent = 'Chennai, IN · IST';
        }
    }
    updateIstClock();
    setInterval(updateIstClock, 15000);

    // ========================================================================
    // 3. SCROLL COMPANIONS, ANIMATIONS & NAVIGATION SCROLL-SPY
    // ========================================================================
    const bikeLane = document.getElementById('bike-lane');
    const bikeRunner = document.getElementById('bike-runner');
    const bikeDepth = document.getElementById('bike-depth');
    const hangingTrack = document.getElementById('hanging-track');
    const clingingCarriage = document.getElementById('clinging-carriage');
    const navItems = document.querySelectorAll('.primary-nav .nav-item[data-section]');
    const sections = ['home', 'services', 'about', 'portfolio']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    let lastScrollY = window.scrollY;
    let bikeStopTimer = null;
    let isDraggingScrollbar = false;

    if (window.portfolioSprites) {
        if (window.portfolioSprites.clinging) window.portfolioSprites.clinging.start();
        if (window.portfolioSprites.bye) window.portfolioSprites.bye.start();
    }

    function syncScrollCompanions() {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
        const delta = scrollTop - lastScrollY;

        if (bikeLane && bikeRunner) {
            const laneH = bikeLane.clientHeight || 400;
            const unitH = bikeRunner.offsetHeight || 64;
            bikeRunner.style.top = `${ratio * Math.max(0, laneH - unitH)}px`;
            if (bikeDepth) {
                bikeDepth.textContent = `${String(Math.round(ratio * 100)).padStart(2, '0')}%`;
            }

            if (Math.abs(delta) > 1 && window.portfolioSprites && window.portfolioSprites.bike) {
                window.portfolioSprites.bike.setSequence(
                    delta > 0 ? 'res/chibi_jane/bike_front/' : 'res/chibi_jane/bike_back/'
                );
                window.portfolioSprites.bike.start();
                if (bikeStopTimer) clearTimeout(bikeStopTimer);
                bikeStopTimer = setTimeout(() => {
                    if (window.portfolioSprites && window.portfolioSprites.bike) {
                        window.portfolioSprites.bike.stop();
                    }
                }, 180);
            }
        }

        if (!isDraggingScrollbar && hangingTrack && clingingCarriage) {
            const trackH = hangingTrack.clientHeight || 400;
            const ch = clingingCarriage.offsetHeight || 70;
            clingingCarriage.style.top = `${ratio * Math.max(0, trackH - ch)}px`;
        }

        let currentSectionId = 'home';
        const triggerOffset = scrollTop + 220;
        sections.forEach(sec => {
            if (sec.offsetTop <= triggerOffset) currentSectionId = sec.id;
        });
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === currentSectionId);
        });

        lastScrollY = scrollTop;
    }

    syncScrollCompanions();
    window.addEventListener('scroll', syncScrollCompanions, { passive: true });
    window.addEventListener('resize', syncScrollCompanions);

    if (hangingTrack && clingingCarriage) {
        let grabOffsetY = 0;

        function metrics() {
            const rect = hangingTrack.getBoundingClientRect();
            const ch = clingingCarriage.offsetHeight || 70;
            const maxTravel = Math.max(1, rect.height - ch);
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            return { rect, ch, maxTravel, maxScroll };
        }

        function jumpToThumbY(y, m) {
            const clamped = Math.max(0, Math.min(m.maxTravel, y));
            clingingCarriage.style.top = `${clamped}px`;
            window.scrollTo({
                top: (clamped / m.maxTravel) * m.maxScroll,
                behavior: 'instant'
            });
        }

        clingingCarriage.addEventListener('pointerdown', (e) => {
            isDraggingScrollbar = true;
            clingingCarriage.setPointerCapture(e.pointerId);
            clingingCarriage.classList.add('is-dragging');
            grabOffsetY = e.clientY - clingingCarriage.getBoundingClientRect().top;
            document.body.style.userSelect = 'none';
            e.preventDefault();
            e.stopPropagation();
        });

        clingingCarriage.addEventListener('pointermove', (e) => {
            if (!isDraggingScrollbar) return;
            const m = metrics();
            jumpToThumbY(e.clientY - m.rect.top - grabOffsetY, m);
        });

        function stopDrag(e) {
            if (!isDraggingScrollbar) return;
            isDraggingScrollbar = false;
            try { clingingCarriage.releasePointerCapture(e.pointerId); } catch (err) {}
            clingingCarriage.classList.remove('is-dragging');
            document.body.style.userSelect = '';
        }

        clingingCarriage.addEventListener('pointerup', stopDrag);
        clingingCarriage.addEventListener('pointercancel', stopDrag);

        hangingTrack.addEventListener('pointerdown', (e) => {
            if (e.target.closest('#clinging-carriage')) return;
            const m = metrics();
            jumpToThumbY(e.clientY - m.rect.top - m.ch / 2, m);
        });
    }

    // ========================================================================
    // 4. PORTFOLIO CATEGORY FILTERS & INTERACTIVE PROJECT MODAL
    // ========================================================================
    const filterBtns = document.querySelectorAll('.pf-filter-btn[data-filter]');
    const pfCards = document.querySelectorAll('.pf-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter') || 'all';

            pfCards.forEach(card => {
                const cats = (card.getAttribute('data-cats') || '').split(/\s+/);
                const visible = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden', !visible);
            });
        });
    });

    const PROJECT_DATA = {
        netvision: {
            cat: 'Network Security & Full Stack',
            title: 'NetVision — Real-Time Network Traffic & Intelligence Dashboard',
            desc: 'A real-time network traffic analysis platform that captures live packet streams via TShark, discovers connected devices, inspects protocols, and resolves host domains using DNS and TLS SNI telemetry with instant Socket.IO dashboard streaming.',
            mediaType: 'image',
            src: 'res/project_images/nv.png',
            chips: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Socket.IO', 'TShark', 'Python'],
            repo: 'https://github.com/sangrechy/project_netvision',
            vault: 'projects.html#netvision'
        },
        vital: {
            cat: 'Embedded Biomedical & TinyML',
            title: 'Edge AI Wearable Health Monitor (Vital Monitoring System)',
            desc: 'An ESP32-S3 wearable biomedical system capturing ECG, optical pulse, skin temperature, and motion. Features on-edge TinyML inference models for cardiac arrhythmia and stress classification, streaming live telemetry over Bluetooth Low Energy (BLE) to a FastAPI WebSocket dashboard.',
            mediaType: 'image',
            src: 'res/project_images/vm/s1.jpeg',
            chips: ['ESP32-S3', 'TinyML / Edge AI', 'BLE', 'FastAPI', 'WebSockets', 'React', 'Embedded C++'],
            repo: 'https://github.com/sangrechy/college_coe_project_vital_monitoring_system',
            vault: 'projects.html#vital-monitoring'
        },
        chargelink: {
            cat: 'Power Electronics & BLE Mobile',
            title: 'ChargeLink — Smart Bypass Charger & Hardware Telemetry Station',
            desc: 'An inline smart power management box designed around ESP32 and INA219 current/voltage sensors to analyze fast-charging handshakes, negotiate optimal cross-brand power delivery profiles, protect battery health with relay cutoff thresholds, and stream live telemetry to a custom Flutter mobile app over BLE GATT.',
            mediaType: 'image',
            src: 'res/project_images/cl/i1.jpg',
            chips: ['ESP32', 'Flutter', 'Dart', 'BLE GATT', 'INA219 Sensor', 'Power Electronics', 'C++'],
            repo: 'https://github.com/sangrechy/college_project_charge_link',
            vault: 'projects.html#chargelink'
        },
        flood: {
            cat: 'IoT Sensors & Machine Learning',
            title: 'Road-Mounted IoT Flood Monitoring & Prediction System',
            desc: 'An autonomous IoT system deployed on roadsides that monitors rainfall and rising water levels via ESP32. Sensor data streams into pre-trained machine learning forecasting models (depth forecast & flood severity classification), broadcasting live predictions and alert notifications to a real-time web portal.',
            mediaType: 'video',
            src: 'res/project_images/fp/v1.mp4',
            poster: 'res/project_images/fp/i1.jpg',
            chips: ['ESP32', 'Machine Learning', 'Scikit-Learn', 'Python', 'Node.js', 'Express', 'Ultrasonic & Rain Sensors'],
            repo: 'https://github.com/sangrechy/college_project_road_mounted_flood_prediction_system',
            vault: 'projects.html#flood-prediction'
        },
        petlink: {
            cat: 'Robotics & Computer Vision',
            title: 'PetLink — AI Companion Robotic Rover',
            desc: 'An autonomous robotic pet platform built upon a 4WD chassis with dual ESP32 microcontrollers, a 2-axis Pan/Tilt camera gimbal, and Python web control stream. Designed as an experimental testbed for real-time person tracking, responsive computer vision behaviors, and interactive companion robotics.',
            mediaType: 'video',
            src: 'res/project_images/pl/v1.mp4',
            poster: 'res/project_images/pl/i1.jpg',
            chips: ['Dual ESP32', '4WD Rover Chassis', 'Pan/Tilt Gimbal', 'Python', 'OpenCV', 'WebRTC / MJPEG', 'Motor Drivers'],
            repo: 'https://github.com/sangrechy/project_pet_link',
            vault: 'projects.html#petlink'
        }
    };

    const projModal = document.getElementById('project-modal');
    const projModalStage = document.getElementById('proj-modal-stage');
    const projModalCat = document.getElementById('proj-modal-cat');
    const projModalTitle = document.getElementById('proj-modal-title');
    const projModalDesc = document.getElementById('proj-modal-desc');
    const projModalChips = document.getElementById('proj-modal-chips');
    const projModalRepo = document.getElementById('proj-modal-repo');
    const projModalVault = document.getElementById('proj-modal-vault');

    function closeProjectModal() {
        if (!projModal) return;
        projModal.classList.add('hidden');
        projModal.setAttribute('aria-hidden', 'true');
        if (projModalStage) {
            const vid = projModalStage.querySelector('video');
            if (vid) vid.pause();
        }
    }

    document.querySelectorAll('.pf-card[data-proj-key]').forEach(card => {
        card.addEventListener('click', () => {
            const key = card.getAttribute('data-proj-key');
            const info = PROJECT_DATA[key];
            if (!info || !projModal) return;

            if (projModalStage) {
                const mediaHtml = info.mediaType === 'video'
                    ? `<video src="${info.src}" poster="${info.poster || ''}" controls autoplay playsinline></video>`
                    : `<img src="${info.src}" alt="${info.title}">`;
                projModalStage.innerHTML = `${mediaHtml}<button type="button" id="proj-modal-close-dyn" class="proj-modal-close" aria-label="Close">&times;</button>`;
                const closeDyn = document.getElementById('proj-modal-close-dyn');
                if (closeDyn) closeDyn.addEventListener('click', closeProjectModal);
            }

            if (projModalCat) projModalCat.textContent = info.cat;
            if (projModalTitle) projModalTitle.textContent = info.title;
            if (projModalDesc) projModalDesc.textContent = info.desc;
            if (projModalChips) {
                projModalChips.innerHTML = info.chips.map(c => `<span class="proj-chip">${c}</span>`).join('');
            }
            if (projModalRepo) projModalRepo.href = info.repo;
            if (projModalVault) projModalVault.href = info.vault;

            projModal.classList.remove('hidden');
            projModal.setAttribute('aria-hidden', 'false');
        });
    });

    if (projModal) {
        projModal.addEventListener('click', (e) => {
            if (e.target === projModal) closeProjectModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeProjectModal();
    });
});
