/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER — MITHUN PORTFOLIO (2027 EDITION)
 * Charcoal + Royal Blue Theme · Portfolio Filters & Detail Modal
 * Contact Form -> OTP Telegram Bridge · Scroll Companions · Admin Console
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
    // 2. ONCE-PER-SESSION PRELOADER
    // ========================================================================
    const preloader = document.getElementById('preloader-curtain');
    const preloaderBar = document.getElementById('preloader-bar');
    const preloaderPct = document.getElementById('preloader-pct');
    const preloaderLabel = document.getElementById('preloader-label');
    const preloaderPicture = document.getElementById('preloader-picture');
    const preloaderSkip = document.getElementById('preloader-skip');

    let preloaderDone = false;

    function finishPreloader(immediate = false) {
        if (preloaderDone) return;
        preloaderDone = true;

        try { sessionStorage.setItem('mithun_preloader_blue', '1'); } catch (e) {}

        if (window.portfolioSprites && window.portfolioSprites.clinging) {
            window.portfolioSprites.clinging.start();
        }

        if (!preloader) return;

        if (immediate) {
            preloader.classList.add('hidden');
            syncScrollCompanions();
            return;
        }

        preloader.classList.add('is-leaving');
        setTimeout(() => {
            preloader.classList.add('hidden');
            syncScrollCompanions();
        }, 280);
    }

    if (preloaderSkip) {
        preloaderSkip.addEventListener('click', () => finishPreloader(false));
    }

    const alreadySeen = (() => {
        try { return sessionStorage.getItem('mithun_preloader_blue') === '1'; } catch (e) { return false; }
    })();

    if (alreadySeen || window.location.hash) {
        finishPreloader(true);
    } else {
        const DURATION_MS = 650;
        const t0 = performance.now();

        function tickLoader(now) {
            if (preloaderDone) return;
            const ratio = Math.min((now - t0) / DURATION_MS, 1);
            const eased = 1 - Math.pow(1 - ratio, 3);
            const pct = Math.round(eased * 100);

            if (preloaderBar) preloaderBar.style.width = `${pct}%`;
            if (preloaderPct) preloaderPct.textContent = `${pct}%`;

            if (ratio < 1) {
                requestAnimationFrame(tickLoader);
            } else {
                if (preloaderLabel) preloaderLabel.textContent = 'Welcome!';
                if (preloaderPicture) {
                    preloaderPicture.innerHTML = `
                        <source srcset="res/chibi_jane/welcome.webp" type="image/webp">
                        <img src="res/chibi_jane/welcome.gif" alt="Welcome" class="sticker-render">
                    `;
                }
                setTimeout(() => finishPreloader(false), 360);
            }
        }
        requestAnimationFrame(tickLoader);
    }

    // ========================================================================
    // 3. LIVE CHENNAI (IST) CLOCK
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
    // 4. SCROLL COMPANIONS & NAVIGATION SCROLL-SPY
    // ========================================================================
    const bikeLane = document.getElementById('bike-lane');
    const bikeRunner = document.getElementById('bike-runner');
    const bikeDepth = document.getElementById('bike-depth');
    const hangingTrack = document.getElementById('hanging-track');
    const clingingCarriage = document.getElementById('clinging-carriage');
    const navItems = document.querySelectorAll('.primary-nav .nav-item[data-section]');
    const sections = ['home', 'services', 'about', 'portfolio', 'contact']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    let lastScrollY = window.scrollY;
    let bikeStopTimer = null;
    let isDraggingScrollbar = false;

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

            if (Math.abs(delta) > 1 && window.portfolioSprites.bike) {
                window.portfolioSprites.bike.setSequence(
                    delta > 0 ? 'res/chibi_jane/bike_front/' : 'res/chibi_jane/bike_back/'
                );
                window.portfolioSprites.bike.start();
                if (bikeStopTimer) clearTimeout(bikeStopTimer);
                bikeStopTimer = setTimeout(() => {
                    if (window.portfolioSprites.bike) window.portfolioSprites.bike.stop();
                }, 160);
            }
        }

        if (!isDraggingScrollbar && hangingTrack && clingingCarriage) {
            const trackH = hangingTrack.clientHeight || 400;
            const ch = clingingCarriage.offsetHeight || 70;
            clingingCarriage.style.top = `${ratio * Math.max(0, trackH - ch)}px`;
        }

        if (window.portfolioSprites && window.portfolioSprites.bye) {
            if (ratio > 0.85) window.portfolioSprites.bye.start();
            else window.portfolioSprites.bye.stop();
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
            window.scrollTo(0, (clamped / m.maxTravel) * m.maxScroll);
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
    // 5. PORTFOLIO CATEGORY FILTERS & INTERACTIVE PROJECT MODAL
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
            desc: 'A live packet-inspection and network intelligence platform powered by TShark. Discovers active LAN devices, inspects transport protocols, and resolves host domains via DNS and TLS SNI telemetry with instant Socket.IO streaming.',
            mediaType: 'image',
            src: 'res/project_images/nv.png',
            chips: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Socket.IO', 'TShark', 'Python'],
            repo: 'https://github.com/sangrechy/project_netvision',
            vault: 'projects.html#netvision'
        },
        vital: {
            cat: 'Embedded Biomedical & TinyML',
            title: 'Edge AI Wearable Health Monitor (Vital Monitoring System)',
            desc: 'An ESP32-S3 wearable biomedical rig capturing ECG waveforms, optical pulse oximetry, skin temperature, and motion. Runs on-device TinyML cardiac arrhythmia inference and streams live telemetry over BLE GATT to a FastAPI WebSocket dashboard.',
            mediaType: 'image',
            src: 'res/project_images/vm/s1.jpeg',
            chips: ['ESP32-S3', 'TinyML / Edge AI', 'BLE GATT', 'FastAPI', 'WebSockets', 'React', 'Embedded C++'],
            repo: 'https://github.com/sangrechy/college_coe_project_vital_monitoring_system',
            vault: 'projects.html#vital-monitoring'
        },
        chargelink: {
            cat: 'Power Electronics & BLE Mobile',
            title: 'ChargeLink — Smart Bypass Charger & Hardware Telemetry Station',
            desc: 'An inline smart power management box built around ESP32, INA219 shunt current/voltage sensors, and optocoupled relay stages. Profiles CC/CV charging curves, enforces battery-health cutoff thresholds, and streams live wattage telemetry to a custom Flutter mobile app.',
            mediaType: 'image',
            src: 'res/project_images/cl/i1.jpg',
            chips: ['ESP32', 'Flutter', 'Dart', 'BLE GATT', 'INA219 Shunt', 'Power Electronics', 'C++'],
            repo: 'https://github.com/sangrechy/college_project_charge_link',
            vault: 'projects.html#chargelink'
        },
        flood: {
            cat: 'IoT Sensors & Machine Learning',
            title: 'Road-Mounted IoT Flood Monitoring & Prediction System',
            desc: 'Autonomous roadside ESP32 telemetry enclosure pairing ultrasonic water-depth transducers and rain gauges with Scikit-Learn forecasting models to classify flood severity and broadcast real-time alerts.',
            mediaType: 'video',
            src: 'res/project_images/fp/v1.mp4',
            poster: 'res/project_images/fp/i1.jpg',
            chips: ['ESP32', 'Scikit-Learn', 'Python', 'Node.js', 'Express', 'Ultrasonic & Rain Sensors'],
            repo: 'https://github.com/sangrechy/college_project_road_mounted_flood_prediction_system',
            vault: 'projects.html#flood-prediction'
        },
        petlink: {
            cat: 'Robotics & Computer Vision',
            title: 'PetLink — Dual-ESP32 Vision Companion Rover',
            desc: 'An autonomous 4WD companion rover integrating dual ESP32 microcontrollers, a 2-axis servo pan/tilt camera turret, and a Python OpenCV tracking pipeline for responsive real-time person following.',
            mediaType: 'video',
            src: 'res/project_images/pl/v1.mp4',
            poster: 'res/project_images/pl/i1.jpg',
            chips: ['Dual ESP32', '4WD Chassis', '2-Axis Gimbal', 'Python', 'OpenCV', 'MJPEG Stream'],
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
    const projModalInquire = document.getElementById('proj-modal-inquire');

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
    if (projModalInquire) {
        projModalInquire.addEventListener('click', () => closeProjectModal());
    }

    // ========================================================================
    // 6. BACKEND API, TELEMETRY, CONTACT FORM & LIVE TELEGRAM CHAT RELAY
    // ========================================================================
    function getBackendUrl(path) {
        const origin = window.location.origin || '';
        if (origin.startsWith('http') && (origin.includes(':8000') || (!origin.includes(':5500') && !origin.includes(':3000')))) {
            return path;
        }
        return `http://127.0.0.1:8000${path}`;
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    try {
        fetch(getBackendUrl('/api/telemetry/visit'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ page: window.location.pathname })
        }).catch(() => {});
    } catch (e) {}

    const trackResume = () => {
        try {
            fetch(getBackendUrl('/api/telemetry/resume'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ page: window.location.pathname }),
                keepalive: true
            }).catch(() => {});
        } catch (e) {}
    };
    const dlResumeBtn = document.getElementById('download-resume-btn');
    const vwResumeBtn = document.getElementById('view-resume-btn');
    if (dlResumeBtn) dlResumeBtn.addEventListener('click', trackResume);
    if (vwResumeBtn) vwResumeBtn.addEventListener('click', trackResume);

    function setCookie(name, value, days = 10) {
        const expires = new Date(Date.now() + days * 864e5).toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    }
    function getCookie(name) {
        return document.cookie.split('; ').reduce((acc, part) => {
            const [k, v] = part.split('=');
            return k === name ? decodeURIComponent(v || '') : acc;
        }, '');
    }
    function deleteCookie(name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }

    function saveChatSession(name, email, token = '') {
        const payload = JSON.stringify({ name, email, token, timestamp: Date.now() });
        setCookie('portfolio_chat_user', payload, 10);
        try { localStorage.setItem('portfolio_chat_user', payload); } catch (e) {}
    }

    function readChatSession() {
        try {
            const raw = getCookie('portfolio_chat_user') || localStorage.getItem('portfolio_chat_user');
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function clearChatSession() {
        deleteCookie('portfolio_chat_user');
        try { localStorage.removeItem('portfolio_chat_user'); } catch (e) {}
    }

    const chatOverlay = document.getElementById('chat-modal-overlay');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatLogoutBtn = document.getElementById('chat-logout-btn');
    const chatTriggers = document.querySelectorAll('.open-chat-trigger');
    const chatStepIntro = document.getElementById('chat-step-intro');
    const chatStepConvo = document.getElementById('chat-step-convo');
    const chatOnboardingForm = document.getElementById('chat-onboarding-form');
    const chatInputName = document.getElementById('chat-input-name');
    const chatInputEmail = document.getElementById('chat-input-email');
    const startChatBtn = document.getElementById('start-chat-btn');
    const chatOtpForm = document.getElementById('chat-otp-form');
    const chatInputOtp = document.getElementById('chat-input-otp');
    const otpTargetEmailDisplay = document.getElementById('otp-target-email-display');
    const otpErrorMsg = document.getElementById('otp-error-msg');
    const verifyOtpBtn = document.getElementById('verify-otp-btn');
    const resendOtpBtn = document.getElementById('resend-otp-btn');
    const changeEmailBtn = document.getElementById('change-email-btn');
    const chatSendForm = document.getElementById('chat-send-form');
    const chatComposerInput = document.getElementById('chat-composer-input');
    const chatStream = document.getElementById('chat-stream');

    let chatUser = { name: '', email: '', token: '' };
    let pendingOtpUser = { name: '', email: '' };
    let queuedContactDraft = '';
    let chatPollTimer = null;
    const seenReplyIds = new Set();

    function openChatModal() {
        if (!chatOverlay) return;
        chatOverlay.classList.remove('hidden');
        chatOverlay.setAttribute('aria-hidden', 'false');
        if (!chatStepConvo.classList.contains('hidden') && chatComposerInput) {
            setTimeout(() => chatComposerInput.focus(), 60);
        }
    }

    function closeChatModal() {
        if (!chatOverlay) return;
        chatOverlay.classList.add('hidden');
        chatOverlay.setAttribute('aria-hidden', 'true');
    }

    chatTriggers.forEach(btn => btn.addEventListener('click', openChatModal));
    if (chatCloseBtn) chatCloseBtn.addEventListener('click', closeChatModal);
    if (chatOverlay) {
        chatOverlay.addEventListener('click', (e) => {
            if (e.target === chatOverlay) closeChatModal();
        });
    }

    function appendMessage(type, text) {
        if (!chatStream) return;
        const row = document.createElement('div');
        row.className = `chat-bubble-row ${type}`;
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (type === 'received') {
            row.innerHTML = `
                <img src="res/chibi_jane/dp.png" alt="Mithun" class="chat-bubble-dp">
                <div class="chat-bubble">
                    <span class="sender-name">Mithun</span>
                    <p>${escapeHtml(text)}</p>
                    <span class="bubble-time">${timeStr}</span>
                </div>
            `;
        } else {
            row.innerHTML = `
                <div class="chat-bubble">
                    <p>${escapeHtml(text)}</p>
                    <span class="bubble-time">${timeStr}</span>
                </div>
            `;
        }
        chatStream.appendChild(row);
        chatStream.scrollTop = chatStream.scrollHeight;
    }

    async function dispatchChatMessage(message) {
        if (!message || !chatUser.email) return;
        appendMessage('sent', message);
        startChatPolling(chatUser.email);
        try {
            const res = await fetch(getBackendUrl('/api/chat'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: chatUser.name,
                    email: chatUser.email,
                    message
                })
            });
            if (res.ok) {
                setTimeout(() => fetchReplies(chatUser.email), 600);
            }
        } catch (e) {}
    }

    async function fetchReplies(email) {
        if (!email) return;
        try {
            const res = await fetch(getBackendUrl(`/api/chat/poll?email=${encodeURIComponent(email)}`));
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data.messages)) {
                    data.messages.forEach(msg => {
                        if (!seenReplyIds.has(msg.id)) {
                            seenReplyIds.add(msg.id);
                            appendMessage('received', msg.message);
                        }
                    });
                }
            }
        } catch (e) {}
    }

    function startChatPolling(email) {
        if (!email) return;
        if (chatPollTimer) clearInterval(chatPollTimer);
        fetchReplies(email);
        chatPollTimer = setInterval(() => {
            if (!email || chatStepConvo.classList.contains('hidden')) return;
            fetchReplies(email);
        }, 1200);
    }

    async function enterConversationView(isReturning = false) {
        chatStepIntro.classList.add('hidden');
        chatStepConvo.classList.remove('hidden');
        if (chatLogoutBtn) chatLogoutBtn.classList.remove('hidden');

        if (isReturning) {
            try {
                const res = await fetch(getBackendUrl(`/api/chat/history?email=${encodeURIComponent(chatUser.email)}`));
                if (res.ok) {
                    const data = await res.json();
                    chatStream.innerHTML = '';
                    if (Array.isArray(data.history) && data.history.length > 0) {
                        data.history.forEach(item => {
                            seenReplyIds.add(item.id);
                            appendMessage(item.type, item.message);
                        });
                    } else {
                        appendMessage('received', `Welcome back, ${chatUser.name}! Direct Telegram relay is connected.`);
                    }
                }
            } catch (e) {
                chatStream.innerHTML = '';
                appendMessage('received', `Welcome back, ${chatUser.name}!`);
            }
        } else {
            chatStream.innerHTML = '';
            appendMessage('received', `Hi ${chatUser.name} — your email is verified and connected to Mithun’s Telegram!`);
        }

        if (queuedContactDraft) {
            const draft = queuedContactDraft;
            queuedContactDraft = '';
            await dispatchChatMessage(draft);
        }

        startChatPolling(chatUser.email);
    }

    const existingSession = readChatSession();
    if (existingSession && existingSession.name && existingSession.email && existingSession.token) {
        chatUser = {
            name: existingSession.name,
            email: existingSession.email,
            token: existingSession.token
        };
        enterConversationView(true);
    }

    // Wire On-Page Contact Form Directly into Verified Telegram Relay
    const pageContactForm = document.getElementById('page-contact-form');
    if (pageContactForm) {
        pageContactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = (document.getElementById('contact-name')?.value || '').trim();
            const email = (document.getElementById('contact-email')?.value || '').trim();
            const org = (document.getElementById('contact-org')?.value || '').trim();
            const topic = (document.getElementById('contact-timeline')?.value || '').trim();
            const details = (document.getElementById('contact-details')?.value || '').trim();
            if (!name || !email || !details) return;

            const formattedMsg = `[${topic}${org ? ' · ' + org : ''}] ${details}`;

            if (chatUser.email && chatUser.email.toLowerCase() === email.toLowerCase()) {
                openChatModal();
                await dispatchChatMessage(formattedMsg);
                pageContactForm.reset();
                return;
            }

            // Otherwise verify via OTP & auto-send once verified
            queuedContactDraft = formattedMsg;
            pendingOtpUser = { name, email };
            if (chatInputName) chatInputName.value = name;
            if (chatInputEmail) chatInputEmail.value = email;
            openChatModal();

            try {
                const resp = await fetch(getBackendUrl('/api/otp/send'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email })
                });
                const data = await resp.json();
                if (resp.ok && data.status === 'success') {
                    chatOnboardingForm.classList.add('hidden');
                    chatOtpForm.classList.remove('hidden');
                    if (otpTargetEmailDisplay) otpTargetEmailDisplay.textContent = email;
                    if (chatInputOtp) {
                        chatInputOtp.value = '';
                        chatInputOtp.focus();
                    }
                    pageContactForm.reset();
                }
            } catch (err) {}
        });
    }

    if (chatOnboardingForm) {
        chatOnboardingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = chatInputName.value.trim();
            const email = chatInputEmail.value.trim();
            if (!name || !email) return;

            pendingOtpUser = { name, email };
            if (startChatBtn) {
                startChatBtn.disabled = true;
                startChatBtn.textContent = 'Sending code...';
            }

            try {
                const resp = await fetch(getBackendUrl('/api/otp/send'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email })
                });
                const data = await resp.json();
                if (resp.ok && data.status === 'success') {
                    chatOnboardingForm.classList.add('hidden');
                    chatOtpForm.classList.remove('hidden');
                    if (otpTargetEmailDisplay) otpTargetEmailDisplay.textContent = email;
                    if (otpErrorMsg) otpErrorMsg.classList.add('hidden');
                    if (chatInputOtp) {
                        chatInputOtp.value = '';
                        chatInputOtp.focus();
                    }
                } else {
                    alert(data.detail || 'Could not dispatch verification code.');
                }
            } catch (err) {
                alert('Unable to reach verification service.');
            } finally {
                if (startChatBtn) {
                    startChatBtn.disabled = false;
                    startChatBtn.textContent = 'Send Verification Code';
                }
            }
        });
    }

    if (chatOtpForm) {
        chatOtpForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const otp = chatInputOtp ? chatInputOtp.value.trim() : '';
            if (otp.length !== 6) {
                if (otpErrorMsg) {
                    otpErrorMsg.textContent = 'Enter a valid 6-digit code.';
                    otpErrorMsg.classList.remove('hidden');
                }
                return;
            }

            if (verifyOtpBtn) {
                verifyOtpBtn.disabled = true;
                verifyOtpBtn.textContent = 'Verifying...';
            }

            try {
                const resp = await fetch(getBackendUrl('/api/otp/verify'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: pendingOtpUser.name,
                        email: pendingOtpUser.email,
                        otp
                    })
                });
                const data = await resp.json();
                if (resp.ok && data.verified) {
                    chatUser = {
                        name: pendingOtpUser.name,
                        email: pendingOtpUser.email,
                        token: data.token || 'verified_token'
                    };
                    saveChatSession(chatUser.name, chatUser.email, chatUser.token);
                    chatOtpForm.classList.add('hidden');
                    chatOnboardingForm.classList.remove('hidden');
                    if (otpErrorMsg) otpErrorMsg.classList.add('hidden');
                    await enterConversationView(false);
                } else if (otpErrorMsg) {
                    otpErrorMsg.textContent = data.detail || 'Invalid code. Please try again.';
                    otpErrorMsg.classList.remove('hidden');
                }
            } catch (err) {
                if (otpErrorMsg) {
                    otpErrorMsg.textContent = 'Network error verifying code.';
                    otpErrorMsg.classList.remove('hidden');
                }
            } finally {
                if (verifyOtpBtn) {
                    verifyOtpBtn.disabled = false;
                    verifyOtpBtn.textContent = 'Verify & Start Chat';
                }
            }
        });
    }

    if (resendOtpBtn) {
        resendOtpBtn.addEventListener('click', async () => {
            if (!pendingOtpUser.email) return;
            resendOtpBtn.disabled = true;
            resendOtpBtn.textContent = 'Sending...';
            try {
                await fetch(getBackendUrl('/api/otp/send'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(pendingOtpUser)
                });
                resendOtpBtn.textContent = 'Sent!';
            } catch (e) {
                resendOtpBtn.textContent = 'Failed';
            }
            setTimeout(() => {
                resendOtpBtn.textContent = 'Resend code';
                resendOtpBtn.disabled = false;
            }, 2500);
        });
    }

    if (changeEmailBtn) {
        changeEmailBtn.addEventListener('click', () => {
            chatOtpForm.classList.add('hidden');
            chatOnboardingForm.classList.remove('hidden');
            if (otpErrorMsg) otpErrorMsg.classList.add('hidden');
        });
    }

    if (chatLogoutBtn) {
        chatLogoutBtn.addEventListener('click', () => {
            if (chatUser.email) {
                try {
                    fetch(getBackendUrl('/api/chat/status'), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            name: chatUser.name,
                            email: chatUser.email,
                            action: 'logout'
                        }),
                        keepalive: true
                    }).catch(() => {});
                } catch (e) {}
            }
            clearChatSession();
            chatUser = { name: '', email: '', token: '' };
            pendingOtpUser = { name: '', email: '' };
            if (chatPollTimer) clearInterval(chatPollTimer);
            chatStepConvo.classList.add('hidden');
            chatStepIntro.classList.remove('hidden');
            chatLogoutBtn.classList.add('hidden');
            chatStream.innerHTML = '';
        });
    }

    if (chatSendForm) {
        chatSendForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = chatComposerInput.value.trim();
            if (!message) return;
            chatComposerInput.value = '';
            await dispatchChatMessage(message);
        });
    }

    window.addEventListener('beforeunload', () => {
        try {
            navigator.sendBeacon(
                getBackendUrl('/api/telemetry/exit'),
                JSON.stringify({ page: window.location.pathname })
            );
        } catch (e) {}

        if (chatUser.email && chatUser.name) {
            try {
                navigator.sendBeacon(
                    getBackendUrl('/api/chat/status'),
                    JSON.stringify({
                        name: chatUser.name,
                        email: chatUser.email,
                        action: 'reload_or_exit'
                    })
                );
            } catch (e) {}
        }
    });

    // ========================================================================
    // 7. ADMINISTRATOR TELEMETRY & LIVE CHAT CONSOLE
    // ========================================================================
    const ADMIN_TOKEN_KEY = 'mithun_admin_token';
    const footerAdminBtn = document.getElementById('footer-admin-btn');
    const adminLoginModal = document.getElementById('admin-login-modal');
    const adminLoginCloseBtn = document.getElementById('admin-login-close-btn');
    const adminLoginForm = document.getElementById('admin-login-form');
    const adminPasswordInput = document.getElementById('admin-password-input');
    const adminLoginError = document.getElementById('admin-login-error');
    const adminSubmitLoginBtn = document.getElementById('admin-submit-login-btn');

    const adminDashboardOverlay = document.getElementById('admin-dashboard-overlay');
    const adminPortalCloseBtn = document.getElementById('admin-portal-close-btn');
    const adminLogoutTrigger = document.getElementById('admin-logout-trigger');
    const tabBtnChats = document.getElementById('tab-btn-chats');
    const tabBtnLogs = document.getElementById('tab-btn-logs');
    const adminChatPanel = document.getElementById('admin-chat-panel');
    const adminLogsPanel = document.getElementById('admin-logs-panel');
    const adminChatWorkstation = document.querySelector('.admin-chat-workstation');
    const adminRefreshConvos = document.getElementById('admin-refresh-convos');
    const adminSearchVisitors = document.getElementById('admin-search-visitors');
    const adminConvosList = document.getElementById('admin-convos-list');
    const adminNoConvoPlaceholder = document.getElementById('admin-no-convo-placeholder');
    const adminActiveThreadView = document.getElementById('admin-active-thread-view');
    const adminBackToListBtn = document.getElementById('admin-back-to-list-btn');
    const activeVisitorName = document.getElementById('active-visitor-name');
    const activeVisitorStatusBadge = document.getElementById('active-visitor-status-badge');
    const activeVisitorEmail = document.getElementById('active-visitor-email');
    const activeVisitorLocation = document.getElementById('active-visitor-location');
    const adminMessagesTimeline = document.getElementById('admin-messages-timeline');
    const adminReplyForm = document.getElementById('admin-reply-form');
    const adminReplyText = document.getElementById('admin-reply-text');
    const adminReplySendBtn = document.getElementById('admin-reply-send-btn');
    const adminLogFilterSelect = document.getElementById('admin-log-filter-select');
    const adminLogSearchInput = document.getElementById('admin-log-search-input');
    const adminRefreshLogsBtn = document.getElementById('admin-refresh-logs-btn');
    const adminLogsScrollArea = document.getElementById('admin-logs-scroll-area');

    let currentAdminChatEmail = null;
    let adminChatsPollTimer = null;
    let adminThreadPollTimer = null;
    let cachedConvos = [];
    let logsDebounce = null;

    const getAdminToken = () => sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
    const setAdminToken = (t) => sessionStorage.setItem(ADMIN_TOKEN_KEY, t);
    const clearAdminToken = () => sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    const getAdminHeaders = () => ({
        'Content-Type': 'application/json',
        'x-admin-token': getAdminToken()
    });

    function stopAdminPolling() {
        if (adminChatsPollTimer) { clearInterval(adminChatsPollTimer); adminChatsPollTimer = null; }
        if (adminThreadPollTimer) { clearInterval(adminThreadPollTimer); adminThreadPollTimer = null; }
    }

    function openAdminLoginModal() {
        if (!adminLoginModal) return;
        adminLoginModal.classList.remove('hidden');
        adminLoginModal.setAttribute('aria-hidden', 'false');
        if (adminLoginError) adminLoginError.classList.add('hidden');
        if (adminPasswordInput) {
            adminPasswordInput.value = '';
            setTimeout(() => adminPasswordInput.focus(), 60);
        }
    }

    function closeAdminLoginModal() {
        if (!adminLoginModal) return;
        adminLoginModal.classList.add('hidden');
        adminLoginModal.setAttribute('aria-hidden', 'true');
    }

    function switchAdminTab(tab) {
        const isChat = tab === 'chat';
        if (tabBtnChats) tabBtnChats.classList.toggle('active', isChat);
        if (tabBtnLogs) tabBtnLogs.classList.toggle('active', !isChat);
        if (adminChatPanel) adminChatPanel.classList.toggle('hidden', !isChat);
        if (adminLogsPanel) adminLogsPanel.classList.toggle('hidden', isChat);
        if (isChat) loadAdminConversations();
        else loadAdminLogs();
    }

    function openAdminDashboard() {
        if (!adminDashboardOverlay) return;
        adminDashboardOverlay.classList.remove('hidden');
        adminDashboardOverlay.setAttribute('aria-hidden', 'false');
        switchAdminTab('chat');
        stopAdminPolling();
        adminChatsPollTimer = setInterval(() => {
            if (!adminDashboardOverlay.classList.contains('hidden') && !adminChatPanel.classList.contains('hidden')) {
                loadAdminConversations(true);
            }
        }, 4000);
    }

    function closeAdminDashboard() {
        if (!adminDashboardOverlay) return;
        adminDashboardOverlay.classList.add('hidden');
        adminDashboardOverlay.setAttribute('aria-hidden', 'true');
        stopAdminPolling();
    }

    function handleAdminExpired() {
        clearAdminToken();
        closeAdminDashboard();
        openAdminLoginModal();
        if (adminLoginError) {
            adminLoginError.textContent = 'Session expired. Please sign in again.';
            adminLoginError.classList.remove('hidden');
        }
    }

    if (footerAdminBtn) {
        footerAdminBtn.addEventListener('click', async () => {
            const token = getAdminToken();
            if (token) {
                try {
                    const res = await fetch(getBackendUrl('/api/admin/session'), {
                        headers: { 'x-admin-token': token }
                    });
                    if (res.ok) {
                        openAdminDashboard();
                        return;
                    }
                } catch (e) {}
            }
            openAdminLoginModal();
        });
    }

    if (adminLoginCloseBtn) adminLoginCloseBtn.addEventListener('click', closeAdminLoginModal);
    if (adminLoginModal) {
        adminLoginModal.addEventListener('click', (e) => {
            if (e.target === adminLoginModal) closeAdminLoginModal();
        });
    }

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = adminPasswordInput ? adminPasswordInput.value.trim() : '';
            if (!password) return;

            if (adminSubmitLoginBtn) {
                adminSubmitLoginBtn.disabled = true;
                adminSubmitLoginBtn.textContent = 'Authenticating...';
            }

            try {
                const res = await fetch(getBackendUrl('/api/admin/login'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password })
                });
                const data = await res.json();
                if (res.ok && data.status === 'success' && data.token) {
                    setAdminToken(data.token);
                    closeAdminLoginModal();
                    openAdminDashboard();
                } else if (adminLoginError) {
                    adminLoginError.textContent = data.detail || 'Invalid security key.';
                    adminLoginError.classList.remove('hidden');
                }
            } catch (err) {
                if (adminLoginError) {
                    adminLoginError.textContent = 'Unable to connect to backend server.';
                    adminLoginError.classList.remove('hidden');
                }
            } finally {
                if (adminSubmitLoginBtn) {
                    adminSubmitLoginBtn.disabled = false;
                    adminSubmitLoginBtn.textContent = 'Authenticate';
                }
            }
        });
    }

    if (adminPortalCloseBtn) adminPortalCloseBtn.addEventListener('click', closeAdminDashboard);
    if (adminLogoutTrigger) {
        adminLogoutTrigger.addEventListener('click', async () => {
            try {
                await fetch(getBackendUrl('/api/admin/logout'), {
                    method: 'POST',
                    headers: getAdminHeaders()
                });
            } catch (e) {}
            clearAdminToken();
            closeAdminDashboard();
        });
    }

    if (tabBtnChats) tabBtnChats.addEventListener('click', () => switchAdminTab('chat'));
    if (tabBtnLogs) tabBtnLogs.addEventListener('click', () => switchAdminTab('logs'));

    async function loadAdminConversations(silent = false) {
        if (!getAdminToken()) return;
        try {
            const res = await fetch(getBackendUrl('/api/admin/chats'), { headers: getAdminHeaders() });
            if (res.status === 401) return handleAdminExpired();
            if (res.ok) {
                const data = await res.json();
                cachedConvos = data.chats || [];
                renderAdminConversations(cachedConvos);
            }
        } catch (e) {
            if (!silent && adminConvosList) {
                adminConvosList.innerHTML = `<div class="admin-loading-indicator">Could not load threads.</div>`;
            }
        }
    }

    function renderAdminConversations(convos) {
        if (!adminConvosList) return;
        const q = (adminSearchVisitors ? adminSearchVisitors.value : '').toLowerCase().trim();
        const filtered = convos.filter(c => !q ||
            (c.name && c.name.toLowerCase().includes(q)) ||
            (c.email && c.email.toLowerCase().includes(q)) ||
            (c.location && c.location.toLowerCase().includes(q)) ||
            (c.last_message && c.last_message.toLowerCase().includes(q))
        );

        if (filtered.length === 0) {
            adminConvosList.innerHTML = `<div class="admin-loading-indicator">${q ? 'No matching threads.' : 'No visitor threads recorded.'}</div>`;
            return;
        }

        adminConvosList.innerHTML = '';
        filtered.forEach(c => {
            const item = document.createElement('div');
            item.className = `admin-convo-item ${currentAdminChatEmail === c.email ? 'active' : ''}`;
            const prefix = c.last_sender === 'Mithun' ? 'You: ' : '';
            item.innerHTML = `
                <div class="convo-top-row">
                    <div class="convo-user-info">
                        <span class="convo-status-dot ${c.online ? 'online' : ''}"></span>
                        <span>${escapeHtml(c.name || 'Visitor')}</span>
                    </div>
                    <span class="convo-time">${escapeHtml(c.last_time_str || '')}</span>
                </div>
                <div class="convo-email-row">${escapeHtml(c.email)}</div>
                <div class="convo-snippet-row">
                    <span class="convo-last-msg">${escapeHtml(prefix + (c.last_message || 'No messages'))}</span>
                </div>
            `;
            item.addEventListener('click', () => selectAdminChat(c.email));
            adminConvosList.appendChild(item);
        });
    }

    if (adminSearchVisitors) {
        adminSearchVisitors.addEventListener('input', () => renderAdminConversations(cachedConvos));
    }
    if (adminRefreshConvos) {
        adminRefreshConvos.addEventListener('click', () => loadAdminConversations());
    }

    function selectAdminChat(email) {
        currentAdminChatEmail = email;
        renderAdminConversations(cachedConvos);
        if (adminNoConvoPlaceholder) adminNoConvoPlaceholder.classList.add('hidden');
        if (adminActiveThreadView) adminActiveThreadView.classList.remove('hidden');
        if (adminChatWorkstation) adminChatWorkstation.classList.add('mobile-show-thread');

        loadAdminThread(email, false);
        if (adminThreadPollTimer) clearInterval(adminThreadPollTimer);
        adminThreadPollTimer = setInterval(() => {
            if (currentAdminChatEmail === email && !adminDashboardOverlay.classList.contains('hidden')) {
                loadAdminThread(email, true);
            }
        }, 2500);
    }

    async function loadAdminThread(email, silent = false) {
        if (!email || !getAdminToken()) return;
        try {
            const res = await fetch(getBackendUrl(`/api/admin/chat/${encodeURIComponent(email)}`), {
                headers: getAdminHeaders()
            });
            if (res.status === 401) return handleAdminExpired();
            if (res.ok) {
                const data = await res.json();
                const v = data.visitor || {};
                if (activeVisitorName) activeVisitorName.textContent = v.name || 'Visitor';
                if (activeVisitorEmail) activeVisitorEmail.textContent = v.email || email;
                if (activeVisitorLocation) activeVisitorLocation.textContent = v.location || 'Unknown Location';
                if (activeVisitorStatusBadge) {
                    activeVisitorStatusBadge.className = `visitor-status-badge ${v.online ? 'online' : ''}`;
                    activeVisitorStatusBadge.textContent = v.online ? 'ONLINE' : 'OFFLINE';
                }

                if (!adminMessagesTimeline) return;
                const nearBottom = adminMessagesTimeline.scrollHeight - adminMessagesTimeline.clientHeight <= adminMessagesTimeline.scrollTop + 40;
                const msgs = data.messages || [];
                adminMessagesTimeline.innerHTML = '';

                if (msgs.length === 0) {
                    adminMessagesTimeline.innerHTML = `<div class="admin-loading-indicator">No messages in thread.</div>`;
                    return;
                }

                msgs.forEach(m => {
                    const row = document.createElement('div');
                    row.className = `admin-bubble-row ${m.is_admin ? 'admin' : 'visitor'}`;
                    row.innerHTML = `
                        <div class="admin-bubble-sender">${m.is_admin ? 'Mithun' : escapeHtml(m.sender || 'Visitor')}</div>
                        <div class="admin-bubble"><p>${escapeHtml(m.message)}</p></div>
                        <div class="admin-bubble-time">${escapeHtml(m.timestamp || '')}</div>
                    `;
                    adminMessagesTimeline.appendChild(row);
                });

                if (!silent || nearBottom) {
                    adminMessagesTimeline.scrollTop = adminMessagesTimeline.scrollHeight;
                }
            }
        } catch (e) {}
    }

    if (adminBackToListBtn) {
        adminBackToListBtn.addEventListener('click', () => {
            if (adminChatWorkstation) adminChatWorkstation.classList.remove('mobile-show-thread');
        });
    }

    if (adminReplyForm) {
        adminReplyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = adminReplyText ? adminReplyText.value.trim() : '';
            if (!message || !currentAdminChatEmail) return;

            adminReplyText.value = '';
            if (adminReplySendBtn) adminReplySendBtn.disabled = true;

            try {
                const res = await fetch(getBackendUrl('/api/admin/chat/reply'), {
                    method: 'POST',
                    headers: getAdminHeaders(),
                    body: JSON.stringify({ email: currentAdminChatEmail, message })
                });
                if (res.status === 401) return handleAdminExpired();
                if (res.ok) {
                    loadAdminThread(currentAdminChatEmail, false);
                    loadAdminConversations(true);
                }
            } catch (e) {} finally {
                if (adminReplySendBtn) adminReplySendBtn.disabled = false;
                if (adminReplyText) adminReplyText.focus();
            }
        });
    }

    async function loadAdminLogs() {
        if (!adminLogsScrollArea || !getAdminToken()) return;
        const action = adminLogFilterSelect ? adminLogFilterSelect.value : 'ALL';
        const search = adminLogSearchInput ? adminLogSearchInput.value.trim() : '';
        adminLogsScrollArea.innerHTML = `<div class="admin-loading-indicator">Loading telemetry logs...</div>`;

        try {
            const params = new URLSearchParams({ action, search, limit: '80' });
            const res = await fetch(getBackendUrl(`/api/admin/logs?${params.toString()}`), {
                headers: getAdminHeaders()
            });
            if (res.status === 401) return handleAdminExpired();
            if (res.ok) {
                const data = await res.json();
                const logs = data.logs || [];
                if (logs.length === 0) {
                    adminLogsScrollArea.innerHTML = `<div class="admin-loading-indicator">No matching events found.</div>`;
                    return;
                }
                adminLogsScrollArea.innerHTML = '';
                logs.forEach(log => {
                    const card = document.createElement('div');
                    card.className = 'admin-log-card';
                    card.innerHTML = `
                        <div class="log-card-header">
                            <span class="log-action-badge">${escapeHtml(log.action)}</span>
                            <span class="log-timestamp">${escapeHtml(log.timestamp)}</span>
                        </div>
                        <div class="log-details-grid">
                            <div>
                                <span class="log-detail-label">IP ADDRESS</span>
                                <span class="log-detail-value">${escapeHtml(log.ip || 'Unknown')}</span>
                            </div>
                            <div>
                                <span class="log-detail-label">LOCATION</span>
                                <span class="log-detail-value">${escapeHtml(log.location || 'Unknown')}</span>
                            </div>
                            ${log.email ? `
                            <div>
                                <span class="log-detail-label">VISITOR</span>
                                <span class="log-detail-value">${escapeHtml(log.name ? `${log.name} <${log.email}>` : log.email)}</span>
                            </div>` : ''}
                            <div>
                                <span class="log-detail-label">PATH</span>
                                <span class="log-detail-value">${escapeHtml(log.page || '/')}</span>
                            </div>
                            ${log.isp ? `
                            <div>
                                <span class="log-detail-label">NETWORK / ISP</span>
                                <span class="log-detail-value">${escapeHtml(log.isp)}</span>
                            </div>` : ''}
                        </div>
                    `;
                    adminLogsScrollArea.appendChild(card);
                });
            }
        } catch (e) {
            adminLogsScrollArea.innerHTML = `<div class="admin-loading-indicator">Failed to load event logs.</div>`;
        }
    }

    if (adminLogFilterSelect) adminLogFilterSelect.addEventListener('change', loadAdminLogs);
    if (adminRefreshLogsBtn) adminRefreshLogsBtn.addEventListener('click', loadAdminLogs);
    if (adminLogSearchInput) {
        adminLogSearchInput.addEventListener('input', () => {
            if (logsDebounce) clearTimeout(logsDebounce);
            logsDebounce = setTimeout(loadAdminLogs, 300);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        closeProjectModal();
        closeChatModal();
        closeAdminLoginModal();
    });
});
