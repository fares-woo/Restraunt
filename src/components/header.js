const header = document.getElementById("header");
const isNestedPage = window.location.pathname.includes("/src/pages/");
const homeHref = isNestedPage ? "../../../index.html" : "index.html";

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

header.innerHTML = `
    <a href="${homeHref}" class="logo">Logo</a>
    <ul id="navList"></ul>
    <div class="header-actions">
        <button class="search" type="button" aria-label="Search">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        </button>
        <button class="cart" type="button" aria-label="Shopping cart" aria-controls="cart" aria-expanded="false">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
        </button>
        <button class="nav-toggle" type="button" aria-label="Open navigation" aria-controls="navList" aria-expanded="false">
            <i class="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
    </div>
`;

const navToggle = header.querySelector(".nav-toggle");
const setNavOpen = (isOpen) => {
    header.classList.toggle("nav-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
};

navToggle.addEventListener("click", () => {
    setNavOpen(!header.classList.contains("nav-open"));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setNavOpen(false);
        navToggle.focus();
    }
});

const list = ["home", "menu", "about", "contact"];
const currentPage = isNestedPage
    ? window.location.pathname.split("/").slice(-2, -1)[0]
    : "home";

list.forEach((item) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = item === "home"
        ? homeHref
        : isNestedPage
            ? `../${item}/${item}.html`
            : `src/pages/${item}/${item}.html`;
    link.textContent = item.charAt(0).toUpperCase() + item.slice(1);
    if (item === currentPage) {
        link.classList.add("active");
    }
    li.appendChild(link);
    document.getElementById("navList").appendChild(li);
    link.addEventListener("click", () => setNavOpen(false));
});

const search = document.querySelector(".search");
search.addEventListener("click", () => {
    const form = document.getElementById("form");
    form.hidden = false;
    requestAnimationFrame(() => form.classList.add("is-open"));
});