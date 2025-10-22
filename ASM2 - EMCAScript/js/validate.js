const form = document.querySelector("form");

// Lấy từng input theo class
const username = document.querySelector(".username");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const confirmPassword = document.querySelector(".confirm-password");

// Lấy span lỗi tương ứng
const usernameError = document.querySelector(".username-error");
const emailError = document.querySelector(".email-error");
const passwordError = document.querySelector(".password-error");
const confirmPasswordError = document.querySelector(".confirm-password-error");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn submit mặc định
  let valid = true;

  // Reset lỗi
  [username, email, password, confirmPassword].forEach((input) =>
    input.classList.remove("invalid")
  );
  [usernameError, emailError, passwordError, confirmPasswordError].forEach(
    (span) => (span.textContent = "")
  );

  // Validate tên đăng nhập
  if (username.value.trim().length < 3) {
    usernameError.textContent = "Tên đăng nhập phải ít nhất 3 ký tự";
    username.classList.add("invalid");
    valid = false;
  }

  // Validate email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    emailError.textContent = "Email không hợp lệ";
    email.classList.add("invalid");
    valid = false;
  }

  // Validate mật khẩu
  if (password.value.length < 6) {
    passwordError.textContent = "Mật khẩu phải ít nhất 6 ký tự";
    password.classList.add("invalid");
    valid = false;
  }

  // Validate xác nhận mật khẩu
  if (password.value !== confirmPassword.value) {
    confirmPasswordError.textContent = "Mật khẩu xác nhận không khớp";
    confirmPassword.classList.add("invalid");
    valid = false;
  }

  if (valid) {
    // Lấy danh sách user hiện tại từ localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Kiểm tra username đã tồn tại chưa
    const existUser = users.find((u) => u.username === username.value.trim());
    if (existUser) {
      usernameError.textContent = "Tên đăng nhập đã tồn tại";
      username.classList.add("invalid");
      return;
    }

    // Thêm user mới vào danh sách
    users.push({
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value, // Lưu plaintext cho demo
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công! Chuyển sang trang đăng nhập.");
    window.location.href = "login.html"; // chuyển sang login.html
  }
});
