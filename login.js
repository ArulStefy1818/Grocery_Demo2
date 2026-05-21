// ==========================
// ELEMENTS
// ==========================

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showLogin");
const showLogin = document.getElementById("showSignup");

// ==========================
// DEFAULT STATE
// ==========================

signupForm.style.display = "none";

loginBtn.classList.add("active");
signupBtn.classList.remove("active");

// ==========================
// OPEN LOGIN
// ==========================

function openLogin() {

  loginForm.style.display = "block";
  signupForm.style.display = "none";

  loginBtn.classList.add("active");
  signupBtn.classList.remove("active");

}

// ==========================
// OPEN SIGNUP
// ==========================

function openSignup() {

  signupForm.style.display = "block";
  loginForm.style.display = "none";

  signupBtn.classList.add("active");
  loginBtn.classList.remove("active");

}

// ==========================
// BUTTON EVENTS
// ==========================

loginBtn.addEventListener("click", openLogin);

signupBtn.addEventListener("click", openSignup);

// ==========================
// TEXT SWITCH EVENTS
// ==========================

showSignup.addEventListener("click", openSignup);

showLogin.addEventListener("click", openLogin);

// ==========================
// PASSWORD SHOW / HIDE
// ==========================

const eyeIcons = document.querySelectorAll(".fa-eye");

eyeIcons.forEach((icon) => {

  icon.addEventListener("click", () => {

    const input = icon.previousElementSibling;

    if (input.type === "password") {

      input.type = "text";

      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");

    }

    else {

      input.type = "password";

      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");

    }

  });

});

// ==========================
// VALIDATION FUNCTIONS
// ==========================

// NAME VALIDATION

function isValidName(name) {

  return /^[A-Za-z ]+$/.test(name);

}

// EMAIL VALIDATION

function isValidEmail(email) {

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

// ==========================
// SIGNUP FORM
// ==========================

signupForm.addEventListener("submit", (e) => {

  e.preventDefault();

  // INPUTS

  const name = signupForm.querySelector('input[type="text"]').value.trim();

  const email = signupForm.querySelector('input[type="email"]').value.trim();

  const role = signupForm.querySelector("select").value;

  const passwords = signupForm.querySelectorAll('input[type="password"]');

  const password = passwords[0].value.trim();

  const confirmPassword = passwords[1].value.trim();

  // EMPTY CHECK

  if (
    name === "" ||
    email === "" ||
    role === "" ||
    password === "" ||
    confirmPassword === ""
  ) {

    alert("Please fill all fields");
    return;

  }

  // NAME CHECK

  if (!isValidName(name)) {

    alert("Username should contain only alphabets");
    return;

  }

  // EMAIL CHECK

  if (!isValidEmail(email)) {

    alert("Please enter a valid email address");
    return;

  }

  // PASSWORD LENGTH

  if (password.length < 6) {

    alert("Password must be at least 6 characters");
    return;

  }

  // PASSWORD MATCH

  if (password !== confirmPassword) {

    alert("Passwords do not match");
    return;

  }

  // STORE USER DATA

  const userData = {
    name: name,
    email: email,
    role: role,
    password: password
  };

  // SAVE TO LOCAL STORAGE

  localStorage.setItem("user", JSON.stringify(userData));

  alert("Signup successful! Please login.");

  // RESET FORM

  signupForm.reset();

  // OPEN LOGIN

  openLogin();

});

// ==========================
// LOGIN FORM
// ==========================

loginForm.addEventListener("submit", (e) => {

  e.preventDefault();

  // INPUTS

  const email = loginForm.querySelector('input[type="email"]').value.trim();

  const role = loginForm.querySelector("select").value;

  const password = loginForm.querySelector('input[type="password"]').value.trim();

  // EMPTY CHECK

  if (
    email === "" ||
    role === "" ||
    password === ""
  ) {

    alert("Please fill all fields");
    return;

  }

  // EMAIL VALIDATION

  if (!isValidEmail(email)) {

    alert("Please enter a valid email");
    return;

  }

  // GET STORED USER

  const storedUser = JSON.parse(localStorage.getItem("user"));

  // NO USER

  if (!storedUser) {

    alert("No account found. Please signup.");
    return;

  }

  // LOGIN CHECK

  if (
    email === storedUser.email &&
    password === storedUser.password &&
    role === storedUser.role
  ) {

    alert("Login successful");

    // STORE CURRENT LOGIN USER

    localStorage.setItem("loggedInUser", JSON.stringify(storedUser));

    // ROLE BASED REDIRECT

    if (role === "Admin") {

      window.location.href = "admin.html";

    }

    else {

      window.location.href = "customer.html";

    }

  }

  else {

    alert("Invalid email, password or role");

  }

});

// ==========================
// REMEMBER ME
// ==========================

const rememberMe = document.querySelector('.remember input');

rememberMe.addEventListener("change", () => {

  if (rememberMe.checked) {

    localStorage.setItem("rememberUser", "true");

  }

  else {

    localStorage.removeItem("rememberUser");

  }

});