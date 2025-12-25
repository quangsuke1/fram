function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "123") {
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = "Sai tài khoản hoặc mật khẩu";
  }
}

function logout() {
  window.location.href = "login.html";
}
