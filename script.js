const slides = document.querySelectorAll('.slider-image');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');
const slider = document.querySelector('.slider');
const bottom = document.querySelector('.bottom');
let currentSliderIndex = 0;
let sliderWidth = slider.clientWidth;
const paginationCircle = [];
window.addEventListener('resize', () => {
    sliderWidth = slider.clientWidth;
    showSlide();
});
function createPagination() {
    slides.forEach((_, index) => {
        const div = document.createElement('div');
        div.className = 'pagination-circle';
        if (index === 0) div.classList.add('activeSlider');

        div.addEventListener('click', () => changeSlider(index));

        bottom.appendChild(div);
        paginationCircle.push(div);
    });
}
function removeActiveSlideClass() {
    paginationCircle[currentSliderIndex].classList.remove('activeSlider');
}
function addActiveSlideClass() {
    paginationCircle[currentSliderIndex].classList.add('activeSlider');
}
function changeSlider(index) {
    removeActiveSlideClass();
    currentSliderIndex = index;
    addActiveSlideClass();
    showSlide();
}
function showSlide() {
    slider.style.transform = `translateX(-${currentSliderIndex * sliderWidth}px)`;
    slider.style.transition = 'transform 0.3s ease-in-out';
}
function nextSlide() {
    let newIndex = currentSliderIndex + 1;
    if (newIndex >= slides.length) newIndex = 0;
    changeSlider(newIndex);
}
function prevSlide() {
    let newIndex = currentSliderIndex - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    changeSlider(newIndex);
}
createPagination();
arrowLeft.addEventListener('click', prevSlide);
arrowRight.addEventListener('click', nextSlide);
