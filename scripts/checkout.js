import { renderOrderSummary } from "./checkout/orderSummary.js";
import '../data/cart-class.js';
import { loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart.js";
// import '../data/cart-class.js;'
// import '../data/backend-practice.js';

async function loadPage() {
  try {
    // throw 'error1';

    await loadProductsFetch();
    await loadCartFetch();
  }
  catch(error) {
    console.log('Unexpected error. Please try again later.');
  }

  /*
  await loadProductsFetch();
  await loadCartFetch();

   // await only works with promises. so, return promise at the end of loadProductsFetch function for await to work
  */
  
  renderOrderSummary();   
}
loadPage();

/*
async function loadPage() {
  try {
    // throw 'error2';

    await loadProductsFetch();
  
    const value = await new Promise((resolve, reject) => {
      throw 'error2';
      loadCart(() => {
        // reject('error3')
        resolve('value3');
      });
    });
  }

  catch(error) {
    console.log('Unexpected error. Please try again later.');
  }

  renderOrderSummary();   
}
loadPage();
*/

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