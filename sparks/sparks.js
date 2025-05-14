function count_number(element) {
    if (element.classList.contains('transformed')) {
        
        element.classList.remove('transformed');
    } else {
        element.classList.add('transformed');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    var carousel = new bootstrap.Carousel(document.querySelector('#carouselExampleRide'));

    document.querySelector('.circle-control').addEventListener('click', function() {
        carousel.prev();
    });

    document.querySelector('.square-control').addEventListener('click', function() {
        carousel.next();
    });

    document.querySelector('.triangle-control').addEventListener('click', function() {
        carousel.next();
    });
});