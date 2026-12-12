export function renderProductCard(product) {
    const mobileImage = product.image.replace(".webp", "-mobile.webp");

    return `
        <article class="product-card">
            <div class="product-image">
                <img
                    src="${product.image}"
                    srcset="
                        ${mobileImage} 400w,
                        ${product.image} 800w
                    "
                    sizes="(max-width: 480px) 92vw, (max-width: 900px) 45vw, 25vw"
                    alt="${product.name}"
                    loading="lazy"
                    decoding="async"
                >
            </div>

            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-price">₹${product.price}</p>

                <button class="view-details-button"
                    data-product-id="${product.id}">
                    View Details
                </button>

                <button class="add-to-cart-button"
                    data-product-id="${product.id}">
                    Add to Bag
                </button>
            </div>
        </article>
    `;
}