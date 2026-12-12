const form = document.getElementById("form");

form.hidden = true;

form.innerHTML = `
    <input class="search"
    type="search"
    name="search"
    placeholder="Search..."
    aria-label="Search"
    autocomplete="off" />
    <button class="btn" type="button" aria-label="Close">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
    </button>
`;

const btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
    form.classList.remove("is-open");
});

form.addEventListener("transitionend", (event) => {
    if (event.target === form && event.propertyName === "transform" && !form.classList.contains("is-open")) {
        form.hidden = true;
    }
});