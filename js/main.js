import { renderHeader } from "./components/header.js";
import { renderHome, renderAbout } from "./components/pages/home.js";
import { renderProducts, products } from "./components/pages/product.js";
import { addToCart, renderCart, removeFromCart } from "./components/pages/cart.js";
import { renderProductDetails } from "./components/pages/productDetails.js";

const header = document.getElementById("header");
const pageContent = document.getElementById("page-content");

header.innerHTML = renderHeader();

function renderMainPage() {
    pageContent.innerHTML =
        renderHome() +
        renderProducts() +
        renderCart();
}

function renderCurrentPage() {
    const currentPage = window.location.hash;

    if (currentPage === "#home" || currentPage === "") {
        renderMainPage();
    } else if (currentPage === "#products") {
        pageContent.innerHTML = renderProducts() + renderCart();
    } else if (currentPage === "#about") {
        pageContent.innerHTML = renderAbout();
    } else if (currentPage === "#cart") {
        pageContent.innerHTML = renderCart();
    } else {
        renderMainPage();
    }
}

renderCurrentPage();

window.addEventListener("hashchange", renderCurrentPage);

pageContent.addEventListener("click", (event) => {
    const detailsButton = event.target.closest(".view-details-button");
    const cartButton = event.target.closest(".add-to-cart-button");
    const removeButton = event.target.closest(".remove-cart-item");

    if (detailsButton) {
        const productId = Number(detailsButton.dataset.productId);
        const product = products.find(item => item.id === productId);

        if (product) {
            pageContent.innerHTML = `
                <button id="back-to-products" class="primary-button">
                    Back to Collection
                </button>
                ${renderProductDetails(product)}
            `;
        }
    }

    if (cartButton) {
        const productId = Number(cartButton.dataset.productId);
        addToCart(productId);
        cartButton.textContent = "Added to Bag ✓";
    }

    if (removeButton) {
        const index = Number(removeButton.dataset.index);
        removeFromCart(index);
    }

    if (event.target.id === "back-to-products") {
        window.location.hash = "#products";
    }
});

document.getElementById("footer").innerHTML = `
    <footer class="site-footer">
        <div class="container footer-content">
            <div>
                <h2>Style<span>Nest.</span></h2>
                <p>Discover your style. Express yourself.</p>
            </div>
            <div class="footer-links">
                <a href="#home">Home</a>
                <a href="#products">Shop</a>
                <a href="#cart">Shopping Bag</a>
            </div>
        </div>
        <p class="copyright">
            © 2026 StyleNest. All rights reserved.
        </p>
    </footer>
`;