console.log("Self-assessment of work");
console.log("Оценка за задание Shelter part2: 100 баллов");
console.log("Страница Pets (38баллов)");
console.log("Вёрстка страницы Pets соответствует макету при ширине экрана 1280px, 768px, 320px - 18 баллов\nНет полосы прокрутки при ширине страницы Pets от 1280рх до 320рх - 10 баллов\nВерстка резиновая - 4 балла\nПри ширине экрана меньше 768px на Pets меню в хедере скрывается, появляется иконка бургер-меню - 2 балла\nВерстка страницы Pets валидная - 4 балла");

const menu = document.querySelector(".nav");
function burgerMenu(icon) {
    icon.classList.toggle("change");
    menu.classList.toggle("active");
}