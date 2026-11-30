import { getOrder } from '../data/orders.js';
import { getProduct, loadProductsFetch } from '../data/products.js';
import { cart } from '../data/cart-class.js';
import { setupSearch } from './utils/search.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

setupSearch();
loadPage();

async function loadPage() {
  await loadProductsFetch();

  cart.updateCartQuantity();

  const container = document.querySelector('.js-tracking-details');

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');

  const order = getOrder(orderId);
  const product = getProduct(productId);
  const productDetails = order
    ? order.products.find((details) => details.productId === productId)
    : undefined;

  if (!order || !product || !productDetails) {
    container.innerHTML = 'Order not found.';
    return;
  }

  const today = dayjs();
  const orderTime = dayjs(order.orderTime);
  const deliveryTime = dayjs(productDetails.estimatedDeliveryTime);

  const percent = ((today - orderTime) / (deliveryTime - orderTime)) * 100;
  const progress = Math.min(Math.max(percent, 0), 100);

  const isPreparing = progress < 50;
  const isShipped = progress >= 50 && progress < 100;
  const isDelivered = progress >= 100;

  const arrivalMessage = isDelivered ? 'Delivered on' : 'Arriving on';

  container.innerHTML = `
    <div class="delivery-date">
      ${arrivalMessage} ${deliveryTime.format('dddd, MMMM D')}
    </div>

    <div class="product-info">${product.name}</div>

    <div class="product-info">Quantity: ${productDetails.quantity}</div>

    <img class="product-image" src="${product.image}">

    <div class="progress-labels-container">
      <div class="progress-label ${isPreparing ? 'current-status' : ''}">Preparing</div>
      <div class="progress-label ${isShipped ? 'current-status' : ''}">Shipped</div>
      <div class="progress-label ${isDelivered ? 'current-status' : ''}">Delivered</div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${progress}%;"></div>
    </div>
  `;
}