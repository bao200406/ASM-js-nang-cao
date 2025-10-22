const loginForm = document.getElementById("loginForm");
const loginUsername = document.querySelector(".login-username");
const loginPassword = document.querySelector(".login-password");
const loginUsernameError = document.querySelector(".login-username-error");
const loginPasswordError = document.querySelector(".login-password-error");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Reset lỗi
  [loginUsername, loginPassword].forEach((input) =>
    input.classList.remove("invalid")
  );
  [loginUsernameError, loginPasswordError].forEach(
    (span) => (span.textContent = "")
  );

  const username = loginUsername.value.trim();
  const password = loginPassword.value;

  if (username === "") {
    loginUsernameError.textContent = "Vui lòng nhập tên đăng nhập";
    loginUsername.classList.add("invalid");
    return;
  }

  if (password === "") {
    loginPasswordError.textContent = "Vui lòng nhập mật khẩu";
    loginPassword.classList.add("invalid");
    return;
  }

  // **Kiểm tra admin đặc biệt**
  if (username === "admin" && password === "123456") {
    localStorage.setItem("loggedInUser", username);
    alert("Đăng nhập admin thành công!");
    window.location.href = "admin.html"; // Chuyển sang trang admin
    return;
  }

  // Lấy danh sách users từ localStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.username === username);

  if (!user) {
    loginUsernameError.textContent = "Tài khoản không tồn tại";
    loginUsername.classList.add("invalid");
    return;
  }

  if (user.password !== password) {
    loginPasswordError.textContent = "Mật khẩu không đúng";
    loginPassword.classList.add("invalid");
    return;
  }

  // Đăng nhập thành công → lưu trạng thái
  localStorage.setItem("loggedInUser", username);
  alert("Đăng nhập thành công!");
  window.location.href = "index.html";
});

// Live validate: khi nhập, lỗi biến mất
[loginUsername, loginPassword].forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("invalid");
    input.parentElement.querySelector(".error").textContent = "";
  });
});
