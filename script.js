document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent form refresh

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Check empty fields
  if (email === "" || password === "") {
    message.textContent = "All fields are required!";
    message.className = "error";
    return;
  }

  // Validate email format
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    message.textContent = "Please enter a valid email address!";
    message.className = "error";
    return;
  }

  // Password length validation
  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters!";
    message.className = "error";
    return;
  }

  // Hardcoded valid login data
  const validEmail = "user@example.com";
  const validPassword = "123456";

  if (email === validEmail && password === validPassword) {
    message.textContent = "Login successful! Redirecting...";
    message.className = "success";
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);
  } else {
    message.textContent = "Invalid email or password!";
    message.className = "error";
  }
});
