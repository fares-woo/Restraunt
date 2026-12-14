const menu = document.getElementById("menu");

menu.innerHTML = `
    <div class="menu-grid"></div>
`;

const grid = menu.querySelector(".menu-grid");

const foods = [
    {
        id: 1,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 2,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 3,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 4,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 5,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 6,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 7,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 8,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 9,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 10,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 11,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 12,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 13,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 14,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 15,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 16,
        title: "Category",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
];

foods.forEach((food) => {
    const article = document.createElement("article");
    article.className = "menu-card";

    const image = document.createElement("img");
    image.className = "menu-image";
    image.src = "../../assets/burger.jpg";
    image.alt = `${food.title} preview`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "menu-content";

    const title = document.createElement("h2");
    title.className = "menu-title";
    title.textContent = food.title;

    const description = document.createElement("p");
    description.className = "menu-description";
    description.textContent = food.description;

    const orderButton = document.createElement("button");
    orderButton.className = "order-button";
    orderButton.type = "button";
    orderButton.textContent = "Order Now";
    orderButton.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("cart:add", { detail: food }));
    });

    content.append(title, description, orderButton);
    article.append(image, content);
    grid.appendChild(article);
});