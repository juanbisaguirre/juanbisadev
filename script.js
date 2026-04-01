// Navbar scroll effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Intersection Observer para animaciones Reveal
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach((el) => {
            revealObserver.observe(el);
        });

        // Efectos Interactivos Avanzados: Tilt 3D y Linterna (Spotlight)
        document.querySelectorAll('.glass-card, .project-card, .testimonial-card').forEach(card => {
            // Añadir el div que actúa de linterna detrás del contenido
            const spotlight = document.createElement('div');
            spotlight.classList.add('spotlight');
            card.appendChild(spotlight);

            card.addEventListener('mouseenter', () => {
                // Al entrar con el mouse, quitamos las transiciones largas de CSS para que el tilt sea fluido con el puntero
                card.style.transition = 'none'; 
            });

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Trackear la posición del mouse para mover la luz (spotlight)
                card.style.setProperty('--x', `${x}px`);
                card.style.setProperty('--y', `${y}px`);

                // Calcular el ángulo de inclinación 3D
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6; // 6 grados Max
                const rotateY = ((x - centerX) / centerX) * 6;
                
                // Aplicar el efecto Parallax
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                // Restaurar la transición CSS normal para volver al estado suavemente
                card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; 
                card.style.transform = ``; // Eliminar el transform en línea
            });
        });

        // Toggle Modo Claro/Oscuro
        const themeBtn = document.getElementById('theme-btn');
        const themeIcon = document.getElementById('theme-icon');
        const currentTheme = localStorage.getItem('theme') || 'dark';
        
        if (currentTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.textContent = '🌙'; // Icono opuesto para hacer switch
        }

        themeBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeIcon.textContent = '☀️';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeIcon.textContent = '🌙';
            }
        });

        // Mobile Menu Toggle
        const mobileToggle = document.getElementById('mobile-toggle');
        const navLinksContainer = document.getElementById('nav-links');
        
        mobileToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            mobileToggle.textContent = navLinksContainer.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu on link click
        navLinksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
                mobileToggle.textContent = '☰';
            });
        });

        // FAQ Smooth Accordion
        document.querySelectorAll('.faq-header').forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                const content = item.querySelector('.faq-content');
                const isOpen = item.classList.contains('open');
                
                // Close all other FAQs
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    otherItem.classList.remove('open');
                    if (otherItem.querySelector('.faq-content')) {
                        otherItem.querySelector('.faq-content').style.maxHeight = null;
                    }
                });

                if (!isOpen) {
                    item.classList.add('open');
                    content.style.maxHeight = content.scrollHeight + 24 + "px"; // +24px for bottom padding
                }
            });
        });
