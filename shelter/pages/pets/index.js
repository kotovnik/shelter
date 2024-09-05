console.log("Self-assessment of work");
console.log("Оценка за задание Shelter part2: 100 баллов");
console.log("Страница Pets (38баллов)");
console.log("Вёрстка страницы Pets соответствует макету при ширине экрана 1280px, 768px, 320px - 18 баллов\nНет полосы прокрутки при ширине страницы Pets от 1280рх до 320рх - 10 баллов\nВерстка резиновая - 4 балла\nПри ширине экрана меньше 768px на Pets меню в хедере скрывается, появляется иконка бургер-меню - 2 балла\nВерстка страницы Pets валидная - 4 балла");
const shadowAll = document.querySelector('.all');
const burgerClick = document.querySelector('.burger');
const navMenu = document.querySelector('.nav');
const navMenuLink = navMenu.querySelectorAll('.nav-item');

// клик на бургер
burgerClick.addEventListener('click', function() {
	burgerClick.classList.toggle('active');
	navMenu.classList.toggle('open');
    shadowAll.classList.toggle('shadow');
    document.body.classList.toggle("hidden");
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