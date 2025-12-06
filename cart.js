<script>
  let cart = [];
  const cartItemsContainer = document.querySelector('.cart-items');
  const totalElement = document.querySelector('.total');

  function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.quantity;

      cartItemsContainer.innerHTML += `
        <div class="item">
          <span>${item.name} x ${item.quantity}</span>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `;
    });

    totalElement.innerHTML = "Total: $" + total.toFixed(2);
  }

  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));

      const existing = cart.find(item => item.name === name);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({
          name: name,
          price: price,
          quantity: 1
        });
      }

      updateCart();
    });
  });
</script>