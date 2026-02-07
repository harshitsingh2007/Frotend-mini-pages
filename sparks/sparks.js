function count_number(element) {
  if (!element) return;
  element.classList.toggle('transformed');
}

document.addEventListener('DOMContentLoaded', () => {
  const carouselEl = document.querySelector('#carouselExampleRide');
  if (!carouselEl || typeof bootstrap === 'undefined') return;

  const carousel = new bootstrap.Carousel(carouselEl);
  document.querySelector('.circle-control')?.addEventListener('click', () => carousel.prev());
  document.querySelector('.square-control')?.addEventListener('click', () => carousel.next());
  document.querySelector('.triangle-control')?.addEventListener('click', () => carousel.next());
});
