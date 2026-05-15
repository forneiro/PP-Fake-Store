// Variables
const loginName = document.getElementById("login-name");
const loginPassword = document.getElementById("login-password");
const loginForm = document.getElementById("login-form");

const users = JSON.parse(localStorage.getItem("fkUsers"));

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = loginName.value.trim();
  const password = loginPassword.value.trim();

  if (!name || !password) return;

  const user = users.find(
    (user) => user.name === name && user.password === password,
  );

  user.isActive = true;

  localStorage.setItem("fkUsers", JSON.stringify(users));

  loginName.value = loginPassword.value = "";

  location.href = "../index.html";
});
