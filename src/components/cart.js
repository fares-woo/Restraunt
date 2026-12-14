const cart = document.getElementById("cart");

cart.innerHTML = `
    <button class="cart-overlay" type="button" aria-label="Close shopping cart"></button>
    <aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" inert>
        <div class="cart-header">
            <h2 id="cart-title">Your Cart</h2>
            <button class="cart-close" type="button" aria-label="Close shopping cart">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
        </div>
        <div class="cart-content">
            <p class="cart-empty">Your cart is empty.</p>
        </div>
    </aside>
`;

const panel = cart.querySelector(".cart-panel");
const content = cart.querySelector(".cart-content");
const cartButton = document.querySelector(".header-actions .cart");
const closeButtons = cart.querySelectorAll(".cart-overlay, .cart-close");
const storageKey = "restaurant-cart";

const getItems = () => {
    const items = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(items) ? items : [];
};

const renderItems = () => {
    const items = getItems();
    content.replaceChildren();

    if (items.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "cart-empty";
        emptyMessage.textContent = "Your cart is empty.";
        content.appendChild(emptyMessage);
        return;
    }

    const list = document.createElement("ul");
    list.className = "cart-items";

    items.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.className = "cart-item";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        const quantity = document.createElement("span");
        quantity.className = "cart-item-quantity";
        quantity.textContent = `Quantity: ${item.quantity}`;

        const removeButton = document.createElement("button");
        removeButton.className = "cart-item-remove";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove ${item.title} from cart`);
        removeButton.addEventListener("click", () => {
            const remainingItems = getItems().filter((cartItem) => cartItem.id !== item.id);
            localStorage.setItem(storageKey, JSON.stringify(remainingItems));
            renderItems();
        });

        listItem.append(title, description, quantity, removeButton);
        list.appendChild(listItem);
    });

    content.appendChild(list);
};

const openCart = () => {
    cart.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    panel.inert = false;
    cartButton.setAttribute("aria-expanded", "true");
    cart.querySelector(".cart-close").focus();
};

const closeCart = () => {
    cart.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    cartButton.setAttribute("aria-expanded", "false");
    cartButton.focus();
};

cartButton.setAttribute("aria-controls", "cart");
cartButton.setAttribute("aria-expanded", "false");
cartButton.addEventListener("click", openCart);

window.addEventListener("cart:add", (event) => {
    const items = getItems();
    const existingItem = items.find((item) => item.id === event.detail.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        items.push({ ...event.detail, quantity: 1 });
    }

    localStorage.setItem(storageKey, JSON.stringify(items));
    renderItems();
    openCart();
});

window.addEventListener("storage", (event) => {
    if (event.key === storageKey) {
        renderItems();
    }
});

renderItems();

closeButtons.forEach((button) => {
    button.addEventListener("click", closeCart);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cart.classList.contains("is-open")) {
        closeCart();
    }
});