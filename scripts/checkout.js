import { renderOrderSummary } from "./checkout/orderSummary.js";
import '../data/cart-class.js';
import { loadProducts } from "../data/products.js";
// import '../data/backend-practice.js';

loadProducts(renderOrderSummary);