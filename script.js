// Opens and closes the menu on small screens
const btn = document.querySelector('.menu');
const links = document.getElementById('links');

function setMenu(open) {
  links.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

btn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));
