const categories = document.getElementById("categories");

categories.innerHTML = `
    <div class="grid"></div>
`;

const grid = document.querySelector(".grid");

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
    }
];

foods.forEach((food) => {
    const article = document.createElement("article");
    article.className = "card";

    const image = document.createElement("img");
    image.className = "image";
    image.src = "src/assets/burger.jpg";
    image.alt = `${food.title} Category preview`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "content";

    const title = document.createElement("h2");
    title.className = "title";
    title.textContent = food.title;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = food.description;

    const orderButton = document.createElement("a");
    orderButton.className = "order-button";
    orderButton.href = "src/pages/menu/menu.html";
    orderButton.textContent = "Explore Menu";

    content.append(title, description, orderButton);
    article.append(image, content);
    grid.appendChild(article);
});