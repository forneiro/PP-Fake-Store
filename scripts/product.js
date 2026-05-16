// Variables
const productContainer = document.getElementById("product-selected");

// Links
const linkLogIn = document.getElementById("login-link");
const linkSignUp = document.getElementById("signup-link");
const linkProfile = document.getElementById("profile-link");
const linkCart = document.getElementById("cart");

const itemId = JSON.parse(localStorage.getItem("fkProductSelectedId"));
const users = JSON.parse(localStorage.getItem("fkUsers"));
const userActive = users.find((user) => user.isActive === true);
console.log(itemId);

if (userActive) {
  linkLogIn.classList.add("hidden");
  linkSignUp.classList.add("hidden");
  linkProfile.classList.remove("hidden");
  linkCart.classList.remove("hidden");
  linkProfile.textContent = userActive.name;
}

let count = 1;
// Get a single product
fetch(`https://fakestoreapi.com/products/${itemId}`)
  .then((response) => response.json())
  .then((data) => {
    const htmlContent = `
    <div class="product-selected__img">
        <img src="${data.image}" alt="${data.title}" >
    </div>
    <div class="product-selected__info">
        <h3>${data.title}</h3>
        <p>$${data.price}</p>
        <p>${data.description}</p>
        <div>
          <button id="add-to-cart" class="btn-cart">Add to cart</button>
          <button id="product-selected__btn-decrease" class="product-selected__btn">-</button>
          <input  id="product-selected__quantity" class="product-selected__quantity" type="text" min="0" value="1" />
          <button id="product-selected__btn-increase" class="product-selected__btn">+</button>
        </div>
    </div>
    `;
    productContainer.innerHTML = htmlContent;

    const addToCartBtn = document.getElementById("add-to-cart");
    const quantity = document.getElementById("product-selected__quantity");
    const increaseBtn = document.getElementById(
      "product-selected__btn-increase",
    );
    const decreaseBtn = document.getElementById(
      "product-selected__btn-decrease",
    );

    increaseBtn.addEventListener("click", () => {
      count++;
      quantity.value = count;
    });
    decreaseBtn.addEventListener("click", () => {
      if (count === 1) return;
      count--;
      quantity.value = count;
    });

    // Add to cart
    addToCartBtn.addEventListener("click", () => {
      // Get quantity value
      const quantityValue = quantity.value;
      if (userActive.cart.some((product) => product.id === data.id)) {
        const updateProductIndex = userActive.cart.findIndex(
          (product) => product.id === data.id,
        );
        userActive.cart[updateProductIndex].quantity += +quantityValue;
      } else {
        userActive.cart.push(data);
        const updateProductIndex = userActive.cart.findIndex(
          (product) => product.id === data.id,
        );
        userActive.cart[updateProductIndex].quantity = +quantityValue;
        const userActiveIndex = users.findIndex(
          (user) => user.name === userActive.name,
        );
      }
      localStorage.setItem("fkUsers", JSON.stringify(users));
    });
  });
