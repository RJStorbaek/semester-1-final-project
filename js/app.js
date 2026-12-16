const productGrid = document.getElementById("product-grid");
const cartSummary = document.getElementById("cart-summary");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const categoryFilters = document.querySelectorAll('input[name="category"]');
const productSearch = document.getElementById("product-search");
const productSort = document.getElementById("product-sort");
const featuredGrid = document.getElementById("featured-grid");

// Restore saved cart from localStorage or create empty array if no cart is saved. JSON.parse is the opposite of JSON.stringify. Turning the string back into an array.
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render product cards. Used for catalogue and featured products on homepage.
function renderProducts(productsToRender, targetGrid) {
  targetGrid.textContent = "";
  if (productsToRender.length === 0) {
    targetGrid.textContent = "No matching products found.";
  }
  for (const product of productsToRender) {
    const productCard = document.createElement("article");
    productCard.classList.add("product-card");
    const existingCartItem = cart.find((item) => item.id === product.id);
    let buttonText = "Add to cart";
    // Give stock value and message, different colours and messages based on stock, and disable the add to cart button for out of stock products.
    let stockMessage;
    let stockClass;
    let buttonStatus;
    if (product.stock > 5) {
      stockMessage = `In stock (${product.stock})`;
      stockClass = "product-card__stock--available";
      buttonStatus = "";
    } else if (product.stock > 0) {
      stockMessage = `Only ${product.stock} left in stock`;
      stockClass = "product-card__stock--low";
      buttonStatus = "";
    } else {
      stockMessage = "Out of stock";
      stockClass = "product-card__stock--unavailable";
      buttonStatus = "disabled";
      buttonText = "Not available";
    }

    if (existingCartItem && existingCartItem.quantity >= product.stock) {
      buttonStatus = "disabled";
      buttonText = "Maximum stock reached";
    }
    // Create HTML elements for the product cards. The data comes from the products array and contains no untrusted user input. Wrapped the image in a div to get around a bug, causing excessive row heights when using subgrid in Firefox. This is explained further in the project documentation.
    productCard.innerHTML = `
    <div class="product-card__image-container">
     <img class="product-card__image" src="${product.image}" alt="Illustrative image of ${product.category} hardware"/></div>
    <p class="product-card__brand">${product.brand}</p>
    <h2 class="product-card__name">${product.name}</h2>
    <p class="product-card__description">${product.description}</p>
    <p class="product-card__price">${product.price} kr</p>
    <p class="product-card__stock ${stockClass}">${stockMessage}</p>
    <button class="product-card__button" type="button" ${buttonStatus} data-id="${product.id}">${buttonText}</button>

    `;
    // Click event listener. Adds to cart when button is clicked and disables button if quantity is equal to stock.
    const addToCartButton = productCard.querySelector(".product-card__button");

    addToCartButton.addEventListener("click", function () {
      // HTML element has attribute data-id="${product.id}". dataset.id retrieves the value of this attribute as a string and Number() converts the string to a number. This allows the comparison of IDs in the addToCart function to work. Instead of using Number() and adding data-id attributes to the HTML elements, I could have just used addToCart(product.id);
      addToCart(Number(addToCartButton.dataset.id));
      const existingCartItem = cart.find((item) => item.id === product.id);
      if (existingCartItem.quantity >= product.stock) {
        addToCartButton.disabled = true;
        addToCartButton.textContent = "Maximum stock reached";
      }
    });
    targetGrid.appendChild(productCard);
  }
}

// Implement addToCart functionality.
function addToCart(productId) {
  const selectedProduct = products.find((product) => product.id === productId);
  // Stops the rest of the function from executing if product is out of stock or does not exist.
  if (!selectedProduct || selectedProduct.stock <= 0) {
    return;
  }
  const existingCartItem = cart.find((item) => item.id === productId);
  // Pushes object to cart array if it does not exist already. If it already exists, increase quantity by 1. The object pushed to the cart array only contain the product ID and the quantity of each item.
  if (!existingCartItem) {
    cart.push({ id: productId, quantity: 1 });
  } else if (existingCartItem.quantity < selectedProduct.stock) {
    existingCartItem.quantity++;
  }
  saveCart();
  updateCartCount();
}
// localStorage to stop array from being reset when navigating to another page or refreshing. localStorage only stores strings, so the cart array has to be converted to a string.
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
// Add logic for decrease button on the cart page. If quantity is higher than 1, lower quantity by 1. If quantity is 1, remove item (splice) from array.
function decreaseQuantity(productId) {
  const existingCartItem = cart.find((item) => item.id === productId);
  if (!existingCartItem) {
    // Guard clause. Stops function from decreasing quantity of a product that is not in the cart.
    return;
  } else if (existingCartItem.quantity > 1) {
    // if quantity of cart item is greater than 1, lower it by 1.
    existingCartItem.quantity--;
  } else {
    // if cart item is 1, remove it from the cart. Splice removes an element based on its position in an array. findIndex finds this position and returns it.
    const itemIndex = cart.findIndex((item) => item.id === productId);
    cart.splice(itemIndex, 1);
  }
  saveCart();
  updateCartCount();
}

