document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // КІЛЬКІСТЬ БУТЛІВ
    // =====================================================

    const quantityInput = document.getElementById("quantity");
    const quantityDisplay = document.getElementById("quantityDisplay");
    const minusButton = document.getElementById("minusButton");
    const plusButton = document.getElementById("plusButton");
    const totalPrice = document.getElementById("totalPrice");

    const pricePerBottle = 170;
    const minQuantity = 2;
    const maxQuantity = 100;


    function updateTotal() {

        let quantity = parseInt(quantityInput.value, 10);

        if (isNaN(quantity)) {
            quantity = minQuantity;
        }

        if (quantity < minQuantity) {
            quantity = minQuantity;
        }

        if (quantity > maxQuantity) {
            quantity = maxQuantity;
        }

        quantityInput.value = quantity;
        quantityDisplay.textContent = quantity;

        const total = quantity * pricePerBottle;

        totalPrice.textContent = total;
    }


    // =====================================================
    // КНОПКА МІНУС
    // =====================================================

    if (minusButton) {

        minusButton.addEventListener("click", function () {

            let quantity = parseInt(quantityInput.value, 10);

            if (isNaN(quantity)) {
                quantity = minQuantity;
            }

            if (quantity > minQuantity) {

                quantity--;

                quantityInput.value = quantity;

                updateTotal();
            }

        });

    }


    // =====================================================
    // КНОПКА ПЛЮС
    // =====================================================

    if (plusButton) {

        plusButton.addEventListener("click", function () {

            let quantity = parseInt(quantityInput.value, 10);

            if (isNaN(quantity)) {
                quantity = minQuantity;
            }

            if (quantity < maxQuantity) {

                quantity++;

                quantityInput.value = quantity;

                updateTotal();
            }

        });

    }


    // Первоначальный расчёт
    updateTotal();



    // =====================================================
    // ТИП ЖИТЛА
    // =====================================================

    const propertyType =
        document.getElementById("propertyType");

    const apartmentField =
        document.getElementById("apartmentField");

    const entranceField =
        document.getElementById("entranceField");

    const floorField =
        document.getElementById("floorField");

    const apartment =
        document.getElementById("apartment");

    const entrance =
        document.getElementById("entrance");

    const floor =
        document.getElementById("floor");


    // =====================================================
    // ПОКАЗ / СКРЫТИЕ ПОЛЕЙ
    // =====================================================

    function updatePropertyFields() {

        if (!propertyType) {
            return;
        }

        const isHouse =
            propertyType.value === "Приватний будинок";


        // =================================================
        // ПРИВАТНИЙ БУДИНОК
        // =================================================

        if (isHouse) {

            if (apartmentField) {
                apartmentField.style.display = "none";
            }

            if (entranceField) {
                entranceField.style.display = "none";
            }

            if (floorField) {
                floorField.style.display = "none";
            }


            // Очищаем значения

            if (apartment) {
                apartment.value = "";
                clearFieldError(apartment);
            }

            if (entrance) {
                entrance.value = "";
                clearFieldError(entrance);
            }

            if (floor) {
                floor.value = "";
                clearFieldError(floor);
            }

        }


        // =================================================
        // КВАРТИРА
        // =================================================

        else {

            if (apartmentField) {
                apartmentField.style.display = "";
            }

            if (entranceField) {
                entranceField.style.display = "";
            }

            if (floorField) {
                floorField.style.display = "";
            }

        }

    }



    // =====================================================
    // ПОКАЗ ОШИБКИ ПОД ПОЛЕМ
    // =====================================================

    function showFieldError(field, message) {

        if (!field) {
            return;
        }

        const formGroup =
            field.closest(".form-group");

        if (!formGroup) {
            return;
        }

        const error =
            formGroup.querySelector(".field-error");


        if (error) {

            error.textContent = message;

            error.style.display = "block";
        }


        // Красная рамка

        field.classList.add("input-error");
    }



    // =====================================================
    // УДАЛЕНИЕ ОШИБКИ
    // =====================================================

    function clearFieldError(field) {

        if (!field) {
            return;
        }

        const formGroup =
            field.closest(".form-group");

        if (!formGroup) {
            return;
        }

        const error =
            formGroup.querySelector(".field-error");


        if (error) {

            error.textContent = "";

            error.style.display = "none";
        }


        // Убираем красную рамку

        field.classList.remove("input-error");
    }



    // =====================================================
    // СМЕНА ТИПА ЖИТЛА
    // =====================================================

    if (propertyType) {

        propertyType.addEventListener(
            "change",
            function () {

                updatePropertyFields();

            }
        );

    }


    // Первоначальное состояние
    updatePropertyFields();



    // =====================================================
    // ФОРМА
    // =====================================================

    const orderForm =
        document.getElementById("orderForm");


    if (orderForm) {

        orderForm.addEventListener(
            "submit",
            function (event) {

                // =========================================
                // ПОЛЯ
                // =========================================

                const name =
                    document.getElementById("name");

                const phone =
                    document.getElementById("phone");

                const city =
                    document.getElementById("city");

                const street =
                    document.getElementById("street");

                const house =
                    document.getElementById("house");


                // =========================================
                // ОЧИЩАЕМ СТАРЫЕ ОШИБКИ
                // =========================================

                clearFieldError(name);
                clearFieldError(phone);
                clearFieldError(city);
                clearFieldError(street);
                clearFieldError(house);
                clearFieldError(apartment);
                clearFieldError(entrance);
                clearFieldError(floor);



                // =========================================
                // ІМ'Я
                // =========================================

                if (
                    name &&
                    name.value.trim() === ""
                ) {

                    event.preventDefault();

                    showFieldError(
                        name,
                        "Вкажіть ваше ім’я"
                    );

                    name.focus();

                    return;
                }



                // =========================================
                // ТЕЛЕФОН
                // =========================================

                if (
                    phone &&
                    phone.value.trim() === ""
                ) {

                    event.preventDefault();

                    showFieldError(
                        phone,
                        "Вкажіть номер телефону"
                    );

                    phone.focus();

                    return;
                }



                // =========================================
                // НАСЕЛЕНИЙ ПУНКТ
                // =========================================

                if (
                    city &&
                    city.value.trim() === ""
                ) {

                    event.preventDefault();

                    showFieldError(
                        city,
                        "Вкажіть населений пункт"
                    );

                    city.focus();

                    return;
                }



                // =========================================
                // ВУЛИЦЯ
                // =========================================

                if (
                    street &&
                    street.value.trim() === ""
                ) {

                    event.preventDefault();

                    showFieldError(
                        street,
                        "Вкажіть вулицю"
                    );

                    street.focus();

                    return;
                }



                // =========================================
                // БУДИНОК
                // =========================================

                if (
                    house &&
                    house.value.trim() === ""
                ) {

                    event.preventDefault();

                    showFieldError(
                        house,
                        "Вкажіть номер будинку"
                    );

                    house.focus();

                    return;
                }



                // =========================================
                // КВАРТИРА
                // =========================================

                if (
                    propertyType &&
                    propertyType.value === "Квартира"
                ) {


                    // -------------------------------------
                    // № КВАРТИРИ
                    // -------------------------------------

                    if (
                        apartment &&
                        apartment.value.trim() === ""
                    ) {

                        event.preventDefault();

                        showFieldError(
                            apartment,
                            "Вкажіть номер квартири"
                        );

                        apartment.focus();

                        return;
                    }



                    // -------------------------------------
                    // ПІД'ЇЗД
                    // -------------------------------------

                    if (
                        entrance &&
                        entrance.value === ""
                    ) {

                        event.preventDefault();

                        showFieldError(
                            entrance,
                            "Оберіть під'їзд"
                        );

                        entrance.focus();

                        return;
                    }



                    // -------------------------------------
                    // ПОВЕРХ
                    // -------------------------------------

                    if (
                        floor &&
                        floor.value === ""
                    ) {

                        event.preventDefault();

                        showFieldError(
                            floor,
                            "Оберіть поверх"
                        );

                        floor.focus();

                        return;
                    }

                }



                // =========================================
                // КІЛЬКІСТЬ
                // =========================================

                let quantity =
                    parseInt(
                        quantityInput.value,
                        10
                    );


                if (
                    isNaN(quantity) ||
                    quantity < minQuantity
                ) {

                    event.preventDefault();

                    quantityInput.value =
                        minQuantity;

                    updateTotal();

                    return;
                }


                if (
                    quantity > maxQuantity
                ) {

                    event.preventDefault();

                    quantityInput.value =
                        maxQuantity;

                    updateTotal();

                    return;
                }

            }
        );

    }



    // =====================================================
    // ОЧИЩЕННЯ ПОМИЛКИ ПРИ ВВОДІ
    // =====================================================

    const textFields = [
        document.getElementById("name"),
        document.getElementById("phone"),
        document.getElementById("city"),
        document.getElementById("street"),
        document.getElementById("house"),
        apartment
    ];


    textFields.forEach(function (field) {

        if (!field) {
            return;
        }


        field.addEventListener(
            "input",
            function () {

                if (
                    field.value.trim() !== ""
                ) {

                    clearFieldError(field);

                }

            }
        );

    });



    // =====================================================
    // ОЧИЩЕННЯ ПОМИЛКИ ПІД'ЇЗДУ
    // =====================================================

    if (entrance) {

        entrance.addEventListener(
            "change",
            function () {

                if (
                    entrance.value !== ""
                ) {

                    clearFieldError(entrance);

                }

            }
        );

    }



    // =====================================================
    // ОЧИЩЕННЯ ПОМИЛКИ ПОВЕРХУ
    // =====================================================

    if (floor) {

        floor.addEventListener(
            "change",
            function () {

                if (
                    floor.value !== ""
                ) {

                    clearFieldError(floor);

                }

            }
        );

    }

});