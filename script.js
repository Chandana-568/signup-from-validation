let form = document.getElementById("formInput");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let cPassword = document.getElementById("cPassword").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let cPasswordError = document.getElementById("cPasswordError");

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  cPasswordError.textContent = "";

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Enter a valid email";
    isValid = false;
  }

  if (password === "") {
    passwordError.textContent = "Password is required";
    isValid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if (cPassword === "") {
    cPasswordError.textContent = "Confirm your password";
    isValid = false;
  } else if (password !== cPassword) {
    cPasswordError.textContent = "Passwords do not match";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully ");

    document.getElementById("formInput").reset();
  }
});
