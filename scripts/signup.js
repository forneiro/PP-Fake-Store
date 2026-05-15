// Variables
// Sign Up
const signUpName = document.getElementById("signup-name");
const signUpPassword = document.getElementById("signup-password");
const signUpPasswordRepeat = document.getElementById("signup-password-repeat");
const signUpEmail = document.getElementById("signup-email");

const signUpBtnSubmit = document.getElementById("signup-submit");
const signUpForm = document.getElementById("signup");

const users = JSON.parse(localStorage.getItem("fkUsers")) || [];

const isEqual = (password1, password2) => password1 === password2;
const minLength = (item) => item.length > 2;

// Sign Up
signUpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = signUpName.value.trim();
  const password = signUpPassword.value.trim();
  const passwordRepeat = signUpPasswordRepeat.value.trim();
  const email = signUpEmail.value.trim();

  if (!minLength(name) || !isEqual(password, passwordRepeat) || !email) return;

  // Create new user
  const newUser = {
    name,
    password,
    email,
    cart: [],
    isActive: true,
  };

  // Add new user to localStorage
  users.push(newUser);
  localStorage.setItem("fkUsers", JSON.stringify(users));

  // Clean inputs
  signUpName.value =
    signUpPassword.value =
    signUpPasswordRepeat.value =
    signUpEmail.value =
      "";

  location.href = "../../index.html";
});
