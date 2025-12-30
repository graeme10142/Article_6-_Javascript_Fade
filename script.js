/**
 * JavaScript Image Fade Effects Demo
 * All demos use vanilla JavaScript - no dependencies required
 */

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // Demo 1: Basic Fade Toggle
    // ========================================
    
    const toggleImage = document.getElementById('toggleImage');
    const fadeToggleBtn = document.getElementById('fadeToggle');
    
    if (fadeToggleBtn && toggleImage) {
        fadeToggleBtn.addEventListener('click', function() {
            toggleImage.classList.toggle('visible');
        });
    }

    // ========================================
    // Demo 2: Fade on Load
    // ========================================
    
    const loadImage = document.getElementById('loadImage');
    const reloadBtn = document.getElementById('reloadImage');
    
    if (reloadBtn && loadImage) {
        reloadBtn.addEventListener('click', function() {
            // Remove visible class to hide image
            loadImage.classList.remove('visible');
            
            // Force image reload by appending timestamp
            const originalSrc = loadImage.src.split('?')[0];
            
            // Small delay before reloading
            setTimeout(function() {
                loadImage.src = originalSrc + '?t=' + Date.now();
            }, 100);
        });
        
        // Add visible class when image loads
        loadImage.addEventListener('load', function() {
            loadImage.classList.add('visible');
        });
    }

    // ========================================
    // Demo 3: Scroll-Triggered Fade
    // ========================================
    
    const fadeOnScrollImages = document.querySelectorAll('.fade-on-scroll');
    
    if (fadeOnScrollImages.length > 0) {
        const scrollObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        fadeOnScrollImages.forEach(function(img) {
            scrollObserver.observe(img);
        });
    }

    // ========================================
    // Demo 5: Click Reveal
    // ========================================
    
    const clickContainers = document.querySelectorAll('.click-reveal');
    
    clickContainers.forEach(function(container) {
        container.addEventListener('click', function() {
            const overlay = this.querySelector('.overlay');
            overlay.classList.toggle('visible');
        });
    });

    // ========================================
    // Demo 6: Crossfade Slideshow
    // ========================================
    
    const slideshowImages = document.querySelectorAll('.slideshow-image');
    const indicatorsContainer = document.getElementById('slideshowIndicators');
    let currentSlideIndex = 0;
    let slideshowInterval;
    
    if (slideshowImages.length > 0 && indicatorsContainer) {
        // Create indicators
        slideshowImages.forEach(function(_, index) {
            const indicator = document.createElement('span');
            indicator.className = 'indicator' + (index === 0 ? ' active' : '');
            indicator.addEventListener('click', function() {
                goToSlide(index);
            });
            indicatorsContainer.appendChild(indicator);
        });
        
        const indicators = indicatorsContainer.querySelectorAll('.indicator');
        
        function updateIndicators(index) {
            indicators.forEach(function(ind, i) {
                ind.classList.toggle('active', i === index);
            });
        }
        
        function crossfade(nextIndex) {
            slideshowImages[currentSlideIndex].classList.remove('active');
            slideshowImages[nextIndex].classList.add('active');
            currentSlideIndex = nextIndex;
            updateIndicators(nextIndex);
        }
        
        function goToSlide(index) {
            if (index !== currentSlideIndex) {
                clearInterval(slideshowInterval);
                crossfade(index);
                startSlideshow();
            }
        }
        
        function startSlideshow() {
            slideshowInterval = setInterval(function() {
                const nextIndex = (currentSlideIndex + 1) % slideshowImages.length;
                crossfade(nextIndex);
            }, 3000);
        }
        
        // Start automatic slideshow
        startSlideshow();
    }

    // ========================================
    // Demo 7: Timing Functions
    // ========================================
    
    const animateTimingBtn = document.getElementById('animateTiming');
    const timingDots = document.querySelectorAll('.timing-dot');
    let isAnimated = false;
    
    if (animateTimingBtn && timingDots.length > 0) {
        animateTimingBtn.addEventListener('click', function() {
            isAnimated = !isAnimated;
            
            timingDots.forEach(function(dot) {
                dot.classList.toggle('animate', isAnimated);
            });
            
            this.textContent = isAnimated ? 'Reset' : 'Animate All';
        });
    }

    // ========================================
    // Demo 8: Cloudinary LQIP
    // ========================================
    
    const loadLqipBtn = document.getElementById('loadLqip');
    const resetLqipBtn = document.getElementById('resetLqip');
    const lqipContainers = document.querySelectorAll('.lqip-grid .progressive-image-container');
    
    if (loadLqipBtn && lqipContainers.length > 0) {
        loadLqipBtn.addEventListener('click', function() {
            lqipContainers.forEach(function(container, index) {
                const fullImage = container.querySelector('.full-image');
                const placeholder = container.querySelector('.placeholder');
                
                // Stagger the loading for visual effect
                setTimeout(function() {
                    // Set the src to trigger load
                    fullImage.src = fullImage.dataset.src;
                    
                    fullImage.addEventListener('load', function handler() {
                        // Crossfade to full image
                        fullImage.classList.add('loaded');
                        placeholder.classList.add('hidden');
                        fullImage.removeEventListener('load', handler);
                    });
                }, index * 300);
            });
        });
        
        resetLqipBtn.addEventListener('click', function() {
            lqipContainers.forEach(function(container) {
                const fullImage = container.querySelector('.full-image');
                const placeholder = container.querySelector('.placeholder');
                
                fullImage.classList.remove('loaded');
                placeholder.classList.remove('hidden');
                fullImage.src = '';
            });
        });
    }

    // ========================================
    // Demo 9: LQIP + Lazy Loading
    // ========================================
    
    const lazyContainers = document.querySelectorAll('.lazy-load');
    
    if (lazyContainers.length > 0) {
        const lazyObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const container = entry.target;
                    const fullImage = container.querySelector('.full-image');
                    const placeholder = container.querySelector('.placeholder');
                    
                    // Load the full image
                    fullImage.src = fullImage.dataset.src;
                    
                    fullImage.addEventListener('load', function handler() {
                        // Crossfade effect
                        fullImage.classList.add('loaded');
                        placeholder.classList.add('hidden');
                        fullImage.removeEventListener('load', handler);
                    });
                    
                    lazyObserver.unobserve(container);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        lazyContainers.forEach(function(container) {
            lazyObserver.observe(container);
        });
    }

});
