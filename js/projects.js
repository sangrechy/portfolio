/**
 * ============================================================================
 * ENGINEERING VAULT CONTROLLER — js/projects.js (2027 EDITION)
 * Theme Sync · Dual System + Artifact Kind Filtering · Deep Hash Scroll
 * Keyboard-Accessible Image & Video Lightbox
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const htmlEl = document.documentElement;
    const THEME_STORAGE_KEY = 'portfolio_theme_2027';

    // 1. Theme Synchronization
    const themeBtn = document.getElementById('vault-theme-toggle');
    const themeJane = document.getElementById('vault-theme-jane');
    const themeLabel = document.getElementById('vault-theme-label');

    function applyTheme(theme) {
        const valid = theme === 'dark' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', valid);
        try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (e) {}

        if (themeJane) {
            themeJane.src = valid === 'dark' ? 'res/chibi_jane/night.png' : 'res/chibi_jane/day.png';
        }
        if (themeLabel) {
            themeLabel.textContent = valid === 'dark' ? 'Carbon' : 'Paper';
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
            const cur = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            applyTheme(cur === 'dark' ? 'light' : 'dark');
        });
    }

    // 2. Dual Filtering (System + Artifact Kind)
    const systemPills = document.querySelectorAll('.filter-pill[data-system]');
    const kindBtns = document.querySelectorAll('.type-btn[data-kind]');
    const projectBlocks = document.querySelectorAll('.vault-project-block');
    const allPlates = Array.from(document.querySelectorAll('.media-plate'));

    let activeSystem = 'all';
    let activeKind = 'all';

    function applyVaultFilters() {
        projectBlocks.forEach(block => {
            const sysId = block.getAttribute('data-system-id');
            const matchesSystem = activeSystem === 'all' || sysId === activeSystem;

            const platesInBlock = block.querySelectorAll('.media-plate');
            let visibleCount = 0;

            platesInBlock.forEach(plate => {
                const kind = plate.getAttribute('data-kind') || 'all';
                const matchesKind = activeKind === 'all' || kind === activeKind;
                const show = matchesSystem && matchesKind;
                plate.classList.toggle('hidden', !show);
                if (show) visibleCount++;
            });

            block.classList.toggle('hidden', !matchesSystem || visibleCount === 0);
        });
    }

    systemPills.forEach(pill => {
        pill.addEventListener('click', () => {
            systemPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeSystem = pill.getAttribute('data-system') || 'all';
            applyVaultFilters();
        });
    });

    kindBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            kindBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeKind = btn.getAttribute('data-kind') || 'all';
            applyVaultFilters();
        });
    });

    // 3. Initial Hash Deep Link Handling
    if (window.location.hash) {
        const targetId = window.location.hash.replace('#', '');
        const targetBlock = document.getElementById(targetId);
        if (targetBlock) {
            setTimeout(() => {
                targetBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
                targetBlock.classList.add('pulse-target');
                setTimeout(() => targetBlock.classList.remove('pulse-target'), 1800);
            }, 100);
        }
    }

    // 4. Precision Lightbox Modal (Images, GIFs & MP4 Videos)
    const lightbox = document.getElementById('vault-lightbox');
    const lbHolder = document.getElementById('lightbox-holder');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbTitle = document.getElementById('lightbox-title');
    const lbDesc = document.getElementById('lightbox-desc');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    let visibleList = [];
    let currentIndex = 0;

    function getVisiblePlates() {
        return allPlates.filter(p => !p.classList.contains('hidden') && !p.closest('.vault-project-block.hidden'));
    }

    function renderLightboxSlide(idx) {
        if (!visibleList.length) return;
        currentIndex = (idx + visibleList.length) % visibleList.length;
        const plate = visibleList[currentIndex];

        const mediaType = plate.getAttribute('data-media-type') || 'image';
        const src = plate.getAttribute('data-src') || '';
        const title = plate.getAttribute('data-title') || '';
        const desc = plate.getAttribute('data-desc') || '';

        if (lbCounter) {
            lbCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(visibleList.length).padStart(2, '0')}`;
        }
        if (lbTitle) lbTitle.textContent = title;
        if (lbDesc) lbDesc.textContent = desc;

        if (lbHolder) {
            lbHolder.innerHTML = '';
            if (mediaType === 'video') {
                const video = document.createElement('video');
                video.src = src;
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                lbHolder.appendChild(video);
            } else {
                const img = document.createElement('img');
                img.src = src;
                img.alt = title;
                lbHolder.appendChild(img);
            }
        }
    }

    function openLightbox(plate) {
        visibleList = getVisiblePlates();
        const idx = visibleList.indexOf(plate);
        if (idx === -1) return;
        renderLightboxSlide(idx);
        if (lightbox) {
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLightbox() {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        if (lbHolder) lbHolder.innerHTML = '';
        document.body.style.overflow = '';
    }

    allPlates.forEach(plate => {
        plate.addEventListener('click', () => openLightbox(plate));
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => renderLightboxSlide(currentIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => renderLightboxSlide(currentIndex + 1));

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lbHolder) closeLightbox();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') renderLightboxSlide(currentIndex - 1);
        if (e.key === 'ArrowRight') renderLightboxSlide(currentIndex + 1);
    });

    // 5. Vault Visit Telemetry
    try {
        const origin = window.location.origin || '';
        const base = (origin.startsWith('http') && (origin.includes(':8000') || (!origin.includes(':5500') && !origin.includes(':3000'))))
            ? ''
            : 'http://127.0.0.1:8000';
        fetch(`${base}/api/telemetry/visit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ page: '/projects.html' })
        }).catch(() => {});
    } catch (e) {}
});
