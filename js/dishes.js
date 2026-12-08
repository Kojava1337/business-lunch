/* exported dishes */

const dishes = [
    {
        keyword: "gazpacho",
        name: "Гаспачо",
        price: 195,
        category: "soup",
        kind: "veg",
        count: "350 г",
        image: "images/menu/soups/gazpacho.jpg",
        alt: "Томатный суп гаспачо"
    },
    {
        keyword: "mushroom_soup",
        name: "Грибной суп-пюре",
        price: 185,
        category: "soup",
        kind: "veg",
        count: "330 г",
        image: "images/menu/soups/mushroom_soup.jpg",
        alt: "Грибной суп-пюре с ломтиками шампиньонов"
    },
    {
        keyword: "norwegian_soup",
        name: "Норвежский суп",
        price: 270,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "images/menu/soups/norwegian_soup.jpg",
        alt: "Сливочный суп с кусочками рыбы и зеленью"
    },
    {
        keyword: "tom_yum",
        name: "Том ям с морепродуктами",
        price: 390,
        category: "soup",
        kind: "fish",
        count: "350 г",
        image: "images/menu/soups/tomyum.jpg",
        alt: "Острый суп с морепродуктами и зеленью"
    },
    {
        keyword: "chicken_soup",
        name: "Куриный суп с лапшой",
        price: 220,
        category: "soup",
        kind: "meat",
        count: "350 г",
        image: "images/menu/soups/chicken.jpg",
        alt: "Куриный суп с лапшой и кусочками курицы"
    },
    {
        keyword: "ramen",
        name: "Рамен с мясом",
        price: 330,
        category: "soup",
        kind: "meat",
        count: "350 г",
        image: "images/menu/soups/ramen.jpg",
        alt: "Рамен с лапшой, мясом, яйцом и зеленью"
    },
    {
        keyword: "fried_potatoes_with_mushrooms",
        name: "Жареная картошка с грибами",
        price: 150,
        category: "main_course",
        kind: "veg",
        count: "250 г",
        image: "images/menu/main_course/friedpotatoeswithmushrooms1.jpg",
        alt: "Поджаренные кружочки картофеля с грибами"
    },
    {
        keyword: "lasagna",
        name: "Лазанья",
        price: 385,
        category: "main_course",
        kind: "meat",
        count: "310 г",
        image: "images/menu/main_course/lasagna.jpg",
        alt: "Кусок лазаньи с запечённым сыром и базиликом"
    },
    {
        keyword: "chicken_cutlets_with_mashed_potatoes",
        name: "Котлеты из курицы с картофельным пюре",
        price: 225,
        category: "main_course",
        kind: "meat",
        count: "280 г",
        image: "images/menu/main_course/chickencutletsandmashedpotatoes.jpg",
        alt: "Три куриные котлеты на картофельном пюре"
    },
    {
        keyword: "shrimp_pasta",
        name: "Паста с креветками",
        price: 340,
        category: "main_course",
        kind: "fish",
        count: "300 г",
        image: "images/menu/main_course/shrimppasta.jpg",
        alt: "Паста с креветками в томатном соусе"
    },
    {
        keyword: "fish_with_rice",
        name: "Рыбная котлета с рисом",
        price: 320,
        category: "main_course",
        kind: "fish",
        count: "280 г",
        image: "images/menu/main_course/fishrice.jpg",
        alt: "Рыбная котлета с рисом и зелёной фасолью"
    },
    {
        keyword: "margherita_pizza",
        name: "Пицца Маргарита",
        price: 350,
        category: "main_course",
        kind: "veg",
        count: "300 г",
        image: "images/menu/main_course/pizza.jpg",
        alt: "Пицца с помидорами, сыром и базиликом"
    },
    {
        keyword: "tuna_salad",
        name: "Салат с тунцом",
        price: 320,
        category: "salad",
        kind: "fish",
        count: "220 г",
        image: "images/menu/salads_starters/tunasalad.jpg",
        alt: "Салат с кусочками тунца, помидорами и зеленью"
    },
    {
        keyword: "chicken_caesar",
        name: "Цезарь с курицей",
        price: 290,
        category: "salad",
        kind: "meat",
        count: "220 г",
        image: "images/menu/salads_starters/caesar.jpg",
        alt: "Салат с курицей, сухариками, сыром и помидорами"
    },
    {
        keyword: "caprese",
        name: "Капрезе",
        price: 250,
        category: "salad",
        kind: "veg",
        count: "200 г",
        image: "images/menu/salads_starters/caprese.jpg",
        alt: "Ломтики помидоров и моцареллы с базиликом"
    },
    {
        keyword: "vegetable_salad_with_egg",
        name: "Овощной салат с яйцом",
        price: 230,
        category: "salad",
        kind: "veg",
        count: "200 г",
        image: "images/menu/salads_starters/saladwithegg.jpg",
        alt: "Салат из овощей и зелени с жареным яйцом"
    },
    {
        keyword: "fries_with_ketchup",
        name: "Картофель фри с кетчупом",
        price: 170,
        category: "salad",
        kind: "veg",
        count: "150 г",
        image: "images/menu/salads_starters/frenchfries2.jpg",
        alt: "Картофель фри с красным соусом"
    },
    {
        keyword: "fries_with_cheese_sauce",
        name: "Картофель фри с сырным соусом",
        price: 190,
        category: "salad",
        kind: "veg",
        count: "150 г",
        image: "images/menu/salads_starters/frenchfries1.jpg",
        alt: "Картофель фри со светлым соусом"
    },
    {
        keyword: "orange_juice",
        name: "Апельсиновый сок",
        price: 120,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/menu/beverages/orangejuice.jpg",
        alt: "Стакан апельсинового сока с долькой апельсина"
    },
    {
        keyword: "apple_juice",
        name: "Яблочный сок",
        price: 90,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/menu/beverages/applejuice.jpg",
        alt: "Стакан яблочного сока рядом с красным яблоком"
    },
    {
        keyword: "carrot_juice",
        name: "Морковный сок",
        price: 110,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/menu/beverages/carrotjuice.jpg",
        alt: "Стакан морковного сока со свежей морковью"
    },
    {
        keyword: "green_tea",
        name: "Зелёный чай",
        price: 90,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "images/menu/beverages/greentea.jpg",
        alt: "Чашка зелёного чая"
    },
    {
        keyword: "black_tea",
        name: "Чёрный чай",
        price: 90,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "images/menu/beverages/tea.jpg",
        alt: "Чашка чёрного чая на блюдце"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 180,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "images/menu/beverages/cappuccino.jpg",
        alt: "Чашка капучино с узором на молочной пене"
    },
    {
        keyword: "chocolate_cake",
        name: "Шоколадный торт",
        price: 240,
        category: "dessert",
        kind: "small",
        count: "100 г",
        image: "images/menu/desserts/chocolatecake.jpg",
        alt: "Кусочек шоколадного торта с кремом"
    },
    {
        keyword: "classic_cheesecake",
        name: "Классический чизкейк",
        price: 230,
        category: "dessert",
        kind: "small",
        count: "100 г",
        image: "images/menu/desserts/checheesecake.jpg",
        alt: "Кусочек чизкейка на тарелке"
    },
    {
        keyword: "chocolate_cheesecake",
        name: "Шоколадный чизкейк",
        price: 250,
        category: "dessert",
        kind: "small",
        count: "100 г",
        image: "images/menu/desserts/chocolatecheesecake.jpg",
        alt: "Кусочек шоколадного чизкейка со сливками"
    },
    {
        keyword: "baklava",
        name: "Пахлава",
        price: 280,
        category: "dessert",
        kind: "medium",
        count: "200 г",
        image: "images/menu/desserts/baklava.jpg",
        alt: "Кусочки слоёной пахлавы с орехами"
    },
    {
        keyword: "donuts_three",
        name: "Пончики, 3 штуки",
        price: 300,
        category: "dessert",
        kind: "medium",
        count: "200 г",
        image: "images/menu/desserts/donuts2.jpg",
        alt: "Три пончика с разноцветной глазурью"
    },
    {
        keyword: "donuts_six",
        name: "Пончики, 6 штук",
        price: 550,
        category: "dessert",
        kind: "large",
        count: "400 г",
        image: "images/menu/desserts/donuts.jpg",
        alt: "Коробка с шестью пончиками в глазури"
    }
];