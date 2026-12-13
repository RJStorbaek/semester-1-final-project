const productGrid = document.getElementById("product-grid");

// Render product cards
function renderProducts(productsToRender) {
  productGrid.textContent = "";
  for (const product of productsToRender) {
    const productCard = document.createElement("article");
    productCard.classList.add("product-card");
    // Give stock value and message different colours and messages based on stock, and disable the add to cart button for out of stock products.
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
    }

    productCard.innerHTML = `
    <p class="product-card__brand">${product.brand}</p>
    <h2 class="product-card__name">${product.name}</h2>
    <p class="product-card__description">${product.description}</p>
    <p class="product-card__price">${product.price} kr</p>
    <p class="product-card__stock ${stockClass}">${stockMessage}</p>
    <button class="product-card__button" type="button" ${buttonStatus} data-id="${product.id}"}>Add to cart</button>

    `;
    const addToCartButton = productCard.querySelector(".product-card__button");
    addToCartButton.addEventListener("click", function () {
      console.log(addToCartButton.dataset.id);
    });
    productGrid.appendChild(productCard);
  }
}
//  Only render product cards if productGrid exists. This stops the products from being rendered on index.html and cart.html
if (productGrid) {
  renderProducts(products);
}
