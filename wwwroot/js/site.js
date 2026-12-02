// ============================================================
// Основной JavaScript сайта «Повна Чаша»
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    // ========================================================
    // 1. КНОПКА «ВВЕРХ»
    // ========================================================
    // Кнопка появляется после прокрутки страницы вниз.
    // При нажатии плавно возвращает пользователя в начало страницы.
    // Работает как на компьютере, так и на мобильных устройствах.

    const scrollToTopButton = document.querySelector(".scroll-to-top");

    if (scrollToTopButton) {

        // Показываем/скрываем кнопку в зависимости от положения страницы
        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                // Пользователь прокрутил страницу вниз
                scrollToTopButton.classList.add("visible");
            } else {
                // Пользователь находится в верхней части страницы
                scrollToTopButton.classList.remove("visible");
            }

        });

        // Обработка нажатия на кнопку
        scrollToTopButton.addEventListener("click", function (event) {

            // Отменяем стандартный переход по ссылке
            event.preventDefault();

            // Плавно прокручиваем страницу в самое начало
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // ========================================================
    // 2. ПЛАВНАЯ ПРОКРУТКА К СЕКЦИЯМ
    // ========================================================
    // Обрабатываем ссылки вида:
    // #water
    // #delivery
    // #business
    // #contacts
    //
    // Это позволяет плавно переходить к нужному разделу страницы.

    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            // Если это просто "#" — ничего не делаем
            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            // Если такого элемента на странице нет — ничего не делаем
            if (!targetElement) {
                return;
            }

            // Отменяем стандартный переход
            event.preventDefault();

            // Плавно прокручиваем к нужному разделу
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // ========================================================
    // 3. МОБИЛЬНОЕ МЕНЮ
    // ========================================================
    // Здесь можно добавить управление мобильным меню,
    // если в дальнейшем в шапке появится кнопка «бургер».
    //
    // Пока оставляем этот блок подготовленным,
    // чтобы основной файл JavaScript был структурирован.

    const mobileMenuButton = document.querySelector(".mobile-menu-button");
    const navigation = document.querySelector(".nav nav");

    if (mobileMenuButton && navigation) {

        mobileMenuButton.addEventListener("click", function () {

            navigation.classList.toggle("mobile-menu-open");

        });

    }


    // ========================================================
    // 4. ЗАКРЫТИЕ МОБИЛЬНОГО МЕНЮ ПОСЛЕ НАЖАТИЯ НА ССЫЛКУ
    // ========================================================
    // Если мобильное меню открыто, после выбора пункта
    // меню оно закрывается.

    if (navigation) {

        const navigationLinks = navigation.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("mobile-menu-open");

            });

        });

    }


    // ========================================================
    // 5. ЗАЩИТА ОТ ОШИБОК
    // ========================================================
    // Если какого-либо элемента нет на конкретной странице,
    // JavaScript выше не должен ломать работу остальных функций.
    //
    // Поэтому все основные элементы проверяются через if
    // перед использованием.


});