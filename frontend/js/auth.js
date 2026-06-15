const BASE_URL = "http://localhost:5000";

async function login() {
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();

if (!email || !password) {
document.getElementById("msg").innerText = "Please enter email and password";
return;
}

try {
const response = await fetch(BASE_URL + "/api/auth/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ email, password })
});

const data = await response.json();

if (response.ok) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("name", data.user.name);
  localStorage.setItem("role", data.user.role);

  if (data.user.role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
} else {
  document.getElementById("msg").innerText = data.message;
}
} catch (error) {
console.error(error);
document.getElementById("msg").innerText = "Cannot connect to server";
}
}

async function registerUser() {
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const prn = document.getElementById("prn").value.trim();
const password = document.getElementById("password").value.trim();
const role = document.getElementById("role").value;

if (!name || !email || !prn || !password) {
document.getElementById("reg_msg").innerText = "All fields are required";
return;
}

try {
const response = await fetch(BASE_URL + "/api/auth/register", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
name,
email,
prn,
password,
role
})
});
const data = await response.json();

if (response.ok) {
  document.getElementById("reg_msg").style.color = "lightgreen";
  document.getElementById("reg_msg").innerText = "Registration successful";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
} else {
  document.getElementById("reg_msg").style.color = "red";
  document.getElementById("reg_msg").innerText = data.message;
}
} catch (error) {
console.error(error);
document.getElementById("reg_msg").style.color = "red";
document.getElementById("reg_msg").innerText = "Cannot connect to backend server";
}
}
