const dishGrids = {
    soup: document.querySelector("#soups .dish-grid"),
    main_course: document.querySelector("#main-courses .dish-grid"),
    salad: document.querySelector("#salads .dish-grid"),
    drink: document.querySelector("#drinks .dish-grid"),
    dessert: document.querySelector("#desserts .dish-grid")
};

dishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));

dishes.forEach((dish) => {
    const card = document.createElement("div");

    card.classList.add("dish-card");
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;

    card.innerHTML = `
        <img src="${dish.image}" alt="${dish.alt}">
        <p class="dish-price">${dish.price} ₽</p>
        <p class="dish-name">${dish.name}</p>
        <p class="dish-portion">${dish.count}</p>
        <button type="button">Добавить</button>
    `;

    dishGrids[dish.category].append(card);
});

const selectedDishes = {
    soup: null,
    main_course: null,
    salad: null,
    drink: null,
    dessert: null
};

const orderLabels = {
    soup: document.querySelector("#selected-soup"),
    main_course: document.querySelector("#selected-main-course"),
    salad: document.querySelector("#selected-salad"),
    drink: document.querySelector("#selected-drink"),
    dessert: document.querySelector("#selected-dessert")
};

const emptyOrder = document.querySelector("#empty-order");
const orderItems = document.querySelector("#order-items");
const totalPrice = document.querySelector("#total-price");

function updateTotalPrice() {
    let total = 0;

    Object.values(selectedDishes).forEach((dish) => {
        if (dish !== null) {
            total += dish.price;
        }
    });

    totalPrice.textContent = `${total} ₽`;
}

document.querySelectorAll(".dish-card").forEach((card) => {
    const button = card.querySelector("button");

    button.addEventListener("click", () => {
        const dish = dishes.find((item) => {
            return item.keyword === card.dataset.dish;
        });

        selectedDishes[dish.category] = dish;

        orderLabels[dish.category].textContent =
            `${dish.name} — ${dish.price} ₽`;

        document.querySelector(`#${dish.category}`).value = dish.keyword;

        emptyOrder.hidden = true;
        orderItems.hidden = false;

        dishGrids[dish.category].querySelectorAll(".dish-card").forEach((item) => {
            item.classList.remove("selected");
            item.querySelector("button").textContent = "Добавить";
        });

        card.classList.add("selected");
        button.textContent = "Добавлено";
        updateTotalPrice();
    });
});

const orderForm = document.querySelector(".order-section form");

orderForm.addEventListener("reset", () => {
    Object.keys(selectedDishes).forEach((category) => {
        selectedDishes[category] = null;

        document.querySelector(`#${category}`).value = "";

        orderLabels[category].textContent =
            category === "drink"
                ? "Напиток не выбран"
                : "Блюдо не выбрано";
    });

    document.querySelectorAll(".dish-card.selected").forEach((card) => {
        card.classList.remove("selected");
        card.querySelector("button").textContent = "Добавить";
    });

    emptyOrder.hidden = false;
    orderItems.hidden = true;
    updateTotalPrice();
});

document.querySelectorAll(".dish-filters").forEach((filters) => {
    const section = filters.closest("section");
    const buttons = filters.querySelectorAll("button");

    buttons.forEach((button) => {
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            const shouldActivate = !button.classList.contains("active");

            buttons.forEach((item) => {
                const isSelected = item === button && shouldActivate;

                item.classList.toggle("active", isSelected);
                item.setAttribute("aria-pressed", String(isSelected));
            });

            section.querySelectorAll(".dish-card").forEach((card) => {
                card.hidden = shouldActivate
                    && card.dataset.kind !== button.dataset.kind;
            });
        });
    });
});
