document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!username || !email || !password || !role) {
    alert("⚠️ Please fill out all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check duplicate email
  if (users.some(u => u.email === email)) {
    alert("⚠️ Email already registered!");
    return;
  }

  users.push({ username, email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Registration successful! You can now login.");
  window.location.href = "login.html";
});
