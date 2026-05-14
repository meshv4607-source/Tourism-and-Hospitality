// Mobile Menu Toggle
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        });

        // Particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            for (let i = 0; i < 60; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 8 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
                particle.style.width = particle.style.height = (Math.random() * 6 + 2) + 'px';
                particlesContainer.appendChild(particle);
            }
        }

        // Animate Stats
        function animateStats() {
            const stats = document.querySelectorAll('.stat-number');
            const observerOptions = {
                threshold: 0.5,
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const stat = entry.target;
                        const target = parseInt(stat.getAttribute('data-target'));
                        const increment = target / 120;
                        let current = 0;
                        
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                stat.textContent = target + (stat.parentElement.querySelector('p').textContent.includes('%') ? '%' : '');
                                clearInterval(timer);
                            } else {
                                stat.textContent = Math.floor(current) + (stat.parentElement.querySelector('p').textContent.includes('%') ? '%' : '');
                            }
                        }, 18);
                        observer.unobserve(stat);
                    }
                });
            }, observerOptions);

            stats.forEach(stat => observer.observe(stat));
        }

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                navLinks.classList.remove('active');
            });
        });

        // Form Submission
        function submitForm(e) {
            e.preventDefault();
            alert('🎉 Thank you! Your message has been sent. We\'ll respond within 24 hours.');
            e.target.reset();
        }

        // AI Chat
        function openAIChat() {
            const message = prompt('🤖 AI Travel Assistant\n\nHow can I help you today?\n1. Hotel recommendations\n2. VR tour booking\n3. Pricing demo\n4. Partnership info\n\nType your query:');
            if (message) {
                setTimeout(() => {
                    alert(`✅ Thanks ${message.includes('hotel') ? 'for your hotel interest!' : message.includes('VR') ? 'for VR tour interest!' : message.includes('price') ? 'for pricing inquiry!' : 'for contacting us!'} \n\nOur team will reach you soon at hello@nextgentravel.com`);
                }, 500);
            }
        }

        // Intersection Observer for Animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }
            });
        });

        document.querySelectorAll('.feature-card, .location-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(60px) scale(0.95)';
            el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            observer.observe(el);
        });

        // Parallax Hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });

        // Initialize
        window.addEventListener('load', () => {
            createParticles();
            animateStats();
        });