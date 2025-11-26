/* ==========================================
   Contact Page JavaScript
   ========================================== */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        
        // ==========================================
        // Contact Form Handler
        // ==========================================
        const contactForm = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('email').value;
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value;
                const newsletter = document.getElementById('newsletter').checked;
                
                // Get submit button
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                
                // Show loading state
                submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
                submitButton.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    // Show success message
                    successMessage.classList.remove('d-none');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    
                    // Show toast
                    showToast('Message Sent!', `Thanks ${firstName}! We'll respond to ${email} soon.`, 'success');
                    
                    // If newsletter was checked, show additional message
                    if (newsletter) {
                        setTimeout(() => {
                            showToast('Newsletter Subscribed!', 'You\'ll receive our weekly updates.', 'info');
                        }, 1000);
                    }
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.classList.add('d-none');
                    }, 5000);
                    
                    // Scroll to success message
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                }, 2000);
            });
        }
        
        
        // ==========================================
        // Character Counter for Message Field
        // ==========================================
        const messageField = document.getElementById('message');
        const charCount = document.getElementById('charCount');
        const maxChars = 500;
        
        if (messageField && charCount) {
            messageField.addEventListener('input', function() {
                const currentLength = this.value.length;
                charCount.textContent = currentLength;
                
                // Change color based on character count
                if (currentLength > maxChars * 0.9) {
                    charCount.parentElement.classList.add('text-danger');
                    charCount.parentElement.classList.remove('text-muted');
                } else if (currentLength > maxChars * 0.7) {
                    charCount.parentElement.classList.add('text-warning');
                    charCount.parentElement.classList.remove('text-muted', 'text-danger');
                } else {
                    charCount.parentElement.classList.add('text-muted');
                    charCount.parentElement.classList.remove('text-warning', 'text-danger');
                }
                
                // Limit characters
                if (currentLength > maxChars) {
                    this.value = this.value.substring(0, maxChars);
                    charCount.textContent = maxChars;
                }
            });
        }
        
        
        // ==========================================
        // Form Validation Feedback
        // ==========================================
        const formInputs = contactForm.querySelectorAll('input, textarea, select');
        
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid') && this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            });
        });
        
        
        // ==========================================
        // Social Icons Animation
        // ==========================================
        const socialIconsContact = document.querySelectorAll('.social-icon-contact');
        
        socialIconsContact.forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.2) rotate(5deg)';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1) rotate(0deg)';
            });
            
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.querySelector('i').className.split('-')[1];
                showToast('Social Media', `Opening ${platform}...`, 'info');
            });
        });
        
        
        // ==========================================
        // Contact Info Icons Animation
        // ==========================================
        const iconCircles = document.querySelectorAll('.icon-circle');
        
        iconCircles.forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'rotate(360deg) scale(1.1)';
                this.style.transition = 'transform 0.5s ease';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'rotate(0deg) scale(1)';
            });
        });
        
        
        // ==========================================
        // Copy Contact Info on Click
        // ==========================================
        const emailLink = document.querySelector('a[href^="mailto:"]');
        const phoneLink = document.querySelector('a[href^="tel:"]');
        
        if (emailLink) {
            emailLink.addEventListener('click', function(e) {
                e.preventDefault();
                const email = this.textContent;
                copyToClipboard(email, 'Email copied to clipboard!');
            });
        }
        
        if (phoneLink) {
            phoneLink.addEventListener('click', function(e) {
                e.preventDefault();
                const phone = this.textContent;
                copyToClipboard(phone, 'Phone number copied to clipboard!');
            });
        }
        
        function copyToClipboard(text, message) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied!', message, 'success');
            }).catch(err => {
                showToast('Error', 'Failed to copy', 'error');
            });
        }
        
        
        // ==========================================
        // FAQ Accordion Tracking
        // ==========================================
        const accordionButtons = document.querySelectorAll('.accordion-button');
        
        accordionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const question = this.textContent.trim();
                console.log('FAQ Opened:', question);
            });
        });
        
        
        // ==========================================
        // Auto-fill Form for Demo (DEV ONLY)
        // ==========================================
        // Press Ctrl+Shift+D to auto-fill form with demo data
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                document.getElementById('firstName').value = 'John';
                document.getElementById('lastName').value = 'Doe';
                document.getElementById('email').value = 'john.doe@example.com';
                document.getElementById('subject').value = 'general';
                document.getElementById('message').value = 'This is a test message for the contact form. Everything looks great!';
                
                showToast('Demo Mode', 'Form filled with test data', 'info');
            }
        });
        
        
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
        
        
        // ==========================================
        // Page Load Animation
        // ==========================================
        const cards = document.querySelectorAll('.card');
        
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
        
    });
    
})();