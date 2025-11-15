/* 
document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  const loginForm = document.getElementById('loginForm');

  // SIGNUP
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim().toLowerCase();
      const password = document.getElementById('password').value;
      const role = document.getElementById('role').value;

      const users = JSON.parse(localStorage.getItem('users')) || [];

      if (users.some(u => u.email === email)) {
        alert('⚠️ User already exists!');
        return;
      }

      users.push({ name, email, password, role });
      localStorage.setItem('users', JSON.stringify(users));
      alert('✅ Signup successful! Please login.');
      window.location.href = 'login.html';
    });
  }

  // LOGIN
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;

      const users = JSON.parse(localStorage.getItem('users')) || [];
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert(`Welcome, ${user.name}!`);
        window.location.href = 'dashboard.html';
      } else {
        alert('❌ Invalid email or password!');
      }
    });
  }
});*/


document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  const loginForm = document.getElementById('loginForm');

  console.log("✅ auth.js loaded successfully.");

  // SIGNUP
  if (signupForm) {
    console.log("📄 Signup form detected.");
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim().toLowerCase();
      const password = document.getElementById('password').value;
      const role = document.getElementById('role').value;

      console.log("📝 Signup attempt:", { name, email, password, role });

      const users = JSON.parse(localStorage.getItem('users')) || [];
      console.log("📦 Existing users:", users);

      if (users.some(u => u.email === email)) {
        alert('⚠️ User already exists!');
        console.log("❌ Duplicate user found for email:", email);
        return;
      }

      users.push({ name, email, password, role });
      localStorage.setItem('users', JSON.stringify(users));
      console.log("✅ New user saved:", { name, email, role });
      alert('✅ Signup successful! Please login.');
      window.location.href = 'login.html';
    });
  }

  // LOGIN
  if (loginForm) {
    console.log("📄 Login form detected.");
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;

      console.log("🔑 Login attempt with:", { email, password });

      const users = JSON.parse(localStorage.getItem('users')) || [];
      console.log("📦 Users loaded from storage:", users);

      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        console.log("✅ Login successful for:", user);
        alert(`Welcome, ${user.name}!`);
        window.location.href = 'dashboard.html';
      } else {
        alert('❌ Invalid email or password!');
        console.log("🚫 Login failed — no matching user found.");
      }
    });
  }
});
// ✅ PERSISTENT LOGIN CHECK
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split("/").pop();
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

  // If user is logged in, redirect away from login/signup
  if (loggedInUser && (currentPage === 'login.html' || currentPage === 'signup.html')) {
    console.log("🔄 User already logged in. Redirecting to dashboard...");
    window.location.href = 'dashboard.html';
  }

  // If user is not logged in and tries to open dashboard
  if (!loggedInUser && currentPage === 'dashboard.html') {
    console.log("🚫 No user logged in. Redirecting to login...");
    window.location.href = 'login.html';
  }
});

