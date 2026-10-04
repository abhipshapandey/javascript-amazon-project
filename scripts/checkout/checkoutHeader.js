import { calculateCartQuantity, cart } from "../../data/cart.js";

export function renderCheckoutHeader() {
  const cartQuantity = calculateCartQuantity();

  const checkoutHeaderHTML = `
    Checkout (<a class="return-to-home-link js-checkout"
    href="amazon.html">${cartQuantity} items</a>)
  `;
  document.querySelector('.js-checkout-header')
    .innerHTML = checkoutHeaderHTML;
}