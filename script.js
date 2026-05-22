// script.js

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

function displayCart() {
  let cartList = document.getElementById("cart-list");
  if (!cartList) return;
  cartList.innerHTML = "";
  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    cart.forEach(item => {
      let li = document.createElement("li");
      li.textContent = item.name + " - ₹" + item.price;
      cartList.appendChild(li);
    });
  }
}

function goToCheckout() {
  window.location.href = "checkout.html";
}

document.addEventListener("DOMContentLoaded", () => {
  displayCart();

  let form = document.getElementById("checkout-form");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      document.getElementById("order-message").textContent =
        "✅ Thank you! Your order has been placed successfully.";
      localStorage.removeItem("cart");
      cart = [];
    });
  }
});

