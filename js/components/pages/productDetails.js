export function renderProductDetails(product) {
    return `
        <section class="product-details container">
            <div class="details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="details-content">
                <p class="hero-label">${product.category}</p>
                <h2 class="section-title">${product.name}</h2>
                <p class="details-price">₹${product.price}</p>

                <p class="details-description">
                    Discover comfort, quality and timeless style
                    with this carefully selected fashion piece.
                </p>

                <button class="primary-button add-to-cart-button"
    data-product-id="${product.id}">
    Add to Bag
</button>
            </div>
        </section>
    `;
}