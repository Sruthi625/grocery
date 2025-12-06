let searchForm = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () => {
  searchForm.classList.toggle('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
};


// let cart = document.querySelector('.shopping-cart');

// document.querySelector('#cart-btn').onclick = () => {
//   cart.classList.toggle('active');
//   searchForm.classList.remove('active');
//     loginForm.classList.remove('active');
//     navbar.classList.remove('active');

// };


// -------------------------------
// SHOPPING CART FUNCTIONALITY
// -------------------------------

let cart = [];
const cartContainer = document.querySelector(".shopping-cart");
const cartBoxList = document.querySelector(".shopping-cart");
const cartTotal = document.querySelector(".shopping-cart .total span");

// Function to update cart UI
function updateCart() {
  const boxes = cartBoxList.querySelectorAll(".box");
  boxes.forEach(box => box.remove());

  let totalAmount = 0;

  cart.forEach((item, index) => {
    totalAmount += item.price * item.quantity;

    const cartItemHTML = `
      <div class="box">
        <i class="fas fa-times" onclick="removeFromCart(${index})"></i>
        <img src="${item.image}" alt="">
        <div class="content">
          <h3>${item.name}</h3>
          <span class="quantity">${item.quantity}</span>
          <span class="multiply">*</span>
          <span class="price">$${item.price}</span>
        </div>
      </div>
    `;

    cartTotal.parentElement.insertAdjacentHTML("beforebegin", cartItemHTML);
  });

  cartTotal.innerText = `$${totalAmount.toFixed(2)}`;
}

// Add product to cart
function addToCart(name, price, image) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: parseFloat(price),
      image: image,
      quantity: 1
    });
  }

  updateCart();
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Click event for all "add to cart" buttons
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const name = this.dataset.name;
    const price = this.dataset.price;
    const image = this.dataset.image;

    addToCart(name, price, image);

    // Optional: open cart automatically
    document.querySelector(".shopping-cart").classList.add("active");
  });
});

// Checkout Alert
document.addEventListener("DOMContentLoaded", function () {
    const checkoutBtn = document.querySelector(".shopping-cart .btn");

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function (event) {
            event.preventDefault();   // stops page refresh
            alert("Thank you for shopping with us! Your order has been placed.");
        });
    }
});





let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () => {
  loginForm.classList.toggle('active');
  searchForm.classList.remove('active');
    cart.classList.remove('active'); 
    navbar.classList.remove('active');

};

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () => {
  navbar.classList.toggle('active');
  searchForm.classList.remove('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');


};

window.onscroll = () => {
    searchForm.classList.remove('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active')
}

let slides = document.querySelectorAll('.home .slides-container .slide');
let index = 0;

function next() {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;   // corrected
  slides[index].classList.add('active');
}

function prev() {
  slides[index].classList.remove('active');
  index = (index - 1 + slides.length) % slides.length; // corrected
  slides[index].classList.add('active');
}

