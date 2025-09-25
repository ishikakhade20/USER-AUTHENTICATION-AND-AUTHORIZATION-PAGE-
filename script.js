// Fake local storage for demo
let users = JSON.parse(localStorage.getItem("users")) || [];
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("regRole").value;

  users.push({ name, email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful! Please Login.");
  window.location.href = "index.html";
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    loggedInUser = user;
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login credentials!");
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// For Dashboard
if (window.location.pathname.includes("dashboard.html") && loggedInUser) {
  document.getElementById("welcomeMsg").innerText = `Welcome, ${loggedInUser.name}!`;
  document.getElementById("roleMsg").innerText =
    loggedInUser.role === "admin"
      ? "You have ADMIN privileges: Manage users, view reports, and configure system."
      : "You are logged in as USER: You can view your profile and basic features.";
}
