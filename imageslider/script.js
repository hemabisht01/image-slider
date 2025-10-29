const right = document.querySelector(`.right`);
const left = document.querySelector(`.left`);
const slider = document.querySelector(`.slider`);

const images = document.querySelectorAll(`.image`);
let sliderNumber = 1;
const length = images.length;

const nextSlide = () => {
    slider.style.transform = `translateX(-${sliderNumber * 500}px)`;
    sliderNumber++;
}
const getFirstSlide = () => {
    slider.style.transform = `translateX(0px)`;
    sliderNumber = 1;
}
right.addEventListener('click', () => {

    sliderNumber < length ? nextSlide(): getFirstSlide();
});


const prevSlide = () => {
    slider.style.transform = `translateX(-${(sliderNumber - 2) * 500}px)`;
    sliderNumber--;
}
const getLastSlide = () => {
    slider.style.transform = `translateX(-${(length - 1) * 500})`;
    sliderNumber = length;
}
left.addEventListener('click', () => {
    sliderNumber > 1 ? prevSlide() : getLastSlide();
});