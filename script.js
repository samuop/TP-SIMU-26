document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        // Exit current slide animation
        gsap.to(slides[currentSlide], {
            opacity: 0,
            y: -50,
            scale: 0.9,
            duration: 0.6,
            ease: "power2.inOut",
            onComplete: () => {
                slides[currentSlide].classList.remove('active');
                
                // Set new current slide
                currentSlide = index;
                slides[currentSlide].classList.add('active');

                // Enter new slide animation
                gsap.fromTo(slides[currentSlide], 
                    { opacity: 0, y: 50, scale: 1.1 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
                );
            }
        });
    }

    nextBtn.addEventListener('click', () => {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    });

    prevBtn.addEventListener('click', () => {
        const nextIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(nextIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextBtn.click();
        if (e.key === 'ArrowLeft') prevBtn.click();
    });

    // Initial entrance animation
    gsap.from('.title-main', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.5
    });

    gsap.from('.subtitle', {
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        delay: 1
    });
});
