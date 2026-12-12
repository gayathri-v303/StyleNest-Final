export function renderHeader() {
    return `
        <nav class="navbar">
            <div class="container nav-container">

                <a href="#home" class="logo">
                    Style<span>Nest.</span>
                </a>

                <ul class="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#products">Shop</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#cart">Bag</a></li>
                </ul>

                <div class="nav-actions">
                    <a href="#cart" class="cart-link">
                        Bag <span id="cart-count">0</span>
                    </a>
                </div>

            </div>
        </nav>
    `;
}