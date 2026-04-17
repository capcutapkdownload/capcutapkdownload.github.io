// ============================================================
// CAPCUT APK — script.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    // =================== HEADER SCROLL ===================
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 60);
        }
    }, { passive: true });

    // =================== NAV ACTIVE STATE ===================
    const navLinks  = document.querySelectorAll('nav .nav-link');
    const sections  = document.querySelectorAll('section[id]');

    function setActiveNav() {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 120) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.slice(1) === current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNav, { passive: true });
    setActiveNav();

    // =================== SMOOTH SCROLL ===================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerH = header ? header.offsetHeight : 76;
                const top = target.getBoundingClientRect().top + window.scrollY - headerH;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =================== THEME TOGGLE ===================
    const themeToggle = document.getElementById('themeToggle');
    const body        = document.body;

    function applyTheme(dark) {
        body.classList.toggle('dark-theme', dark);
        const icon = themeToggle ? themeToggle.querySelector('i') : null;
        if (icon) {
            icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
        }
        localStorage.setItem('capcut-theme', dark ? 'dark' : 'light');
    }

    applyTheme(localStorage.getItem('capcut-theme') === 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            applyTheme(!body.classList.contains('dark-theme'));
        });
    }

    // =================== MOBILE MENU ===================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav          = document.getElementById('mainNav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const open = mainNav.classList.toggle('mobile-open');
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                icon.className = open ? 'fas fa-times' : 'fas fa-bars';
            }
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('mobile-open');
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // =================== VIDEO EDITOR MOCKUP ===================
    let isPlaying = false;
    let playInterval = null;

    window.triggerPlayAnimation = function(btn) {
        isPlaying = !isPlaying;
        const icon = document.getElementById('playIcon');
        const timeEl = document.getElementById('videoTime');
        const playhead = document.getElementById('tlPlayhead');

        if (isPlaying) {
            if (icon) icon.className = 'fas fa-pause';
            btn.classList.add('playing');
            let sec = 3;
            const total = 15;
            playInterval = setInterval(() => {
                sec = Math.min(sec + 1, total);
                if (timeEl) timeEl.textContent = '0:' + String(sec).padStart(2, '0') + ' / 0:' + total;
                const pct = 5 + ((sec / total) * 70);
                if (playhead) playhead.style.left = pct + '%';
                if (sec >= total) {
                    clearInterval(playInterval);
                    isPlaying = false;
                    if (icon) icon.className = 'fas fa-play';
                    btn.classList.remove('playing');
                    if (timeEl) timeEl.textContent = '0:03 / 0:15';
                    if (playhead) playhead.style.left = '28%';
                }
            }, 400);
        } else {
            clearInterval(playInterval);
            if (icon) icon.className = 'fas fa-play';
            btn.classList.remove('playing');
        }
    };

    window.triggerExportAnimation = function(btn) {
        btn.classList.add('exporting');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> EXPORTING...';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> EXPORTED 4K!';
            setTimeout(() => {
                btn.classList.remove('exporting');
                btn.innerHTML = '<i class="fas fa-share-alt"></i> EXPORT 4K';
            }, 2000);
        }, 1800);
    };

    // =================== PLATFORMS CAROUSEL ===================
    const platformsData = [
        { name: 'TikTok',           type: 'Vertical 9:16',  icon: 'fab fa-tiktok',     color: '#010101' },
        { name: 'Instagram Reels',  type: 'Vertical 9:16',  icon: 'fab fa-instagram',   color: '#C13584' },
        { name: 'YouTube Shorts',   type: 'Vertical 9:16',  icon: 'fab fa-youtube',     color: '#FF0000' },
        { name: 'YouTube',          type: 'Landscape 16:9', icon: 'fab fa-youtube',     color: '#FF0000' },
        { name: 'Facebook',         type: 'Square 1:1',     icon: 'fab fa-facebook',    color: '#1877F2' },
        { name: 'Snapchat',         type: 'Vertical 9:16',  icon: 'fab fa-snapchat',    color: '#FFFC00' },
        { name: 'Pinterest',        type: 'Portrait 2:3',   icon: 'fab fa-pinterest',   color: '#E60023' },
        { name: 'Twitter / X',      type: 'Landscape 16:9', icon: 'fab fa-twitter',     color: '#1DA1F2' },
        { name: 'WhatsApp Status',  type: 'Vertical 9:16',  icon: 'fab fa-whatsapp',    color: '#25D366' },
    ];

    const carouselContainer = document.getElementById('gamesCarousel');
    if (carouselContainer) {
        platformsData.forEach(platform => {
            const card = document.createElement('article');
            card.classList.add('game-card');
            card.innerHTML = `
                <div style="height:130px;background:linear-gradient(135deg,${platform.color}22,${platform.color}55);display:flex;align-items:center;justify-content:center;">
                    <i class="${platform.icon}" style="font-size:3rem;color:${platform.color === '#010101' ? '#ffffff' : platform.color};"></i>
                </div>
                <div class="game-card-body">
                    <h4>${platform.name}</h4>
                    <div class="platform-badge"><i class="fas fa-check-circle"></i> ${platform.type}</div>
                </div>`;
            carouselContainer.appendChild(card);
        });
    }

    const prevBtn      = document.querySelector('.carousel-prev');
    const nextBtn      = document.querySelector('.carousel-next');

    const getScrollAmt = () => {
        if (window.innerWidth <= 576) return 175;
        if (window.innerWidth <= 768) return 215;
        return 230;
    };

    if (nextBtn && carouselContainer) {
        nextBtn.addEventListener('click', () => {
            carouselContainer.scrollBy({ left: getScrollAmt(), behavior: 'smooth' });
        });
    }
    if (prevBtn && carouselContainer) {
        prevBtn.addEventListener('click', () => {
            carouselContainer.scrollBy({ left: -getScrollAmt(), behavior: 'smooth' });
        });
    }

    if (carouselContainer) {
        let touchStartX = 0;
        carouselContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        carouselContainer.addEventListener('touchend', e => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 40) {
                carouselContainer.scrollBy({ left: diff > 0 ? -getScrollAmt() : getScrollAmt(), behavior: 'smooth' });
            }
        }, { passive: true });
    }

    // =================== FAQ ACCORDION ===================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(i => {
                i.classList.remove('active');
                const q = i.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // =================== DOWNLOAD MODAL ===================
    const downloadModal  = document.getElementById('download-modal');
    const closeModalBtn  = document.getElementById('closeModal');
    const progressBar    = document.getElementById('downloadProgress');
    const statusText     = document.getElementById('downloadStatus');
    const downloadBtns   = document.querySelectorAll('.download-btn');

    const DOWNLOAD_URL = 'https://dm.terabox.com/sharing/link?surl=Ig1k2J0a8n63FNTaYPybtA&clearCache=1';

    function openModal() {
        if (downloadModal) {
            downloadModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (downloadModal) {
            downloadModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function resetModal() {
        if (progressBar) progressBar.style.width = '0%';
        if (statusText)  statusText.textContent = 'Preparing download...';
    }

    const modalStartBtn = document.getElementById('modalStartBtn');
    if (modalStartBtn) {
        modalStartBtn.addEventListener('click', () => {
            if (statusText) statusText.textContent = 'Starting download...';
            if (progressBar) {
                let pct = 0;
                const iv = setInterval(() => {
                    pct += Math.random() * 18;
                    if (pct >= 100) {
                        pct = 100;
                        clearInterval(iv);
                        if (statusText) statusText.textContent = 'Download complete!';
                        setTimeout(() => { window.location.href = DOWNLOAD_URL; }, 500);
                    }
                    progressBar.style.width = pct + '%';
                }, 300);
            }
        });
    }

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            openModal();
        });
    });

    if (closeModalBtn) { closeModalBtn.addEventListener('click', closeModal); }

    if (downloadModal) {
        downloadModal.addEventListener('click', e => {
            if (e.target === downloadModal) closeModal();
        });
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && downloadModal && downloadModal.classList.contains('active')) {
            closeModal();
        }
    });

    // =================== SCROLL REVEAL ===================
    if ('IntersectionObserver' in window) {
        const revealTargets = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealTargets.forEach(el => observer.observe(el));
    }

});
