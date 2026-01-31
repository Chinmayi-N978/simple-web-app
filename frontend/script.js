// Register
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  document.getElementById("message").innerText =
    "Registration successful! Please login.";
});

// Login
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("email");
  const storedPassword = localStorage.getItem("password");

  if (email === storedEmail && password === storedPassword) {
    window.location.href = "portfolio.html";
  } else {
    document.getElementById("message").innerText =
      "Invalid email or password";
  }
});
