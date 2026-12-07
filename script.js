// Store cart items in an array of objects: { name, price, quantity }
let cart = [];

// Select key DOM elements
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mainNav = document.getElementById("mainNav");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCategories = document.querySelectorAll(".menu-category");
const addButtons = document.querySelectorAll(".add-btn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalEl = document.getElementById("cartTotal");
const navCartCountEl = document.getElementById("navCartCount");
const stickyCountEl = document.getElementById("stickyCount");
const stickyTotalEl = document.getElementById("stickyTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const orderForm = document.getElementById("orderForm");
const orderConfirmation = document.getElementById("orderConfirmation");

// Toggle mobile navigation menu
menuToggleBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open-nav");
});

// Filter menu categories when a category button is clicked
for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function (e) {
        const selectedCategory = e.currentTarget.getAttribute("data-category");

        // Update active filter button highlight
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active-filter");
        }
        e.currentTarget.classList.add("active-filter");

        // Show matching category or show all
        for (let k = 0; k < menuCategories.length; k++) {
            const boxCategory = menuCategories[k].getAttribute("data-category");
            if (selectedCategory === "all" || boxCategory === selectedCategory) {
                menuCategories[k].style.display = "block";
            } else {
                menuCategories[k].style.display = "none";
            }
        }
    });
}

// Add item to cart when an Add button is clicked
for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function (e) {
        const itemName = e.currentTarget.getAttribute("data-name");
        const itemPrice = parseInt(e.currentTarget.getAttribute("data-price"), 10);
        addItemToCart(itemName, itemPrice);
    });
}

function addItemToCart(name, price) {
    let foundItem = null;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            foundItem = cart[i];
            break;
        }
    }

    if (foundItem !== null) {
        foundItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    renderCart();
}

function changeItemQuantity(index, delta) {
    if (index < 0 || index >= cart.length) {
        return;
    }

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

function removeCartItem(index) {
    if (index < 0 || index >= cart.length) {
        return;
    }

    cart.splice(index, 1);
    renderCart();
}

// Render cart items, item count, and total price
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let totalAmount = 0;
    let totalCount = 0;

    if (cart.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "empty-cart-msg";
        emptyMsg.textContent = "Your cart is empty. Tap \"Add\" on any item above to start your order.";
        cartItemsContainer.appendChild(emptyMsg);
    } else {
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            const itemSubtotal = item.price * item.quantity;
            totalAmount += itemSubtotal;
            totalCount += item.quantity;

            const row = document.createElement("div");
            row.className = "cart-row";

            const info = document.createElement("span");
            info.className = "cart-item-info";
            info.textContent = `${item.name} - Rs. ${item.price} x ${item.quantity} = Rs. ${itemSubtotal}`;

            const controls = document.createElement("div");
            controls.className = "cart-controls";

            const minusBtn = document.createElement("button");
            minusBtn.type = "button";
            minusBtn.className = "qty-btn";
            minusBtn.textContent = "-";
            minusBtn.addEventListener("click", function () {
                changeItemQuantity(i, -1);
            });

            const plusBtn = document.createElement("button");
            plusBtn.type = "button";
            plusBtn.className = "qty-btn";
            plusBtn.textContent = "+";
            plusBtn.addEventListener("click", function () {
                changeItemQuantity(i, 1);
            });

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-btn";
            removeBtn.textContent = "Remove";
            removeBtn.addEventListener("click", function () {
                removeCartItem(i);
            });

            controls.appendChild(minusBtn);
            controls.appendChild(plusBtn);
            controls.appendChild(removeBtn);

            row.appendChild(info);
            row.appendChild(controls);
            cartItemsContainer.appendChild(row);
        }
    }

    cartTotalEl.textContent = totalAmount;
    navCartCountEl.textContent = totalCount;
    stickyCountEl.textContent = totalCount;
    stickyTotalEl.textContent = totalAmount;
}

// Clear all items from cart
clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
});

// Handle pre-order form submission
orderForm.addEventListener("submit", function (e) {
    const nameInput = document.getElementById("studentName");
    const phoneInput = document.getElementById("studentPhone");
    const notesInput = document.getElementById("pickupNotes");

    const studentName = nameInput.value.trim();
    const studentPhone = phoneInput.value.trim();
    const pickupNotes = notesInput.value.trim();

    if (cart.length === 0) {
        orderConfirmation.classList.remove("hidden-box");
        orderConfirmation.textContent = "Please add at least one menu item before placing your pre-order.";
        return;
    }

    let orderTotal = 0;
    let summaryLines = [];
    for (let i = 0; i < cart.length; i++) {
        const lineTotal = cart[i].price * cart[i].quantity;
        orderTotal += lineTotal;
        summaryLines.push(`${cart[i].quantity} x ${cart[i].name} (Rs. ${lineTotal})`);
    }

    orderConfirmation.classList.remove("hidden-box");
    const notesText = pickupNotes.length > 0 ? pickupNotes : "None";
    orderConfirmation.textContent = `Pre-order recorded for ${studentName} (${studentPhone}). Items: ${summaryLines.join(", ")}. Total: Rs. ${orderTotal}. Notes: ${notesText}. [TO REPLACE: Connect form action to a live endpoint or email to receive orders automatically.]`;

    // Reset cart and inputs after placing order
    cart = [];
    renderCart();
    nameInput.value = "";
    phoneInput.value = "";
    notesInput.value = "";
});

// Initialize cart display on page load
document.addEventListener("DOMContentLoaded", function () {
    renderCart();
});