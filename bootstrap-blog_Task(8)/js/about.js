/* ==========================================
   About Page JavaScript
   ========================================== */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        
        // ==========================================
        // Newsletter Form Handler
        // ==========================================
        const newsletterForm = document.getElementById('aboutNewsletterForm');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value;
                const submitButton = this.querySelector('button[type="submit"]');
                
                // Show loading state
                const originalText = submitButton.innerHTML;
                submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Subscribing...';
                submitButton.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    showToast('Success!', `Welcome aboard! Check ${email} for confirmation.`, 'success');
                    
                    // Reset button
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    
                    // Clear form
                    emailInput.value = '';
                    
                    // Show confetti effect
                    createConfetti();
                }, 1500);
            });
        }
        
        
        // ==========================================
        // Animate Stats on Scroll
        // ==========================================
        const statBoxes = document.querySelectorAll('.stat-box');
        let animated = false;
        
        function animateStats() {
            statBoxes.forEach((box, index) => {
                const counter = box.querySelector('.display-6');
                if (counter) {
                    const target = parseInt(counter.textContent.replace(/\D/g, ''));
                    const suffix = counter.textContent.replace(/[0-9]/g, '');
                    
                    let current = 0;
                    const increment = target / 50;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + suffix;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current) + suffix;
                        }
                    }, 30);
                }
            });
        }
        
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    animateStats();
                }
            });
        }, { threshold: 0.5 });
        
        statBoxes.forEach(box => statsObserver.observe(box));
        
        
        // ==========================================
        // Value Cards Hover Animation
        // ==========================================
        const valueCards = document.querySelectorAll('.value-card');
        
        valueCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.transition = 'all 0.3s ease';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        
        // ==========================================
        // Team Cards Interactive
        // ==========================================
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.transition = 'all 0.3s ease';
                this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '';
            });
        });
        
        
        // ==========================================
        // Timeline Animation
        // ==========================================
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, index * 200);
                }
            });
        }, { threshold: 0.5 });
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-50px)';
            item.style.transition = 'all 0.6s ease';
            timelineObserver.observe(item);
        });
        
        
        // ==========================================
        // Confetti Effect
        // ==========================================
        function createConfetti() {
            const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
            const confettiCount = 50;
            
            for (let i = 0; i < confettiCount; i++) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: 50%;
                    left: 50%;
                    opacity: 1;
                    border-radius: 50%;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(confetti);
                
                const angle = (Math.PI * 2 * i) / confettiCount;
                const velocity = 10 + Math.random() * 10;
                
                const animation = confetti.animate([
                    {
                        transform: 'translate(0, 0) scale(1)',
                        opacity: 1
                    },
                    {
                        transform: `translate(${Math.cos(angle) * velocity * 20}px, ${Math.sin(angle) * velocity * 20}px) scale(0)`,
                        opacity: 0
                    }
                ], {
                    duration: 1000,
                    easing: 'cubic-bezier(0, .9, .57, 1)'
                });
                
                animation.onfinish = () => confetti.remove();
            }
        }
        
        
        // ==========================================
        // Toast Notification System
        // ==========================================
        function showToast(title, message, type = 'info') {
            let toastContainer = document.getElementById('toastContainer');
            if (!toastContainer) {
                toastContainer = document.createElement('div');
                toastContainer.id = 'toastContainer';
                toastContainer.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 9999;';
                document.body.appendChild(toastContainer);
            }
            
            const toastId = 'toast-' + Date.now();
            const bgColor = type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary';
            const toastHTML = `
                <div id="${toastId}" class="toast align-items-center text-white bg-${bgColor} border-0" role="alert">
                    <div class="d-flex">
                        <div class="toast-body">
                            <strong>${title}</strong><br>${message}
                        </div>
                        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                    </div>
                </div>
            `;
            
            toastContainer.insertAdjacentHTML('beforeend', toastHTML);
            
            const toastElement = document.getElementById(toastId);
            const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 4000 });
            toast.show();
            
            toastElement.addEventListener('hidden.bs.toast', function() {
                this.remove();
            });
        }
        
    });
    
})();