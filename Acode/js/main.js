const password = document.querySelector("#password");
const togglePassword = document.querySelector("#togglePassword");
togglePassword.addEventListener("click", () => {
if (password.type === "password") {
  password.type = "text";
  togglePassword.textContent = " 🙈"
} else {
  password.type = "password";
  togglePassword.textContent = " 👁"
}
});
const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log("Form submitted!");
});
const email = document.querySelector("#email");