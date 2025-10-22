// === CHỌN PHƯƠNG THỨC THANH TOÁN ===
const paymentOptions = document.querySelectorAll(".payment-option");
paymentOptions.forEach((option) => {
  option.addEventListener("click", () => {
    paymentOptions.forEach((o) => o.classList.remove("active"));
    option.classList.add("active");
  });
});

// === HIỂN THỊ GIỎ HÀNG TỪ LOCALSTORAGE ===
const cartContainer = document.querySelector(".checkout-summary");
let cartData = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  if (cartData.length === 0) {
    cartContainer.innerHTML = `
        <h3>🛒 GIỎ HÀNG CỦA BẠN</h3>
        <p>🛒 Giỏ hàng trống!</p>
      `;
    return;
  }

  const cartItemsHTML = cartData
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.hinh}" alt="${item.ten_sp}" />
          <div class="info">
            <p>${item.ten_sp}</p>
            <p>Số lượng: ${item.so_luong}</p>
          </div>
          <div class="price">${item.gia.toLocaleString()} ₫</div>
        </div>
      `
    )
    .join("");

  const subtotal = cartData.reduce(
    (sum, item) => sum + item.gia * item.so_luong,
    0
  );
  const shipping = 30000;
  const total = subtotal + shipping;

  cartContainer.innerHTML = `
      <h3>🛒 GIỎ HÀNG CỦA BẠN</h3>
      ${cartItemsHTML}
      <div class="discount-box">
        <input type="text" placeholder="Nhập mã giảm giá..." />
        <button class="apply-btn">Áp dụng</button>
      </div>
      <div class="summary-line"><span>Tạm tính</span><span>${subtotal.toLocaleString()} ₫</span></div>
      <div class="summary-line"><span>Phí vận chuyển</span><span>${shipping.toLocaleString()} ₫</span></div>
      <div class="summary-line summary-total"><span>Tổng cộng</span><span>${total.toLocaleString()} ₫</span></div>
    `;
}

renderCart();

// === VALIDATE VÀ GỬI ĐƠN HÀNG + TẠO USER ===
const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // --- VALIDATE FORM ---
  let isValid = true;
  const fields = [
    { id: "fullname", msg: "Vui lòng nhập họ và tên" },
    {
      id: "email",
      msg: "Vui lòng nhập email hợp lệ",
      pattern: /^[^ ]+@[^ ]+\.[a-z]{2,3}$/,
    },
    { id: "address", msg: "Vui lòng nhập địa chỉ" },
    { id: "city", msg: "Vui lòng nhập thành phố" },
    { id: "country", msg: "Vui lòng chọn quốc gia" },
    {
      id: "phone",
      msg: "Vui lòng nhập số điện thoại hợp lệ",
      pattern: /^[0-9]{9,11}$/,
    },
  ];

  fields.forEach((f) => {
    const input = document.getElementById(f.id);
    const errorDiv = document.getElementById(f.id + "Error");
    const value = input.value.trim();

    if (value === "" || (f.pattern && !f.pattern.test(value))) {
      errorDiv.textContent = f.msg;
      input.style.borderColor = "#e63946";
      isValid = false;
    } else {
      errorDiv.textContent = "";
      input.style.borderColor = "#ccc";
    }

    input.addEventListener("input", () => {
      errorDiv.textContent = "";
      input.style.borderColor = "#ccc";
    });
  });

  if (!isValid) return;
  if (cartData.length === 0) return alert("⚠️ Giỏ hàng trống!");

  // --- LẤY THÔNG TIN KHÁCH HÀNG ---
  const hoTen = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const sdt = document.getElementById("phone").value.trim();
  const diaChi = document.getElementById("address").value.trim();

  const activeOption = document.querySelector(".payment-option.active");
  const paymentMethod = activeOption
    ? activeOption.querySelector("span").textContent
    : "COD";

  // --- TẠO USER ---
  const role = "customer";
  const newUser = { id: Date.now(), hoTen, email, sdt, role };
  const API_USERS = "http://localhost:3000/users";

  try {
    const resUser = await fetch(API_USERS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (!resUser.ok) throw new Error("Không thể thêm user!");
    console.log("✅ Thêm user thành công!");
  } catch (err) {
    console.error(err);
    return alert("❌ Không thể kết nối server users!");
  }

  // --- TẠO ĐƠN HÀNG ---
  const total =
    cartData.reduce((sum, item) => sum + item.gia * item.so_luong, 0) + 30000;
  const newOrder = {
    id: Date.now(),
    hoTen,
    email,
    sdt,
    diaChi,
    paymentMethod,
    cart: cartData,
    total,
    date: new Date().toLocaleString(),
    status: "Chờ xác nhận",
  };

  try {
    const resOrder = await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder),
    });

    if (resOrder.ok) {
      alert("✅ Đặt hàng thành công!");
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    } else {
      alert("❌ Có lỗi khi gửi đơn hàng!");
    }
  } catch (err) {
    console.error(err);
    alert("❌ Không thể kết nối server orders!");
  }
});
