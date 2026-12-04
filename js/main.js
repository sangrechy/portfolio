/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER — MITHUN PORTFOLIO (2027 EDITION)
 * Theme Sync · Snappy Session Preloader · Scroll Companions · Case Study Tabs
 * Live IST Clock · Email OTP Telegram Relay · Admin Telemetry Workstation
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    if (typeof window.initPortfolioSprites === 'function') {
        window.initPortfolioSprites();
    }

    const htmlEl = document.documentElement;
    const THEME_STORAGE_KEY = 'portfolio_theme_2027';

    // ========================================================================
    // 1. THEME ENGINE (Warm Archival Paper <-> Matte Anodized Carbon)
    // ========================================================================
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeJane = document.getElementById('theme-jane');
    const themeModeLabel = document.getElementById('theme-mode-label');

    function applyTheme(theme) {
        const valid = theme === 'dark' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', valid);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, valid);
        } catch (e) {}

        if (themeJane) {
            themeJane.src = valid === 'dark' ? 'res/chibi_jane/night.png' : 'res/chibi_jane/day.png';
        }
        if (themeModeLabel) {
            themeModeLabel.textContent = valid === 'dark' ? 'Carbon' : 'Paper';
        }
    }

    let initialTheme = 'light';
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'dark' || stored === 'light') initialTheme = stored;
    } catch (e) {}
    applyTheme(initialTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // ========================================================================
    // 2. ONCE-PER-SESSION ARCHITECTURAL PRELOADER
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

        try {
            sessionStorage.setItem('mithun_preloader_2027', '1');
        } catch (e) {}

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

    const alreadySeenSession = (() => {
        try {
            return sessionStorage.getItem('mithun_preloader_2027') === '1';
        } catch (e) {
            return false;
        }
    })();

    if (alreadySeenSession || window.location.hash) {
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
                if (preloaderLabel) preloaderLabel.textContent = 'Welcome';
                if (preloaderPicture) {
                    preloaderPicture.innerHTML = `
                        <source srcset="res/chibi_jane/welcome.webp" type="image/webp">
                        <img src="res/chibi_jane/welcome.gif" alt="Welcome illustration">
                    `;
                }
                setTimeout(() => finishPreloader(false), 380);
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
                second: '2-digit',
                hour12: false
            }).format(new Date());
            istClockEl.textContent = `${formatted} IST`;
        } catch (e) {
            istClockEl.textContent = 'IST';
        }
    }
    updateIstClock();
    setInterval(updateIstClock, 1000);

    // ========================================================================
    // 4. SCROLL COMPANIONS (BIKE SURVEY TRACK, PLUMB SCROLLBAR & NAV SPY)
    // ========================================================================
    const bikeLane = document.getElementById('bike-lane');
    const bikeRunner = document.getElementById('bike-runner');
    const bikeDepth = document.getElementById('bike-depth');
    const hangingTrack = document.getElementById('hanging-track');
    const clingingCarriage = document.getElementById('clinging-carriage');
    const navItems = document.querySelectorAll('.primary-nav .nav-item[data-section]');
    const sections = ['overview', 'work', 'capabilities', 'academics', 'credentials']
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

        // Left Bike Survey Track
        if (bikeLane && bikeRunner) {
            const laneH = bikeLane.clientHeight || 400;
            const unitH = bikeRunner.offsetHeight || 68;
            const yPos = ratio * Math.max(0, laneH - unitH);
            bikeRunner.style.top = `${yPos}px`;

            if (bikeDepth) {
                bikeDepth.textContent = `${String(Math.round(ratio * 100)).padStart(2, '0')}%`;
            }

            if (Math.abs(delta) > 1 && window.portfolioSprites.bike) {
                if (delta > 0) {
                    window.portfolioSprites.bike.setSequence('res/chibi_jane/bike_front/');
                } else {
                    window.portfolioSprites.bike.setSequence('res/chibi_jane/bike_back/');
                }
                window.portfolioSprites.bike.start();
                if (bikeStopTimer) clearTimeout(bikeStopTimer);
                bikeStopTimer = setTimeout(() => {
                    if (window.portfolioSprites.bike) window.portfolioSprites.bike.stop();
                }, 160);
            }
        }

        // Right Plumb-Line Scrollbar
        if (!isDraggingScrollbar && hangingTrack && clingingCarriage) {
            const trackH = hangingTrack.clientHeight || 400;
            const carriageH = clingingCarriage.offsetHeight || 76;
            clingingCarriage.style.top = `${ratio * Math.max(0, trackH - carriageH)}px`;
        }

        // Footer Bye Animation
        if (window.portfolioSprites && window.portfolioSprites.bye) {
            if (ratio > 0.86) {
                window.portfolioSprites.bye.start();
            } else {
                window.portfolioSprites.bye.stop();
            }
        }

        // Active Section Nav Highlight
        let currentSectionId = 'overview';
        const triggerOffset = scrollTop + 180;
        sections.forEach(sec => {
            if (sec.offsetTop <= triggerOffset) {
                currentSectionId = sec.id;
            }
        });
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === currentSectionId);
        });

        lastScrollY = scrollTop;
    }

    window.addEventListener('scroll', syncScrollCompanions, { passive: true });
    window.addEventListener('resize', syncScrollCompanions);

    // Interactive Drag & Click on Right Plumb-Line Scrollbar
    if (hangingTrack && clingingCarriage) {
        let grabOffsetY = 0;

        function metrics() {
            const rect = hangingTrack.getBoundingClientRect();
            const ch = clingingCarriage.offsetHeight || 76;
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
    // 5. CASE STUDY MULTI-VIEW TABS & QUICK PLATE LIGHTBOX
    // ========================================================================
    document.querySelectorAll('.stage-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const group = tab.closest('.stage-view-tabs');
            if (group) {
                group.querySelectorAll('.stage-tab').forEach(t => t.classList.remove('active'));
            }
            tab.classList.add('active');

            const imgId = tab.getAttribute('data-target');
            const capId = tab.getAttribute('data-caption');
            const src = tab.getAttribute('data-src');
            const fit = tab.getAttribute('data-fit');
            const label = tab.getAttribute('data-label');

            const imgEl = document.getElementById(imgId);
            if (imgEl && src) {
                imgEl.src = src;
                imgEl.classList.toggle('fit-contain', fit === 'contain');
            }
            const capEl = document.getElementById(capId);
            if (capEl && label) {
                capEl.textContent = label;
            }
        });
    });

    const homeLightbox = document.getElementById('home-lightbox');
    const homeLightboxImg = document.getElementById('home-lightbox-img');
    const homeLightboxTitle = document.getElementById('home-lightbox-title');
    const homeLightboxClose = document.getElementById('home-lightbox-close');

    function closeHomeLightbox() {
        if (!homeLightbox) return;
        homeLightbox.classList.add('hidden');
        homeLightbox.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.quick-zoom-trigger').forEach(viewport => {
        viewport.addEventListener('click', () => {
            const img = viewport.querySelector('img');
            if (!img || !homeLightbox || !homeLightboxImg) return;
            homeLightboxImg.src = img.src;
            if (homeLightboxTitle) {
                homeLightboxTitle.textContent = viewport.getAttribute('data-title') || 'System Plate';
            }
            homeLightbox.classList.remove('hidden');
            homeLightbox.setAttribute('aria-hidden', 'false');
        });
    });

    if (homeLightboxClose) homeLightboxClose.addEventListener('click', closeHomeLightbox);
    if (homeLightbox) {
        homeLightbox.addEventListener('click', (e) => {
            if (e.target === homeLightbox) closeHomeLightbox();
        });
    }

    // ========================================================================
    // 6. BACKEND API HELPERS, TELEMETRY & DIRECT TELEGRAM CHAT RELAY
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

    // Visitor Telemetry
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

    // Chat Session Persistence (10-Day Cookie + LocalStorage)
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

    // Chat Modal Elements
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
                        appendMessage('received', `Welcome back, ${chatUser.name}. Direct relay is connected — feel free to leave a message.`);
                    }
                }
            } catch (e) {
                chatStream.innerHTML = '';
                appendMessage('received', `Welcome back, ${chatUser.name}. Reconnected to direct relay.`);
            }
        } else {
            chatStream.innerHTML = '';
            appendMessage('received', `Hi ${chatUser.name} — your email is verified and connected directly to my Telegram. How can I help?`);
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

    if (chatOnboardingForm) {
        chatOnboardingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = chatInputName.value.trim();
            const email = chatInputEmail.value.trim();
            if (!name || !email) return;

            pendingOtpUser = { name, email };
            if (startChatBtn) {
                startChatBtn.disabled = true;
                startChatBtn.textContent = 'Dispatching code...';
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
                    alert(data.detail || 'Could not dispatch verification code. Please try again.');
                }
            } catch (err) {
                alert('Unable to reach the verification service. Ensure the FastAPI backend is running.');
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
                    otpErrorMsg.textContent = 'Enter the 6-digit verification code.';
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
                    enterConversationView(false);
                } else {
                    if (otpErrorMsg) {
                        otpErrorMsg.textContent = data.detail || 'Invalid code. Please try again.';
                        otpErrorMsg.classList.remove('hidden');
                    }
                }
            } catch (err) {
                if (otpErrorMsg) {
                    otpErrorMsg.textContent = 'Network error verifying code.';
                    otpErrorMsg.classList.remove('hidden');
                }
            } finally {
                if (verifyOtpBtn) {
                    verifyOtpBtn.disabled = false;
                    verifyOtpBtn.textContent = 'Verify & Connect';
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
                resendOtpBtn.textContent = 'Code sent';
            } catch (e) {
                resendOtpBtn.textContent = 'Retry failed';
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

            appendMessage('sent', message);
            chatComposerInput.value = '';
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
        if (isChat) {
            loadAdminConversations();
        } else {
            loadAdminLogs();
        }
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
        adminLogsScrollArea.innerHTML = `<div class="admin-loading-indicator">Querying Firestore logs...</div>`;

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

    // Global Escape Key Handler for Modals
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        closeHomeLightbox();
        closeChatModal();
        closeAdminLoginModal();
    });
});
