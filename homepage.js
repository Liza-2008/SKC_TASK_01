document.addEventListener('DOMContentLoaded', () => {
  // ================= Elements =================
  const cartBtn = document.querySelector('#cart-btn');
  const cartPopup = document.querySelector('#cart-popup');
  const closeCartBtn = document.querySelector('#close-cart');
  const addToCartBtns = document.querySelectorAll('.add-to-cart');
  const cartItemsContainer = document.querySelector('#cart-items');
  const cartNotification = document.querySelector('#cart-notification');
  const contactForm = document.querySelector('#contact-form');
  const contactNotification = document.querySelector('#contact-notification');
  const placeOrderBtn = document.querySelector('#place-order');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const header = document.querySelector('header');

  let cart = [];

  // ================= Cart Functions =================
  function toggleCartPopup(show) {
    cartPopup.style.display = show ? 'block' : 'none';
  }

  function showCartNotification(message) {
    cartNotification.textContent = message;
    cartNotification.style.display = 'block';

    clearTimeout(cartNotification._hideTimeout);
    cartNotification._hideTimeout = setTimeout(() => {
      cartNotification.style.display = 'none';
    }, 1800);
  }

  function renderCart() {
    cartItemsContainer.innerHTML = '';

    cart.forEach((item, index) => {
      const itemWrap = document.createElement('div');
      itemWrap.className = 'cart-item';

      itemWrap.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.price}</p>
        </div>
        <button class="remove-item">&times;</button>
      `;

      itemWrap.querySelector('.remove-item').addEventListener('click', () => {
        cart.splice(index, 1);
        renderCart();
      });

      cartItemsContainer.appendChild(itemWrap);
    });
  }

  // ================= Cart Events =================
  cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleCartPopup(true);
  });

  closeCartBtn.addEventListener('click', () => {
    toggleCartPopup(false);
  });

  addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const product = e.target.closest('.product');
      if (!product) return;

      const name = product.querySelector('h3').innerText;
      const price = product.querySelector('p').innerText;
      const img = product.querySelector('img').src;

      cart.push({ name, price, img });
      renderCart();
      showCartNotification(`Added "${name}" to cart`);
      toggleCartPopup(true);
    });
  });

  // ================= Place Order =================
  placeOrderBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      showCartNotification("Your cart is empty!");
      return;
    }

    cart = []; // clear cart
    renderCart();
    toggleCartPopup(false);
    showCartNotification("✅ Order placed successfully!");
  });

  // ================= Contact Form =================
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    contactNotification.classList.remove('hidden');
    contactNotification.classList.add('show');

    setTimeout(() => {
      contactNotification.classList.remove('show');
      contactNotification.classList.add('hidden');
    }, 3000);

    contactForm.reset();
  });

  // ================= Hamburger Menu =================
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // ================= Navbar Scroll Color Change =================
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
});
