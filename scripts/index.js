// Variables
// Links
const cart = document.getElementById("cart");
const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const profileLink = document.getElementById("profile-link");

// Logout
const logout = document.getElementById("logout");

// Product list
const productsList = document.getElementById("products-list");

// Call API
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => {
    let htmlContent = data
      .map((product, i) => {
        return `
        <li class="product" data-id="${data[i].id}">
            <a href="#" class="product__link">
                <div class="product__img-container">
                    <img class="product__img" src="${data[i].image}" alt="${data[i].title}" />
                </div>
                <div class="product__info">
                    <h3 class="product__title">${data[i].title}</h3>
                    <p class="product__price">$${data[i].price}</p>
                    <p class="product__description">${data[i].description}</p>
                </div>
            </a>
        <li>
        `;
      })
      .join("");
    productsList.innerHTML = htmlContent;
  })
  .catch((err) => {
    throw new Error("Error to fetch data.");
  });

// Fetch users Data
const users = JSON.parse(localStorage.getItem("fkUsers")) || [];
const userActive = users.find((user) => user.isActive);

if (userActive) {
  cart.classList.remove("hidden");
  profileLink.classList.remove("hidden");
  loginLink.classList.add("hidden");
  signupLink.classList.add("hidden");
  profileLink.textContent = userActive.name;
}

logout.addEventListener("click", () => {
  userActive.isActive = false;
  localStorage.setItem("fkUsers", JSON.stringify(users));
  location.reload();
});

productsList.addEventListener("click", (e) => {
  const itemId = e.target.closest(".product").getAttribute("data-id");
  localStorage.setItem("fkProductSelectedId", itemId);

  location.href = "../../views/product.html";
});

fetch("https://fakestoreapi.com/carts")
  .then((response) => response.json())
  .then((data) => console.log(data));
