const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

header.innerHTML = `
    <a href="index.html" class="logo">Logo</a>
    <ul id="navList"></ul>
    <div class="header-actions">
        <button class="search" type="button" aria-label="Search">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        </button>
        <button class="cart" type="button" aria-label="Shopping cart" aria-controls="cart" aria-expanded="false">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
        </button>
    </div>
`;

const list = ["home", "menu", "about", "contact"];

list.forEach((item) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = `${item}.html`;
    link.textContent = item.charAt(0).toUpperCase() + item.slice(1);
    if (item === "home") {
        link.href = "index.html";
        link.classList.add("active");
    } else if (window.location.pathname.includes(item)) {
        link.classList.add("active");
        document.getElementById("navList").querySelector('a[href="index.html"]').classList.remove("active");
    }
    li.appendChild(link);
    document.getElementById("navList").appendChild(li);
});

const search = document.querySelector(".search");
search.addEventListener("click", () => {
    const form = document.getElementById("form");
    form.hidden = false;
    requestAnimationFrame(() => form.classList.add("is-open"));
});