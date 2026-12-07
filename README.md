# Amazon Clone – E-Commerce Website

An Amazon-inspired e-commerce website built using HTML, CSS, and JavaScript. This project focuses on implementing real-world e-commerce functionality while practising JavaScript concepts, object-oriented programming, and modular code organization.

## Features

### Product Browsing
- Display products dynamically.
- View product images, prices, and ratings.
- Search products by name and keywords.
- Select product quantities before adding them to the cart.

### Shopping Cart
- Add products to the cart.
- Update product quantities.
- Remove products from the cart.
- Calculate the total number of cart items.
- Store cart information using Local Storage.

### Checkout System
- Review products in the shopping cart.
- Update or delete products during checkout.
- Choose between different delivery options.
- Calculate shipping costs.
- Calculate estimated tax (10%).
- Display the final order summary.

### Order Management
- Place orders using the external demo backend.
- Store order information in Local Storage.
- View previously placed orders.
- Add previously purchased products to the cart using the "Buy it again" feature.

### Order Tracking
- View individual order details.
- Display estimated delivery dates.
- Show delivery progress through different stages:
  - Preparing
  - Shipped
  - Delivered

## Technologies Used

- **HTML5** – Website structure
- **CSS3** – Styling and responsive layouts
- **JavaScript (ES6+)** – Application functionality and interactivity
- **JavaScript Modules** – Organizing code into reusable modules
- **Object-Oriented Programming** – Implementing the shopping cart using classes
- **Local Storage** – Persisting cart and order information
- **Day.js** – Date calculations and formatting
- **Fetch API** – Retrieving products and communicating with the demo backend
- **Jasmine** – JavaScript testing practice

## Project Structure

```text
javascript-amazon-project/
│
├── amazon.html
├── checkout.html
├── orders.html
├── tracking.html
│
├── backend/
│   └── products.json
│
├── data/
│   ├── cart-class.js
│   ├── deliveryOptions.js
│   ├── orders.js
│   └── products.js
│
├── images/
│   ├── icons/
│   ├── products/
│   └── ratings/
│
├── scripts/
│   ├── amazon.js
│   ├── checkout.js
│   ├── orders.js
│   ├── tracking.js
│   │
│   ├── checkout/
│   │   ├── checkoutHeader.js
│   │   ├── orderSummary.js
│   │   └── paymentSummary.js
│   │
│   └── utils/
│       ├── money.js
│       └── search.js
│
├── styles/
│   ├── pages/
│   └── shared/
│
└── tests-jasmine/
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abhipshapandey/javascript-amazon-project.git
```

### 2. Open the project

```bash
cd javascript-amazon-project
```

### 3. Run the application

Open the project in Visual Studio Code and run `amazon.html` using the Live Server extension.

### 4. Explore the website

You can browse products, add items to your cart, proceed to checkout, place demo orders, and explore the order tracking functionality.

**Note:** The project uses the SuperSimpleDev external backend for product data and demo order placement. An internet connection is required for these features. Cart and order information are stored locally in the browser. This is a learning project and does not process real payments.

## What I Learned

Through this project, I practised:

- JavaScript ES6+ concepts.
- Object-oriented programming and classes.
- JavaScript modules and code organization.
- Array methods and DOM manipulation.
- Event listeners and event handling.
- Asynchronous JavaScript, Promises, and async/await.
- Fetch API and working with external data.
- Local Storage.
- Git and GitHub for version control.

## Author

**Abhipsha Pandey**

GitHub: [@abhipshapandey](https://github.com/abhipshapandey)
