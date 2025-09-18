document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.slider__track');
    const slides = document.querySelectorAll('.slider__item');
    const btnLeft = document.querySelector('.slider__btn--left');
    const btnRight = document.querySelector('.slider__btn--right');
    
    let currentIndex = 0;

    function updateSlider() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

        btnLeft.disabled = currentIndex === 0;
        btnRight.disabled = currentIndex === slides.length - 1;
    }

    btnLeft.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    btnRight.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateSlider();
        }
    });

    window.addEventListener('resize', updateSlider);

    updateSlider(); // начальная установка
});