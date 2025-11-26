/* ==========================================
   Blog Post Page JavaScript
   ========================================== */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        
        // ==========================================
        // Share Buttons
        // ==========================================
        const shareButtons = document.querySelectorAll('.share-btn');
        
        shareButtons.forEach(button => {
            button.addEventListener('click', function() {
                const platform = this.getAttribute('data-platform');
                const url = window.location.href;
                const title = document.querySelector('h1').textContent;
                
                let shareUrl = '';
                
                switch(platform) {
                    case 'twitter':
                        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
                        break;
                    case 'facebook':
                        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                        break;
                    case 'linkedin':
                        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
                        break;
                }
                
                if (shareUrl) {
                    window.open(shareUrl, '_blank', 'width=600,height=400');
                    showToast('Shared!', `Opening ${platform} share dialog`, 'info');
                }
            });
        });
        
        
        // ==========================================
        // Copy Link Button
        // ==========================================
        const copyLinkBtn = document.getElementById('copyLinkBtn');
        
        if (copyLinkBtn) {
            copyLinkBtn.addEventListener('click', function() {
                const url = window.location.href;
                
                navigator.clipboard.writeText(url).then(() => {
                    const icon = this.querySelector('i');
                    const originalClass = icon.className;
                    
                    icon.className = 'bi bi-check2';
                    this.classList.add('btn-success');
                    this.classList.remove('btn-outline-secondary');
                    
                    showToast('Copied!', 'Link copied to clipboard', 'success');
                    
                    setTimeout(() => {
                        icon.className = originalClass;
                        this.classList.remove('btn-success');
                        this.classList.add('btn-outline-secondary');
                    }, 2000);
                }).catch(err => {
                    showToast('Error', 'Failed to copy link', 'error');
                });
            });
        }
        
        
        // ==========================================
        // Follow Author Button
        // ==========================================
        const followBtn = document.getElementById('followAuthorBtn');
        
        if (followBtn) {
            followBtn.addEventListener('click', function() {
                const isFollowing = this.classList.contains('following');
                
                if (isFollowing) {
                    this.innerHTML = '<i class="bi bi-person-plus"></i> Follow';
                    this.classList.remove('following', 'btn-secondary');
                    this.classList.add('btn-primary');
                    showToast('Unfollowed', 'You unfollowed this author', 'info');
                } else {
                    this.innerHTML = '<i class="bi bi-check2"></i> Following';
                    this.classList.add('following', 'btn-secondary');
                    this.classList.remove('btn-primary');
                    showToast('Following!', 'You are now following this author', 'success');
                }
            });
        }
        
        
        // ==========================================
        // Comment Form Handler
        // ==========================================
        const commentForm = document.getElementById('commentForm');
        const commentsList = document.getElementById('commentsList');
        const commentCount = document.getElementById('commentCount');
        let comments = [];
        
        if (commentForm) {
            commentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('commentName').value;
                const email = document.getElementById('commentEmail').value;
                const text = document.getElementById('commentText').value;
                
                const comment = {
                    id: Date.now(),
                    name: name,
                    email: email,
                    text: text,
                    date: new Date().toLocaleString(),
                    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase()
                };
                
                comments.unshift(comment);
                displayComments();
                
                // Reset form
                this.reset();
                
                showToast('Comment Posted!', 'Your comment has been added', 'success');
            });
        }
        
        function displayComments() {
            if (!commentsList) return;
            
            commentsList.innerHTML = '';
            
            comments.forEach(comment => {
                const commentHTML = `
                    <div class="card mb-3">
                        <div class="card-body">
                            <div class="d-flex align-items-start">
                                <div class="avatar me-3">${comment.avatar}</div>
                                <div class="flex-grow-1">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <strong>${comment.name}</strong>
                                        <small class="text-muted">${comment.date}</small>
                                    </div>
                                    <p class="mb-0">${comment.text}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                commentsList.insertAdjacentHTML('beforeend', commentHTML);
            });
            
            commentCount.textContent = comments.length;
        }
        
        
        // ==========================================
        // Sidebar Newsletter Form
        // ==========================================
        const sidebarNewsletterForm = document.getElementById('sidebarNewsletterForm');
        
        if (sidebarNewsletterForm) {
            sidebarNewsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value;
                
                if (email) {
                    showToast('Subscribed!', `Newsletter subscription sent to ${email}`, 'success');
                    emailInput.value = '';
                }
            });
        }
        
        
        // ==========================================
        // Reading Progress Bar
        // ==========================================
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 56px;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #667eea, #764ba2);
            z-index: 999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            
            progressBar.style.width = progress + '%';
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
            const toast = new bootstrap.Toast(toastElement, { autohide: true, delay: 3000 });
            toast.show();
            
            toastElement.addEventListener('hidden.bs.toast', function() {
                this.remove();
            });
        }
        
    });
    
})();