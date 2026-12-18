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

function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}

function changeQuantity(index, amount) {
    cartItems[index].quantity = (cartItems[index].quantity || 1) + amount;

    if (cartItems[index].quantity < 1) {
        cartItems.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeItem(index) {
    cartItems.splice(index, 1);
    saveCart();
    displayCart();
}

function displayCart() {

    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    cartContainer.innerHTML = "";

    let total = 0;

    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
                <a href="shop.html" class="continue-shopping">Browse Products</a>
            </div>
        `;
        totalElement.textContent = "0.00";
        return;
    }

    cartItems.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>GH₵ ${item.price.toFixed(2)} each</p>
                </div>
                <div class="quantity-control" aria-label="Quantity for ${item.name}">
                    <button type="button" onclick="changeQuantity(${index}, -1)" aria-label="Decrease quantity">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="changeQuantity(${index}, 1)" aria-label="Increase quantity">+</button>
                </div>
                <strong>GH₵ ${subtotal.toFixed(2)}</strong>
                <button type="button" class="remove-item" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalElement.textContent = total.toFixed(2);
}

displayCart();