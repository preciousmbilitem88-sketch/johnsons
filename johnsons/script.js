const btn = document.getElementById("accountBtn");
const dropdown = document.getElementById("dropdown");
btn.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdown.classList.toggle("show");
});
document.addEventListener("click",function(){
    dropdown.classList.remove("show");
});
const form = document.querySelector(".booking-form");
const confirmation = document.getElementById("confirmation");
if (form) {
    form.addEventListener("submit", function (e) {
       e.preventDefault();
       const name = document.getElementById("name").value;
       const date = document.getElementById("date").value;
       const time = document.getElementById("time").value;
       confirmation.textContent = "Thank you " + name + "! Your booking for " + date + " at " + time + " is confirmed.";
       form.reset();
    });
}
const stars = document.querySelectorAll("#stars span");
const supportForm = document.getElementById("supportForm");
const supportConfimation = document.getElementById("supportConfirmation");
let rating = 0;
stars.forEach(function (star) {
    star.addEventListener("click", function () {
        rating = Number(star.dataset.value);
        stars.forEach(function (s) {
            s.classList.toggle("active", Number(s.dataset.value) <=rating);
        });
    });
});
if (supportForm) {
    supportForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("s-name").value;
        supportConfirmation.textContent = "Thank you " + name + "! We have recieved your message. Rating: " + rating + "/5 ";
        supportForm.reset();
        rating = 0;
        stars.forEach(function (s) {
            s.classList.remove("active");
        });
    });
}
const deliveryForm = document.getElementById("deliveryForm");
const deliveryConfirmation = document.getElementById("deliveryConfirmation")

if (deliveryForm) {
    deliveryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const address = {
            name: document.getElementById("d-name").value,
            phone: document.getElementById("d-phone").value,
            address: document.getElementById("d-address").value,
            landmark: document.getElementById("d-landmark").value,
        };
        localStorage.setItem("deliveryAddress", JSON.stringify(address));
        deliveryConfirmation.textContent = "Thank you " + address.name + "! Your delivery address has been saved.";
    });
}
const cartItems = document.getElementById("cartItems");

if (cartItems) {
    const cartTotal = document.getElementById("cartTotal");
    const cartAddress = document.getElementById("cartAddress");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const cartConfirmation = document.getElementById("cartConfirmation");

    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function renderCart() {
        const cart = getCart();
        cartItems.innerHTML = "";
        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        cart.forEach(function (item, index) {
            total += item.price * item.qty;
            const row = document.createElement("div");
            row.className = "cart-item";
            row.innerHTML =
                '<span class="cart-name">' + item.name + '</span>' +
                '<div class="qty">' +
                '<button data-action="minus" data-index="' + index + '">-</button>' +
                '<span>' + item.qty + '</span>' +
                '<button data-action="plus" data-index="' + index + '">+</button>' +
                '</div>' +
                '<span>₦' + (item.price * item.qty).toLocaleString() + '</span>' +
                '<button class="remove-btn" data-action="remove" data-index="' + index + '">✕</button>';
            cartItems.appendChild(row);
        });

        cartTotal.textContent = "₦" + total.toLocaleString();
    }

    cartItems.addEventListener("click", function (e) {
        const action = e.target.dataset.action;
        if (!action) return;
        const index = Number(e.target.dataset.index);
        const cart = getCart();

        if (action === "plus") cart[index].qty++;
        if (action === "minus" && cart[index].qty > 1) cart[index].qty--;
        if (action === "remove") cart.splice(index, 1);

        saveCart(cart);
        renderCart();
    });

    const saved = JSON.parse(localStorage.getItem("deliveryAddress"));
    if (saved) {
        cartAddress.textContent = "Delivering to: " + saved.address + " (" + saved.phone + ")";
    } else {
        cartAddress.textContent = "No delivery address saved yet.";
    }

    checkoutBtn.addEventListener("click", function () {
        if (getCart().length === 0) {
            cartConfirmation.textContent = "Your cart is empty.";
            return;
        }
        cartConfirmation.textContent = "Order placed! Thank you.";
        saveCart([]);
        renderCart();
    });

    renderCart();
}
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const itemName = button.dataset.name;
        const itemPrice = Number(button.dataset.price);
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existing = cart.find(function (item) {
            return item.name === itemName;
        });

        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name: itemName, price: itemPrice, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        button.textContent = "Added ✓";
        setTimeout(function () {
            button.textContent = "Add to cart";
        }, 1200);
    });
});