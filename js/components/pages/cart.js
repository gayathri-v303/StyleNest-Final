import { products } from "./product.js";

let cart = [];

export function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (product) {
        cart.push(product);
    }

    updateCart();
}

export function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartMessage = document.querySelector(".cart-message");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (cartMessage) {
        cartMessage.textContent = cart.length === 0
            ? "Your bag is empty."
            : cart.length + " item(s) added to your bag.";
    }

    const cartItems = document.getElementById("cart-items");

    if (cartItems) {
        cartItems.innerHTML = cart.map((product, index) => `
            <div class="cart-item">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button class="remove-cart-item"
                    data-index="${index}">
                    Remove
                </button>
            </div>
        `).join("");
    }
}

export function renderCart() {
    return `
        <section class="cart-section" id="cart">
            <div class="container">
                <h2>Shopping Bag</h2>
                <p class="cart-message">Your bag is empty.</p>
                <div id="cart-items"></div>
            </div>
        </section>
    `;
}
