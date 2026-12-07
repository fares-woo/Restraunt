const filter = document.getElementById("filter");

const filters = ["All", "Categories"];

filter.innerHTML = filters.map((label, index) => `
        <button class="filterItem ${index === 0 ? "active" : ""}" type="button" data-view="${label.toLowerCase()}">
            ${label}
        </button>
    `).join("");

filter.addEventListener("click", (event) => {
    const selectedFilter = event.target.closest(".filterItem");
    if (!selectedFilter) return;
    
    filter.querySelectorAll(".filterItem").forEach((item) => {
        item.classList.toggle("active", item === selectedFilter);
    });
});