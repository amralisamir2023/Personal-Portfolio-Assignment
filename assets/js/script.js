
document.addEventListener('DOMContentLoaded', () => {

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // lw el user scroll aktar mn 50px
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255,255,255,0.85)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
            navbar.style.paddingTop = '0.5rem';
            navbar.style.paddingBottom = '0.5rem';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = 'none';
            navbar.style.paddingTop = '1rem';
            navbar.style.paddingBottom = '1rem';
        }

        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    themeToggle.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark')) {
            htmlElement.classList.remove('dark');
            htmlElement.classList.add('light');
            localStorage.setItem('theme', 'light');
        } else {
            htmlElement.classList.remove('light');
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.className = savedTheme;
    }

    const portfolioTabs = document.querySelectorAll('.portfolio-tab');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioTabs.length > 0) {
        portfolioTabs[0].classList.add('bg-primary', 'text-white', 'border-primary');
        portfolioTabs[0].classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-200', 'dark:border-slate-700');
    }

    portfolioTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            portfolioTabs.forEach(t => {
                t.classList.remove('bg-primary', 'text-white', 'border-primary');
                t.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-200', 'dark:border-slate-700');
            });

            tab.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-200', 'dark:border-slate-700');
            tab.classList.add('bg-primary', 'text-white', 'border-primary');

            const filterValue = tab.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'flex';
                    item.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    const track = document.getElementById('testimonial-track');
    const slides = track ? Array.from(track.children) : [];
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    let currentIndex = 0;

    const updateCarousel = () => {
        if (slides.length === 0) return;
        const slideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(${currentIndex * slideWidth}px)`;
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });
    }

    // da el auto scroll bta3 el carousel
    let autoSlide = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 5000);

    if (track) {
        track.addEventListener('mouseenter', () => clearInterval(autoSlide));
        track.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateCarousel();
            }, 5000);
        });
    }

    window.addEventListener('resize', updateCarousel);

    const settingsSidebar = document.getElementById('settings-sidebar');
    const openSettingsBtn = document.getElementById('open-settings');
    const closeSettingsBtn = document.getElementById('close-settings');
    const resetSettingsBtn = document.getElementById('reset-settings');

    openSettingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsSidebar.classList.add('open');
    });

    closeSettingsBtn.addEventListener('click', () => {
        settingsSidebar.classList.remove('open');
    });

    document.addEventListener('click', (e) => {
        if (!settingsSidebar.contains(e.target) && !openSettingsBtn.contains(e.target)) {
            settingsSidebar.classList.remove('open');
        }
    });

    const colorCircles = document.querySelectorAll('.color-circle');
    colorCircles.forEach(circle => {
        circle.addEventListener('click', () => {
            const color = circle.getAttribute('data-color');
            document.documentElement.style.setProperty('--primary-color', color);
            colorCircles.forEach(c => c.classList.remove('active'));
            circle.classList.add('active');
            localStorage.setItem('primaryColor', color);
        });
    });

    const fontOptions = document.querySelectorAll('input[name="font"]');
    fontOptions.forEach(option => {
        option.addEventListener('change', () => {
            const font = option.value;
            document.documentElement.style.setProperty('--font-main', `'${font}', sans-serif`);
            document.body.style.fontFamily = `'${font}', sans-serif`;
            localStorage.setItem('fontMain', font);
        });
    });

    resetSettingsBtn.addEventListener('click', () => {
        document.documentElement.style.setProperty('--primary-color', '#f59e0b');
        document.documentElement.style.setProperty('--font-main', "'Cairo', sans-serif");
        document.body.style.fontFamily = "'Cairo', sans-serif";
        colorCircles.forEach(c => c.classList.remove('active'));
        if (colorCircles[4]) colorCircles[4].classList.add('active');
        const defaultFont = document.querySelector('input[value="Cairo"]');
        if (defaultFont) defaultFont.checked = true;
        localStorage.removeItem('primaryColor');
        localStorage.removeItem('fontMain');
    });

    const savedColor = localStorage.getItem('primaryColor');
    if (savedColor) {
        document.documentElement.style.setProperty('--primary-color', savedColor);
        colorCircles.forEach(c => {
            if (c.getAttribute('data-color') === savedColor) {
                colorCircles.forEach(circle => circle.classList.remove('active'));
                c.classList.add('active');
            }
        });
    }

    const savedFont = localStorage.getItem('fontMain');
    if (savedFont) {
        document.documentElement.style.setProperty('--font-main', `'${savedFont}', sans-serif`);
        document.body.style.fontFamily = `'${savedFont}', sans-serif`;
        const fontInput = document.querySelector(`input[value="${savedFont}"]`);
        if (fontInput) fontInput.checked = true;
    }

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const desktopNav = document.querySelector('nav .hidden.md\\:flex');

    mobileMenuBtn.addEventListener('click', () => {
        if (desktopNav) {
            desktopNav.classList.toggle('hidden');
            desktopNav.classList.toggle('flex');
            desktopNav.classList.toggle('flex-col');
            desktopNav.classList.toggle('absolute');
            desktopNav.classList.toggle('top-20');
            desktopNav.classList.toggle('right-0');
            desktopNav.classList.toggle('w-full');
            desktopNav.classList.toggle('bg-white');
            desktopNav.classList.toggle('dark:bg-slate-900');
            desktopNav.classList.toggle('p-6');
            desktopNav.classList.toggle('shadow-xl');
        }
    });

    // da hy3ml animation 3la el elements lma tet3'har fel screen
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealElements.forEach(el => revealObserver.observe(el));

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.textContent = '✓ تم الإرسال بنجاح!';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.textContent = 'إرسال الرسالة';
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

});
