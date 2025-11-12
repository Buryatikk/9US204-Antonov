// =====  СЛАЙДЕР =====
let index = 0;
const slides = document.querySelectorAll('.slides img');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[i].classList.add('active');
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlideFunc() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

next.addEventListener('click', nextSlide);
prev.addEventListener('click', prevSlideFunc);

setInterval(nextSlide, 3000); 

