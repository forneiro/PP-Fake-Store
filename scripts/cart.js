const linkLogIn = document.getElementById("login-link");
const linkSignUp = document.getElementById("signup-link");
const linkProfile = document.getElementById("profile-link");
const linkCart = document.getElementById("cart");

const users = JSON.parse(localStorage.getItem("fkUsers"));
const userActive = users.find((user) => user.isActive);

const cart = document.getElementById("cart-list");

const createHtml = () => {
  cart.innerHTML = "";
  userActive.cart.forEach((product) => {
    htmlContent = `
      <li class="cart-product product__link" data-index="${product.id}">
          <div class="product__img-container">
              <img class="product__img" src="${product.image}" alt="${product.title}">
          </div>
          <div class="cart-product__info">
              <div class="cart-product__header">
                  <h1 class="product__title">${product.title}</h1>
                  <button clasS="btn-delete-item">Eliminar</button>
              </div>
                  <p class="product__price">$${product.price * product.quantity}</p>
              <div class="btn-cart-container">
                  <button  class="product-selected__btn product-selected__btn-decrease">-</button>
                  <input id="product-selected__quantity" class="product-selected__quantity" type="text" value="${product.quantity}" />
                  <button class="product-selected__btn product-selected__btn-increase">+</button>
              </div>
          </div>
      </li>
      `;
    cart.insertAdjacentHTML("afterbegin", htmlContent);
  });
};
createHtml();

if (userActive) {
  linkLogIn.classList.add("hidden");
  linkSignUp.classList.add("hidden");
  linkProfile.classList.remove("hidden");
  linkCart.classList.remove("hidden");
  linkProfile.textContent = userActive.name;
}

cart.addEventListener("click", (e) => {
  // List item
  const productSelected = e.target.closest(".cart-product");
  const productSelectedId = +productSelected.getAttribute("data-index");

  // Decrease item quantity
  if (e.target.classList.contains("product-selected__btn-decrease")) {
    // Select input element
    const inputQuantity = productSelected.querySelector(
      ".product-selected__quantity",
    );
    // Select total price element
    const elTotalPrice = productSelected.querySelector(".product__price");

    if (+inputQuantity.value === 1) return;

    const itemIndex = userActive.cart.findIndex(
      (product) => product.id === productSelectedId,
    );

    userActive.cart[itemIndex].quantity -= 1;
    elTotalPrice.textContent = `$${userActive.cart[itemIndex].price * userActive.cart[itemIndex].quantity}`;
    inputQuantity.value = userActive.cart[itemIndex].quantity;
    localStorage.setItem("fkUsers", JSON.stringify(users));
  }

  // Increase item quantity
  if (e.target.classList.contains("product-selected__btn-increase")) {
    // Select input element
    const inputQuantity = productSelected.querySelector(
      ".product-selected__quantity",
    );
    // Select total price element
    const elTotalPrice = productSelected.querySelector(".product__price");

    const itemIndex = userActive.cart.findIndex(
      (product) => product.id === productSelectedId,
    );

    userActive.cart[itemIndex].quantity += 1;
    elTotalPrice.textContent = `$${userActive.cart[itemIndex].price * userActive.cart[itemIndex].quantity}`;
    inputQuantity.value = userActive.cart[itemIndex].quantity;
    localStorage.setItem("fkUsers", JSON.stringify(users));
  }

  // Delete item from cart
  if (e.target.classList.contains("btn-delete-item")) {
    userActive.cart = userActive.cart.filter(
      (product) => product.id !== productSelectedId,
    );

    createHtml();
    localStorage.setItem("fkUsers", JSON.stringify(users));
  }
});
const btnBuy = document.getElementById("btn-buy");
const btnCloseModal = document.getElementById("btn-close-modal");
const dialogCart = document.querySelector(".cart-buy__dialog");
btnBuy.addEventListener("click", () => {
  dialogCart.showModal();
});
btnCloseModal.addEventListener("click", () => {
  dialogCart.close();
});
