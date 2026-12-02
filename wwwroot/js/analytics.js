document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // КЛИК ПО КНОПКЕ "ЗАМОВИТИ ВОДУ"
    // ==========================================

    document.querySelectorAll('a[href="#order"]').forEach(function (button) {
        button.addEventListener("click", function () {

            gtag("event", "order_click", {
                button_name: "Замовити воду"
            });

        });
    });


    // ==========================================
    // КЛИК ПО НОМЕРУ ТЕЛЕФОНУ
    // ==========================================

    document.querySelectorAll('a[href^="tel:"]').forEach(function (phone) {
        phone.addEventListener("click", function () {

            gtag("event", "phone_click", {
                phone_number: phone.getAttribute("href")
            });

        });
    });


    // ==========================================
    // ОТПРАВКА ФОРМЫ ЗАКАЗА
    // ==========================================

    const orderForm = document.getElementById("orderForm");

    if (orderForm) {

        orderForm.addEventListener("submit", function () {

            gtag("event", "order_form_submit", {
                form_name: "Форма замовлення води"
            });

        });

    }

});