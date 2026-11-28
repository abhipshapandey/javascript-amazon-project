import { renderOrderSummary } from "./checkout/orderSummary.js";
import '../data/cart-class.js';
import { loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart.js";
// import '../data/cart-class.js;'
// import '../data/backend-practice.js';

async function loadPage() {

  await loadProductsFetch(); // await only works with promises. so, return promise at the end of loadProductsFetch function for await to work\
  
  await loadCartFetch();
  renderOrderSummary();
}
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
]).then((values) => {
  console.log(values);
  renderOrderSummary();
});
*/

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });

}).then((value) => {
  console.log(value);
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });

}).then(() => {
  renderOrderSummary();
});
*/ 


/*
loadProducts(() => {
  loadCart(renderOrderSummary);
});
*/