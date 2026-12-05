const hamburgerBtn = document.querySelector('#hamburger-btn');
const menu = document.querySelector('#menu');

hamburgerBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const topBtn = document.querySelector('#top-btn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  topBtn.classList.toggle('show', y > 500);
});

topBtn.addEventListener('click', () => {
  window.scrollTo(0, 0);
});

new Swiper('.swiper', {
  loop: true,
  autoplay: { delay: 3000 },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
});