const ham = document.querySelector('#js-hamburger');
const nav = document.querySelector('#js-nav');

ham.addEventListener('click', ()=> {
  ham.classList.toggle('menu-active');
  nav.classList.toggle('hamburger-nav');
});