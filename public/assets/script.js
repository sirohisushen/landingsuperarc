// ====================================
// SuperArc - Minimal & Fast
// ====================================

(function() {
'use strict';

// Wait for content to load before initializing
function init() {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Nav hide/show on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const nav = document.querySelector('.nav');
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // Demo tabs switching
    const demoTabs = document.querySelectorAll('.demo-tab');
    const demoPanes = document.querySelectorAll('.demo-pane');

    console.log('Demo tabs found:', demoTabs.length);
    console.log('Demo panes found:', demoPanes.length);

    demoTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            console.log('Clicked tab:', tab.dataset.demo);
            
            // Remove active from all
            demoTabs.forEach(t => t.classList.remove('active'));
            demoPanes.forEach(p => p.classList.remove('active'));
            
            // Add active to clicked
            tab.classList.add('active');
            const targetId = `demo-${tab.dataset.demo}`;
            const target = document.getElementById(targetId);
            
            console.log('Target ID:', targetId, 'Found:', !!target);
            
            if (target) {
                target.classList.add('active');
            }
        });
    });

    // Hide placeholder once image loads
    document.querySelectorAll('.demo-image').forEach(img => {
        if (img.complete && img.naturalHeight !== 0) {
            const placeholder = img.nextElementSibling;
            if (placeholder && placeholder.classList.contains('demo-placeholder')) {
                placeholder.style.display = 'none';
            }
        }
        
        img.addEventListener('load', function() {
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('demo-placeholder')) {
                placeholder.style.display = 'none';
            }
        });
    });
}

// Initialize after DOM loads or after a short delay
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(init, 500);
    });
} else {
    setTimeout(init, 500);
}

})();
