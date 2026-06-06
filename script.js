document.addEventListener('DOMContentLoaded', () => {
    // --- Select Elements ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const progressBar = document.getElementById('progressBar');

    let currentSlideIndex = 0;
    const totalSlides = slides.length;


    // --- Core Navigation Logic ---
    const updateCarousel = (index) => {
        currentSlideIndex = index;

        // 1. Move Track
        const slideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${currentSlideIndex * slideWidth}px)`;


        // 3. Update Progress Bar
        if (progressBar) {
            const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
            progressBar.style.width = `${progress}%`;
        }

        // 4. Handle Slide State (Aria-hidden/Opacity if needed)
        slides.forEach((slide, i) => {
            const video = slide.querySelector('video');
            if (i === currentSlideIndex) {
                slide.classList.add('current-slide');
                // Ensure video is playing
                if (video) video.play().catch(() => {});
            } else {
                slide.classList.remove('current-slide');
                // Pause non-active videos
                if (video) video.pause();
            }
        });
    };

    // --- Event Listeners ---
    nextButton.addEventListener('click', () => {
        if (currentSlideIndex < totalSlides - 1) {
            updateCarousel(currentSlideIndex + 1);
        } else {
            updateCarousel(0); // Circular loop to start
        }
    });

    prevButton.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            updateCarousel(currentSlideIndex - 1);
        } else {
            updateCarousel(totalSlides - 1); // Circular loop to end
        }
    });

    // --- Key Navigation ---
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') prevButton.click();
        if (e.key === 'ArrowRight') nextButton.click();
    });

    // --- Performance: Section Visibility ---
    const handleSectionVisibility = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const activeSlide = slides[currentSlideIndex];
                const activeVideo = activeSlide.querySelector('video');
                
                if (entry.isIntersecting) {
                    if (activeVideo) activeVideo.play().catch(() => {});
                } else {
                    // Pause everything if section is off-screen
                    slides.forEach(slide => {
                        const video = slide.querySelector('video');
                        if (video) video.pause();
                    });
                }
            });
        }, { threshold: 0.2 });

        observer.observe(document.querySelector('.carousel-section'));
    };

    // --- Handle Window Resize ---
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateCarousel(currentSlideIndex);
        }, 100);
    });

    // --- Smooth Scroll for indicator ---
    document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
        const workSection = document.querySelector('#work');
        if (workSection) {
            workSection.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // --- Initialization ---
    // Delay slightly to ensure layout is ready
    setTimeout(() => {
        updateCarousel(0);
        handleSectionVisibility();
    }, 100);
});