// Render cart
function renderCart(cartToRender) {
  cartItems.textContent = "";
  if (cartToRender.length === 0) {
    // If array length is 0, show empty shopping cart message.
    cartItems.textContent = "Your shopping cart is empty.";
  }
  for (const item of cartToRender) {
    const itemCard = document.createElement("article");
    itemCard.classList.add("item-card");
    // Since the object pushed to the cart array only contains product ID and the quantity of each item, the remaining data has to be retrieved from products array using find() to compare the ID of the product, with the ID of the cart item.
    const selectedProduct = products.find((product) => product.id === item.id);
    // Create HTML elements for the cart items. The data comes from the products array (and the cart array) and contains no untrusted user input.
    // item-card__subtotal uses the price from the products array and the quantity from the cart array.
    itemCard.innerHTML = `
    <img class="item-card__image" src="${selectedProduct.image}" alt="Illustrative image of ${selectedProduct.category} hardware"/>
    <p class="item-card__brand">${selectedProduct.brand}</p>
    <h2 class="item-card__name">${selectedProduct.name}</h2>
    <p class="item-card__price">${selectedProduct.price} kr</p>
    <div class="item-card__quantity">
    <button class="item-card__decrease" type="button">-</button>
    <span class="item-card__quantity-value">${item.quantity}</span>
    <button class="item-card__increase" type="button">+</button>
    </div>
    <p class="item-card__stock">Available Stock: ${selectedProduct.stock}</p>
    <p class="item-card__subtotal">Subtotal: ${selectedProduct.price * item.quantity} kr</p>
    `;
    // Add button on the cart page that increases quantity of an item in the cart. Uses the logic used for the add to cart button.
    const increaseButton = itemCard.querySelector(".item-card__increase");
    increaseButton.addEventListener("click", function () {
      addToCart(item.id);
      renderCart(cart);
    });
    if (item.quantity >= selectedProduct.stock) {
      increaseButton.disabled = true;
    }
    const decreaseButton = itemCard.querySelector(".item-card__decrease");
    decreaseButton.addEventListener("click", function () {
      decreaseQuantity(item.id);
      renderCart(cart);
    });

    cartItems.appendChild(itemCard);
  }
  renderCartSummary();
}

// Render cart only if cartItems exists. Ensures renderCart is only executed on the shopping cart page.
if (cartItems) {
  renderCart(cart);
}
// Show cart total and total item count
function renderCartSummary() {
  let totalPrice = 0;
  const totalQuantity = getCartQuantity();
  for (const item of cart) {
    const selectedProduct = products.find((product) => product.id === item.id);
    totalPrice += selectedProduct.price * item.quantity;
  }
  cartSummary.innerHTML = `
<h2 class="cart__summary-headline">Order summary (${totalQuantity} items)</h2>
<p class="cart__summary-total">Total: ${totalPrice} kr</p>
<button class="cart__checkout" type="button">Checkout</button>
`;
  const checkoutButton = cartSummary.querySelector(".cart__checkout");
  if (totalQuantity === 0) {
    checkoutButton.hidden = true;
  }
  // Make checkoutButton empty the cart array, and take user to checkout.html
  //   Setting an array's length to 0 empties it.
  checkoutButton.addEventListener("click", function () {
    cart.length = 0;
    saveCart();
    window.location.href = "./checkout.html";
  });
}

// Function for item counter for cart and header.
function getCartQuantity() {
  let totalQuantity = 0;
  for (const item of cart) {
    totalQuantity += item.quantity;
  }
  //   This returns the value so it can be used outside of the function.
  return totalQuantity;
}

function updateCartCount() {
  cartCount.textContent = getCartQuantity();
}

updateCartCount();

// Add category filtering functionality for products.html
for (const categoryFilter of categoryFilters) {
  categoryFilter.addEventListener("change", function () {
    filterProducts();
  });
}
// Add search functionality.
if (productSearch) {
  productSearch.addEventListener("input", function () {
    filterProducts();
  });
}

// Combine category filtering, product searching and sorting.
function filterProducts() {
  let filteredProducts = products;
  const selectedCategory = document.querySelector(
    'input[name="category"]:checked',
  ).value;
  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory,
    );
  }
  const searchValue = productSearch.value.toLowerCase();

  filteredProducts = filteredProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchValue) ||
      product.brand.toLowerCase().includes(searchValue) ||
      product.description.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue),
  );

  //   Add sort functionality.
  const sortValue = productSort.value;
  if (sortValue === "price-ascending") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-descending") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "name-ascending") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === "name-descending") {
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  }
  renderProducts(filteredProducts, productGrid);
}

if (productSort) {
  productSort.addEventListener("change", function () {
    filterProducts();
  });
}

// Add functionality to category buttons on the home page.
// Using products.html?category=CPU as an example. URLSearchParams is used to read the query string parameters of a URL. In this case "window.location.search"
// window is an object that represents the current browser window. location is a property of window, containing information about the current URL. search tells it to return the query string. In this case "?category=CPU".
// window.location.protocol would for instance return "http:" from "http://127.0.0.1:5500/41/products.html?category=CPU"
// URLSearchParams ignores the ? and recognises category as a key and = as the separator between the key and its value (CPU).
// The logic following those constants then checks if the returned category matches a category filter.

if (productGrid) {
  const urlParams = new URLSearchParams(window.location.search);
  const urlCategory = urlParams.get("category");
  for (const categoryFilter of categoryFilters) {
    if (categoryFilter.value === urlCategory) {
      categoryFilter.checked = true;
    }
  }
  //   Apply the filter to the products
  filterProducts();
}

// Render featured items in the featured-grid on the homepage. (featuredGrid only exists on the homepage, so it will only render on the homepage. Other statements use the same logic to specify where they are rendered.)
if (featuredGrid) {
  const featuredProducts = products.filter((product) => product.featured);
  renderProducts(featuredProducts, featuredGrid);
}
