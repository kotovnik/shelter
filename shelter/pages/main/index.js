console.log("Self-assessment of work");
console.log("Оценка за задание Shelter part2: 100 баллов");
console.log("Страница Main (62баллов)");
console.log('Вёрстка страницы Main соответствует макету при ширине экрана 1280px, 768px, 320px - 42 балла\nНет полосы прокрутки при ширине страницы Main от 1280рх до 320рх - 10 баллов\nВерстка резиновая - 4 балла\nПри ширине экрана меньше 768px на Main меню в хедере скрывается, появляется иконка бургер-меню - 2 балла\nВерстка страницы Main валидная - 4 балла');
const shadowAll = document.querySelector('.all');
const burgerClick = document.querySelector('.burger');
const navMenu = document.querySelector('.nav');
const navMenuLink = navMenu.querySelectorAll('.nav-item');

// клик на бургер
burgerClick.addEventListener('click', function() {
	burgerClick.classList.toggle('active');
	navMenu.classList.toggle('open');
    shadowAll.classList.toggle('shadow');
    document.body.classList.toggle('hidden');
});

// клик на ссылку в меню
navMenuLink.forEach(function (link) {
    link.addEventListener("click", function () {
        burgerClick.classList.toggle('active');
	    navMenu.classList.toggle('open');
        shadowAll.classList.toggle('shadow');
        document.body.classList.toggle('hidden');
    });
});

// клик мимо меню (другая область и исключение)
document.addEventListener("click", function (link) {
    if (!link.target.classList.contains('burger') && !link.target.classList.contains('bar') && !link.target.closest('nav-list')) {
    burgerClick.classList.remove('active');
	navMenu.classList.remove('open');
    shadowAll.classList.remove('shadow');
    document.body.classList.remove('hidden');
    };
});

// slider
const sliderButtonRight = document.querySelector('#slider-button-right');
const sliderButtonLeft = document.querySelector('#slider-button-left');
const slider = document.querySelector('#slider');

sliderButtonLeft.addEventListener('click', () => {
    slider.classList.add('transition-left');
})
slider.addEventListener('animationend', () => {
    slider.classList.remove('transition-left');
})

sliderButtonRight.addEventListener('click', () => {
    slider.classList.add('transition-right');
})
slider.addEventListener('animationend', () => {
    slider.classList.remove('transition-right');
})