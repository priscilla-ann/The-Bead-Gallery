const CART_STORAGE_KEY = "beadGalleryCart";

let cartItems = [];

try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (Array.isArray(savedCart)) {
        cartItems = savedCart;
    }
} catch (error) {
    console.warn("Could not load the saved cart.", error);
}

function getCartCount() {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
}

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
        console.warn("Could not save the cart.", error);
    }
}

function updateCartDisplay() {
    const cartCount = getCartCount();
    const countElement = document.getElementById("cart-count");
    window.cartCount = cartCount;

    if (countElement) {
        countElement.textContent = cartCount;
    }
}

function addToCart(productName, productPrice) {
    const existingItem = cartItems.find((item) => item.name === productName);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cartItems.push({
            name: productName,
            price: Number(productPrice) || 0,
            quantity: 1
        });
    }

    saveCart();
    updateCartDisplay();

    const status = document.getElementById("cart-status");
    if (status) {
        status.textContent = `${productName} was added to your cart.`;
    }

    console.log("Items in cart:", getCartCount());
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        addToCart(button.dataset.name, button.dataset.price);

        const originalText = button.textContent;
        button.textContent = "Added!";
        button.disabled = true;

        window.setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 900);
    });
});

updateCartDisplay();