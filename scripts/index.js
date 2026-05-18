////////////////// Variables
// Links
const cart = document.getElementById("cart");
const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const profileLink = document.getElementById("profile-link");

// Search
const search = document.getElementById("search");
// Filter
const filter = document.getElementById("filter");
// Filter by price
const filterMinPrice = document.getElementById("min-price");
const filterMaxPrice = document.getElementById("max-price");
const filterBtnPrice = document.getElementById("filter-by-price");

// Logout
const logout = document.getElementById("logout");

// Product list
const productsList = document.getElementById("products-list");

let fetchedData;

// Fetch users Data
const users = JSON.parse(localStorage.getItem("fkUsers")) || [];
const userActive = users.find((user) => user.isActive);

////////////////// Functions
const htmlContentFn = (product) => {
  return `
    <li class="product" data-id="${product.id}">
      <a href="#" class="product__link">
        <div class="product__img-container">
          <img class="product__img" src="${product.image}" alt="${product.title}" />
        </div>
        <div class="product__info">
          <h3 class="product__title">${product.title}</h3>
          <p class="product__price">$${product.price}</p>
          <p class="product__description">${product.description}</p>
        </div>
      </a>
    <li>
  `;
};

// Call API
const createFetch = async () => {
  const response = await fetch("https://fakestoreapi.com/products");

  if (!response.ok) {
    throw new Error("Error to fetch data.");
  }

  const data = await response.json();

  createHtml(data);

  fetchedData = data;

  return data;
};

// Create html conditionally
const createHtml = (data, inputValue) => {
  let htmlContent = data
    .map((product, i) => {
      if (!inputValue) return htmlContentFn(product);

      // Filter by title
      if (
        typeof inputValue === "string" &&
        product.title.toLowerCase().includes(inputValue.toLowerCase())
      )
        return htmlContentFn(product);

      // Filter by category
      if (inputValue && product.category === inputValue)
        return htmlContentFn(product);

      // Filter by price
      if (
        typeof inputValue === "object" &&
        product.price > inputValue.min &&
        product.price < inputValue.max
      )
        return htmlContentFn(product);
    })
    .join("");
  productsList.innerHTML = htmlContent;
};
createFetch();

if (userActive) {
  cart.classList.remove("hidden");
  profileLink.classList.remove("hidden");
  loginLink.classList.add("hidden");
  signupLink.classList.add("hidden");
  profileLink.textContent = userActive.name;
}

////////////////// Events
// Search event
search.addEventListener("input", (e) => {
  createHtml(fetchedData, e.target.value);
});

// Filter
filter.addEventListener("change", (e) => {
  createHtml(fetchedData, e.target.value);
});

// Filter by price
filterBtnPrice.addEventListener("click", (e) => {
  if (!filterMinPrice.value && !filterMaxPrice.value) return;
  const limitPrices = {};

  limitPrices.min = filterMinPrice.value || 0;
  limitPrices.max = filterMaxPrice.value || 100000;
  createHtml(fetchedData, limitPrices);
});

// Logout event
logout.addEventListener("click", () => {
  userActive.isActive = false;
  localStorage.setItem("fkUsers", JSON.stringify(users));
  location.reload();
});

// Redirect page event
productsList.addEventListener("click", (e) => {
  const itemId = e.target.closest(".product").getAttribute("data-id");
  localStorage.setItem("fkProductSelectedId", itemId);

  location.href = "../../views/product.html";
});
