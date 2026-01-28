// LOAD CART & ORDERS
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

/* ADD TO CART */
function addToCart(name, price) {
    let item = cart.find(p => p.name === name);

    if (item) {
        item.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to cart ✅");
}

/* UPDATE CART COUNT */
function updateCartCount() {
    let count = cart.reduce((sum, i) => sum + i.qty, 0);
    let badge = document.getElementById("cart-count");
    if (badge) badge.innerText = count;
}

/* DISPLAY CART */
function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let totalPrice = document.getElementById("total-price");
    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        total += itemTotal;

        cartItems.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <button class="btn btn-sm btn-secondary"
                            onclick="decreaseQty(${index})">−</button>
                    <span class="mx-2">${item.qty}</span>
                    <button class="btn btn-sm btn-secondary"
                            onclick="increaseQty(${index})">+</button>
                </td>
                <td>₹${itemTotal}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="removeItem(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    totalPrice.innerText = "₹" + total;
}

/* INCREASE QTY */
function increaseQty(index) {
    cart[index].qty += 1;
    saveAndRefresh();
}

/* DECREASE QTY */
function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty -= 1;
    } else {
        cart.splice(index, 1); // remove item if qty = 1
    }
    saveAndRefresh();
}

/* REMOVE ITEM */
function removeItem(index) {
    cart.splice(index, 1);
    saveAndRefresh();
}

/* SAVE & REFRESH */
function saveAndRefresh() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

/* PLACE ORDER */
function placeOrder() {
    if (cart.length === 0) {
        alert("Cart is empty ❌");
        return;
    }

    let order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: cart,
        total: cart.reduce((sum, i) => sum + i.price * i.qty, 0)
    };

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    localStorage.removeItem("cart");

    alert("Order placed 🎉");
    window.location.href = "orders.html";
}

/* LOAD */
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    displayCart();
});
