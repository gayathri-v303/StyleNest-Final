import { renderProductCard } from "../productCard.js";

export const products = [
    {
        id: 1,
        name: "Classic Beige Blazer",
        category: "Women's Wear",
        price: 2499,
        image: "assets/images/blazer.webp"
    },
    {
        id: 2,
        name: "Casual White Shirt",
        category: "Men's Wear",
        price: 1299,
        image: "assets/images/shirt.webp"
    },
    {
        id: 3,
        name: "Elegant Summer Dress",
        category: "Women's Wear",
        price: 1899,
        image: "assets/images/dress.webp"
    },
    {
        id: 4,
        name: "Minimal Leather Bag",
        category: "Accessories",
        price: 1599,
        image: "assets/images/bag.webp"
    }
];

export function renderProducts() {
    return `
        <section class="products-section container" id="products">
            <p class="hero-label">CURATED FOR YOU</p>
            <h2 class="section-title">Our Collection</h2>
            <p class="products-description">
                Discover pieces that bring comfort and style together.
            </p>

            <div class="product-grid">
                ${products.map(product => renderProductCard(product)).join("")}
            </div>
        </section>
    `;
}