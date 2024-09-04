console.log("Self-assessment of work");
console.log("Оценка за задание Shelter part2: 100 баллов");
console.log("Страница Main (62баллов)");
console.log('Вёрстка страницы Main соответствует макету при ширине экрана 1280px, 768px, 320px - 42 балла\nНет полосы прокрутки при ширине страницы Main от 1280рх до 320рх - 10 баллов\nВерстка резиновая - 4 балла\nПри ширине экрана меньше 768px на Main меню в хедере скрывается, появляется иконка бургер-меню - 2 балла\nВерстка страницы Main валидная - 4 балла');

const menu = document.querySelector(".nav");
function burgerMenu(icon) {
    icon.classList.toggle("change");
    menu.classList.toggle("active");
}