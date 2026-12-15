const sliderTrack = document.querySelector('.format-slider-track');
const cards = document.querySelectorAll('.format-card');

const prevButton = document.querySelector('.format-prev');
const nextButton = document.querySelector('.format-next');

let currentSlide = 1;

function updateSlider() {
    const cardWidth = cards[0].offsetWidth;
    const gap = 40;

    sliderTrack.style.transform =
        `translateX(-${currentSlide * (cardWidth + gap)}px)`;
}

nextButton.addEventListener('click', function () {
    currentSlide++;

    if (currentSlide >= cards.length) {
        currentSlide = 0;
    }

    updateSlider();
});

prevButton.addEventListener('click', function () {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = cards.length - 1;
    }

    updateSlider();
});

window.addEventListener('load', updateSlider);
window.addEventListener('resize', updateSlider);