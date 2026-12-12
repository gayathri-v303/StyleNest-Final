export function renderHome() {
    return `
        <section class="hero">
            <div class="container hero-container">

                <div class="hero-content">
                    <p class="hero-label">THE NEW SEASON COLLECTION</p>

                    <h1>
                        Fashion that<br>
                        feels like <span>you.</span>
                    </h1>

                    <p class="hero-description">
                        Discover timeless styles and modern essentials
                        designed to make every moment special.
                    </p>

                    <a href="#products" class="primary-button">
                        Explore Collection
                    </a>
                </div>

                <div class="hero-image">
                <img
    src="assets/images/hero.webp"
    srcset="
        assets/images/hero-mobile.webp 400w,
        assets/images/hero.webp 900w
    "
    sizes="(max-width: 768px) 100vw, 50vw"
    alt="Model wearing an elegant fashion outfit"
    loading="eager"
    fetchpriority="high"
    decoding="async"
>
                </div>

            </div>
        </section>

        <section class="categories container">
            <p class="hero-label">EXPLORE STYLE</p>
            <h2 class="section-title">Find Your Style</h2>

            <div class="category-grid">
                <div class="category-card">
                    <h3>Women's Wear</h3>
                    <p>Elegant everyday fashion</p>
                </div>

                <div class="category-card">
                    <h3>Men's Wear</h3>
                    <p>Modern wardrobe essentials</p>
                </div>

                <div class="category-card">
                    <h3>Accessories</h3>
                    <p>Complete your look</p>
                </div>
            </div>
        </section>
        <section class="about-section container" id="about">
            <div class="about-content">
                <p class="hero-label">OUR STORY</p>
                <h2 class="section-title">
                    Style is a way to say who you are.
                </h2>
                <p>
                    At StyleNest, we believe fashion should feel
                    comfortable, confident and uniquely yours.
                    Explore thoughtfully selected styles for
                    every moment.
                </p>
            </div>
        </section>
    `;
}
export function renderAbout() {
    return `
        <section class="about-section container" id="about">
            <div class="about-content">
                <p class="hero-label">OUR STORY</p>
                <h2 class="section-title">
                    Style is a way to say who you are.
                </h2>
                <p>
                    At StyleNest, we believe fashion should feel
                    comfortable, confident and uniquely yours.
                    Explore thoughtfully selected styles for
                    every moment.
                </p>
            </div>
        </section>
    `;
}