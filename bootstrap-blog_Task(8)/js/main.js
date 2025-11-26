/* ==========================================
   Enhanced Custom JavaScript for TechBlog
   ========================================== */

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        
        // ==========================================
        // Smooth Scrolling for Navigation Links
        // ==========================================
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href.startsWith('#') && href.length > 1) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetSection = document.getElementById(targetId);
                    
                    if (targetSection) {
                        // Close mobile menu if open
                        const navbarCollapse = document.querySelector('.navbar-collapse');
                        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                                toggle: true
                            });
                        }
                        
                        // Smooth scroll to section
                        const offsetTop = targetSection.offsetTop - 70;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
        
        
        // ==========================================
        // Active Navigation Link on Scroll
        // ==========================================
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            
            scrollTimeout = window.requestAnimationFrame(function() {
                updateActiveNavLink();
                handleNavbarBackground();
                handleBackToTopButton();
            });
        });
        
        function updateActiveNavLink() {
            const scrollPosition = window.scrollY + 100;
            const sections = document.querySelectorAll('section[id]');
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    
                    const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }
        
        
        // ==========================================
        // Navbar Background Change on Scroll
        // ==========================================
        const navbar = document.querySelector('.navbar');
        
        function handleNavbarBackground() {
            if (window.scrollY > 50) {
                navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.98)';
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                navbar.style.backgroundColor = '';
                navbar.style.boxShadow = '';
            }
        }
        
        
        // ==========================================
        // Back to Top Button
        // ==========================================
        const backToTopBtn = document.getElementById('backToTop');
        
        if (backToTopBtn) {
            function handleBackToTopButton() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
            }
            
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
        
        
        // ==========================================
        // Category Filter Functionality
        // ==========================================
        const categoryButtons = document.querySelectorAll('.category-filter');
        const blogCards = document.querySelectorAll('.blog-card');
        
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Update active button
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter cards
                blogCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
        
        
        // ==========================================
        // Load More Button Functionality
        // ==========================================
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                const originalText = this.innerHTML;
                
                // Show loading state
                this.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading more posts...';
                this.disabled = true;
                
                // Simulate loading more posts
                setTimeout(() => {
                    // Reset button
                    this.innerHTML = originalText;
                    this.disabled = false;
                    
                    // Show success message
                    showToast('Success', 'More posts loaded successfully!', 'success');
                }, 1500);
            });
        }
        
        
        // ==========================================
        // Card Animation on Scroll
        // ==========================================
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const cardObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                    
                    cardObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        blogCards.forEach(card => {
            cardObserver.observe(card);
        });
        
        
        // ==========================================
        // Read More Button Click Handler
        // ==========================================
        const readMoreBtns = document.querySelectorAll('.btn-outline-primary');
        
        readMoreBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const card = this.closest('.card');
                const title = card.querySelector('.card-title').textContent;
                const category = card.querySelector('.badge').textContent;
                
                showToast(
                    'Opening Article', 
                    `"${title}" in ${category}`, 
                    'info'
                );
            });
        });
        
        
        // ==========================================
        // Newsletter Form Handlers (All Subscribe Buttons)
        // ==========================================
        const newsletterForms = document.querySelectorAll('form');
        
        newsletterForms.forEach(form => {
            const emailInput = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector('button[type="submit"]');
            
            // Check if it's a newsletter form
            if (emailInput && (form.id.includes('newsletter') || form.querySelector('button')?.textContent.includes('Subscribe'))) {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const email = emailInput.value;
                    
                    if (email && submitBtn) {
                        // Show loading state
                        const originalText = submitBtn.innerHTML;
                        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Subscribing...';
                        submitBtn.disabled = true;
                        
                        // Simulate API call
                        setTimeout(() => {
                            showToast(
                                'Successfully Subscribed!', 
                                `Welcome! Check ${email} for a confirmation link.`, 
                                'success'
                            );
                            
                            // Reset form
                            emailInput.value = '';
                            submitBtn.innerHTML = originalText;
                            submitBtn.disabled = false;
                            
                            // Create celebration effect
                            createCelebration();
                        }, 1500);
                    }
                });
            }
        });
        
        
        // ==========================================
        // Search Form Handler
        // ==========================================
        const searchForm = document.querySelector('.navbar form');
        
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const searchInput = this.querySelector('input[type="search"]');
                const searchTerm = searchInput.value.trim();
                
                if (searchTerm) {
                    showToast(
                        'Searching...', 
                        `Looking for posts about "${searchTerm}"`, 
                        'info'
                    );
                    
                    // Here you would implement actual search functionality
                    console.log('Searching for:', searchTerm);
                }
            });
        }
        
        
        // ==========================================
        // Social Icon Hover Effects
        // ==========================================
        const socialIcons = document.querySelectorAll('.social-icon');
        
        socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) rotate(5deg)';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) rotate(0deg)';
            });
        });
        
        
        // ==========================================
        // Toast Notification System
        // ==========================================
        function showToast(title, message, type = 'info') {
            // Create toast container if it doesn't exist
            let toastContainer = document.getElementById('toastContainer');
            if (!toastContainer) {
                toastContainer = document.createElement('div');
                toastContainer.id = 'toastContainer';
                toastContainer.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 9999;';
                document.body.appendChild(toastContainer);
            }
            
            // Create toast element
            const toastId = 'toast-' + Date.now();
            const toastHTML = `
                <div id="${toastId}" class="toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0" role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="d-flex">
                        <div class="toast-body">
                            <strong>${title}</strong><br>
                            ${message}
                        </div>
                        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                    </div>
                </div>
            `;
            
            toastContainer.insertAdjacentHTML('beforeend', toastHTML);
            
            const toastElement = document.getElementById(toastId);
            const toast = new bootstrap.Toast(toastElement, {
                autohide: true,
                delay: 3000
            });
            
            toast.show();
            
            // Remove toast after it's hidden
            toastElement.addEventListener('hidden.bs.toast', function() {
                this.remove();
            });
        }
        
        
        // ==========================================
        // Keyboard Navigation
        // ==========================================
        document.addEventListener('keydown', function(e) {
            // Ctrl/Cmd + K for search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.querySelector('.navbar input[type="search"]');
                if (searchInput) {
                    searchInput.focus();
                }
            }
            
            // Escape to close mobile menu
            if (e.key === 'Escape') {
                const navbarCollapse = document.querySelector('.navbar-collapse.show');
                if (navbarCollapse) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: true
                    });
                }
            }
        });
        
        
        // ==========================================
        // Performance Monitoring
        // ==========================================
        if ('performance' in window) {
            window.addEventListener('load', function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('%c⚡ Performance Metrics', 'color: #667eea; font-size: 14px; font-weight: bold;');
                console.log('Page Load Time:', Math.round(perfData.loadEventEnd - perfData.fetchStart) + 'ms');
                console.log('DOM Content Loaded:', Math.round(perfData.domContentLoadedEventEnd - perfData.fetchStart) + 'ms');
            });
        }
        
        
        // ==========================================
        // ==========================================
        // Celebration Effect for Subscriptions
        // ==========================================
        function createCelebration() {
            const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#ffd700'];
            const particleCount = 40;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: 50%;
                    left: 50%;
                    border-radius: 50%;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(particle);
                
                const angle = (Math.PI * 2 * i) / particleCount;
                const velocity = 15 + Math.random() * 10;
                
                const animation = particle.animate([
                    {
                        transform: 'translate(0, 0) scale(1)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${Math.cos(angle) * velocity * 15}px, ${Math.sin(angle) * velocity * 15 - 50}px) scale(0)`,
                        opacity: 0
                    }
                ], {
                    duration: 1200,
                    easing: 'cubic-bezier(0, .9, .57, 1)'
                });
                
                animation.onfinish = () => particle.remove();
            }
        }
        
        
        // ==========================================
        // Console Welcome Message
        // ==========================================
        console.log('%c Welcome to TechBlog! ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 24px; padding: 15px; border-radius: 5px;');
        console.log('%c Built with ❤️ using Bootstrap 5 ', 'color: #667eea; font-size: 16px; font-weight: bold;');
        console.log('%c Press Ctrl+K to search', 'color: #764ba2; font-size: 12px;');
        
    });
    
    
    // ==========================================
    // Utility Functions
    // ==========================================
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Throttle function for scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Detect if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.documentElement.style.scrollBehavior = 'auto';
    }
    
})();