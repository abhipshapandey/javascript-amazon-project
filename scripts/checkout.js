import { renderOrderSummary } from "./checkout/orderSummary.js";
import '../data/cart-class.js';
import { loadProductsFetch } from "../data/products.js";

async function loadPage() {
  await loadProductsFetch();
  renderOrderSummary();
}

loadPage();