const API_PRODUCT = "http://localhost:3000/seaFoodProducts";
const API_CATEGORY = "http://localhost:3000/categories";
const limit = 5; // số sản phẩm trên 1 trang
let currentPage = 1; // trang hiện tại
let totalPages = 1; // tổng số trang

// === SIDEBAR DROPDOWN ===
document.querySelectorAll(".menu-item[data-dropdown]").forEach((item) => {
  item.addEventListener("click", () => {
    const target = document.getElementById(item.dataset.dropdown);
    target.classList.toggle("show");
    document.querySelectorAll(".submenu").forEach((sub) => {
      if (sub !== target) sub.classList.remove("show");
    });
  });
});

// === USER DROPDOWN ===
const userMenu = document.getElementById("userMenu");
const dropdown = document.getElementById("dropdown");
userMenu.onclick = () => dropdown.classList.toggle("show");
window.onclick = (e) => {
  if (!userMenu.contains(e.target)) dropdown.classList.remove("show");
};

// === QUẢN LÝ SẢN PHẨM ===
const addBtn = document.getElementById("addBtn");
const modalProduct = document.getElementById("modalProduct");
const saveBtn = document.getElementById("saveBtn");
const table = document.getElementById("productTable");
const searchProduct = document.getElementById("searchProduct");
let products = [];

// --- Tạo div phân trang ---
const pagination = document.createElement("div");
pagination.id = "pagination";
pagination.style.marginTop = "10px";
pagination.style.textAlign = "center";
document.querySelector(".table-container").appendChild(pagination); // đặt dưới bảng

// 🟢 Lấy dữ liệu sản phẩm từ server
async function loadProducts() {
  const res = await fetch(API_PRODUCT);
  products = await res.json();
  currentPage = 1; // reset về trang 1
  renderCurrentPage();
}

// Hiển thị sản phẩm trong bảng (giữ nguyên)
function renderProducts(list = products) {
  table.innerHTML = "";
  list.forEach((p) => {
    table.innerHTML += `
        <tr>
          <td>${p.id}</td>
          <td><img src="${p.hinh}" width="60" /></td>
          <td>${p.ten_sp}</td>
          <td>${Number(p.gia).toLocaleString()}đ</td>
          <td>
          
            <button class="edit btn-style-all" onclick="editProduct(${p.id})">
                <span class="circle1"></span>
                <span class="circle2"></span>
                <span class="circle3"></span>
                <span class="circle4"></span>
                <span class="circle5"></span>
                <span class="text">Sửa</span>
            </button>
           
             <button class="delete btn-style-all btn-style-all2" onclick="deleteProduct(${
               p.id
             })">
                <span class="circle1"></span>
                <span class="circle2"></span>
                <span class="circle3"></span>
                <span class="circle4"></span>
                <span class="circle5"></span>
                <span class="text">Xóa</span>
            </button>
            
          </td>
        </tr>`;
  });
}

// === PHÂN TRANG ===
function renderPagination(list = products) {
  totalPages = Math.ceil(list.length / limit);
  pagination.innerHTML = "";

  // Nút Prev
  const prevBtn = document.createElement("button");
  prevBtn.innerText = "Prev";
  prevBtn.classList.add("style-next-prev");
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    currentPage--;
    renderCurrentPage(list);
  };
  pagination.appendChild(prevBtn);

  // Nút số trang
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.style.margin = "0 5px";
    btn.classList.add("style-btn");
    if (i === currentPage) btn.style.fontWeight = "bold";
    btn.onclick = () => {
      currentPage = i;
      renderCurrentPage(list);
    };
    pagination.appendChild(btn);
  }

  // Nút Next
  const nextBtn = document.createElement("button");
  nextBtn.innerText = "Next";
  nextBtn.classList.add("style-next");
  nextBtn.classList.add("style-next-prev");
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    currentPage++;
    renderCurrentPage(list);
  };
  pagination.appendChild(nextBtn);
}

// Hiển thị sản phẩm theo trang hiện tại
function renderCurrentPage(list = products) {
  const start = (currentPage - 1) * limit;
  const end = start + limit;
  const pageItems = list.slice(start, end); // lấy sản phẩm của trang hiện tại
  renderProducts(pageItems); // gọi hàm cũ của bạn
  renderPagination(list); // cập nhật nút phân trang
}

// === THÊM SẢN PHẨM ===
addBtn.onclick = () => (modalProduct.style.display = "flex");
modalProduct.onclick = (e) => {
  if (e.target === modalProduct) modalProduct.style.display = "none";
};

saveBtn.onclick = async () => {
  const ten = document.getElementById("ten").value.trim();
  const gia = document.getElementById("gia").value.trim();
  const fileInput = document.getElementById("hinh");
  const file = fileInput.files[0];

  if (!ten || !gia) return alert(" Vui lòng nhập đầy đủ thông tin!");
  if (!file) return alert(" Vui lòng chọn hình sản phẩm!");

  const resAll = await fetch(API_PRODUCT);
  const allProducts = await resAll.json();
  const maxId =
    allProducts.length > 0
      ? Math.max(...allProducts.map((p) => Number(p.id)))
      : 0;
  const newId = String(maxId + 1);

  const imagePath = "img/" + file.name;

  const newProduct = {
    id: newId,
    ten_sp: ten,
    xuat_xu: "Đang cập nhật",
    gia: Number(gia),
    hinh: imagePath,
  };

  const res = await fetch(API_PRODUCT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });

  if (res.ok) {
    alert("✅ Đã thêm sản phẩm mới!");
    modalProduct.style.display = "none";
    document.getElementById("ten").value = "";
    document.getElementById("gia").value = "";
    fileInput.value = "";
    await loadProducts();
  } else {
    alert("❌ Lỗi khi thêm sản phẩm!");
  }
};

// === XÓA SẢN PHẨM ===
async function deleteProduct(id) {
  const product = products.find((p) => p.id == id);
  if (!product) return alert("Không tìm thấy sản phẩm để xóa!");

  if (confirm(`Bạn có chắc muốn xóa "${product.ten_sp}" (ID: ${id})?`)) {
    const res = await fetch(`${API_PRODUCT}/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("🗑️ Đã xóa thành công!");
      await loadProducts();
    } else {
      alert("❌ Xóa thất bại! Hãy kiểm tra lại server hoặc ID.");
    }
  }
}

// === SỬA SẢN PHẨM ===
async function editProduct(id) {
  const p = products.find((x) => x.id == id);
  if (!p) return alert("Không tìm thấy sản phẩm!");

  const newName = prompt("Nhập tên mới:", p.ten_sp);
  const newPrice = prompt("Nhập giá mới:", p.gia);

  if (newName && newPrice) {
    const res = await fetch(`${API_PRODUCT}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ten_sp: newName,
        gia: Number(newPrice),
      }),
    });

    if (res.ok) {
      alert("✅ Cập nhật thành công!");
      await loadProducts();
    } else {
      alert("❌ Cập nhật thất bại!");
    }
  }
}

// === TÌM KIẾM SẢN PHẨM ===
searchProduct.oninput = (e) => {
  const key = e.target.value.toLowerCase();
  const filtered = products.filter((p) => p.ten_sp.toLowerCase().includes(key));
  currentPage = 1;
  renderCurrentPage(filtered);
};

// === QUẢN LÝ DANH MỤC ===
const modalCategory = document.getElementById("modalCategory");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const saveCategoryBtn = document.getElementById("saveCategoryBtn");
const categoryTable = document.getElementById("categoryTable");
const searchCategory = document.getElementById("searchCategory");
let categories = [];

async function loadCategories() {
  const res = await fetch(API_CATEGORY);
  categories = await res.json();
  renderCategories();
}

function renderCategories(list = categories) {
  categoryTable.innerHTML = "";
  list.forEach((c) => {
    categoryTable.innerHTML += `
        <tr>
          <td>${c.id}</td>
          <td>${c.ten_loai}</td>
          <td>${c.mota || ""}</td>
          <td>
         
             <button class="edit btn-style-all" onclick="editCategory(${c.id})">
                <span class="circle1"></span>
                <span class="circle2"></span>
                <span class="circle3"></span>
                <span class="circle4"></span>
                <span class="circle5"></span>
                <span class="text">Sửa</span>
            </button>
           
             <button class="delete btn-style-all btn-style-all2" onclick="deleteCategory(${
               c.id
             })">
                <span class="circle1"></span>
                <span class="circle2"></span>
                <span class="circle3"></span>
                <span class="circle4"></span>
                <span class="circle5"></span>
                <span class="text">Xóa</span>
            </button>
          </td>
        </tr>`;
  });
}

addCategoryBtn.onclick = () => (modalCategory.style.display = "flex");
modalCategory.onclick = (e) => {
  if (e.target === modalCategory) modalCategory.style.display = "none";
};

saveCategoryBtn.onclick = async () => {
  const tenLoai = document.getElementById("tenLoai").value.trim();
  const mota = document.getElementById("mota").value.trim();
  if (!tenLoai) return alert("⚠️ Vui lòng nhập tên danh mục!");

  const resAll = await fetch(API_CATEGORY);
  const all = await resAll.json();
  const maxId = all.length > 0 ? Math.max(...all.map((c) => Number(c.id))) : 0;
  const newId = maxId + 1;

  const newCategory = { id: newId, ten_loai: tenLoai, mota: mota };
  const res = await fetch(API_CATEGORY, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCategory),
  });

  if (res.ok) {
    alert("✅ Đã thêm danh mục!");
    modalCategory.style.display = "none";
    document.getElementById("tenLoai").value = "";
    document.getElementById("mota").value = "";
    await loadCategories();
  } else {
    alert("❌ Lỗi khi thêm danh mục!");
  }
};

async function editCategory(id) {
  const c = categories.find((x) => x.id == id);
  if (!c) return;

  const newName = prompt("Tên mới:", c.ten_loai);
  const newDesc = prompt("Mô tả mới:", c.mota);

  if (newName) {
    const res = await fetch(`${API_CATEGORY}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ten_loai: newName, mota: newDesc }),
    });

    if (res.ok) {
      alert("✅ Cập nhật danh mục thành công!");
      await loadCategories();
    } else {
      alert("❌ Cập nhật thất bại!");
    }
  }
}

async function deleteCategory(id) {
  if (confirm("Bạn có chắc muốn xóa danh mục này?")) {
    const res = await fetch(`${API_CATEGORY}/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      alert("🗑️ Đã xóa danh mục!");
      await loadCategories();
    } else {
      alert("❌ Xóa thất bại!");
    }
  }
}

searchCategory.oninput = (e) => {
  const key = e.target.value.toLowerCase();
  renderCategories(
    categories.filter((c) => c.ten_loai.toLowerCase().includes(key))
  );
};

document.getElementById("showProduct").onclick = () => showSection("product");
document.getElementById("showCategory").onclick = () => showSection("category");
document.getElementById("showCustomer").onclick = () => showSection("customer");
document.getElementById("showOrder").onclick = () => showSection("order");
document.getElementById("showStats").onclick = () => showSection("stats");

const sections = {
  product: document.getElementById("productSection"),
  category: document.getElementById("categorySection"),
  customer: document.getElementById("customerSection"),
  order: document.getElementById("orderSection"),
  stats: document.getElementById("statsSection"),
};

function showSection(section) {
  Object.values(sections).forEach((s) => (s.style.display = "none"));
  sections[section].style.display = "block";
}

const API_ORDER = "http://localhost:3000/orders";
let orders = [];

async function loadOrders() {
  const res = await fetch(API_ORDER);
  orders = await res.json();
  renderOrders();
}

function renderOrders() {
  const table = document.getElementById("orderTable");
  table.innerHTML = "";

  orders.forEach((o) => {
    table.innerHTML += `
      <tr>
        <td>${o.id}</td>
        <td>${o.hoTen}</td>
        <td>${o.date}</td>
        <td>${o.total.toLocaleString()}₫</td>
        <td>${o.status}</td>
        <td>
          <button onclick="viewOrder(${o.id})">👁️ Xem</button>
        </td>
      </tr>
    `;
  });
}

function viewOrder(id) {
  const o = orders.find((x) => x.id == id);
  if (!o) return alert("Không tìm thấy đơn hàng!");

  let items = o.cart
    .map(
      (i) => `
    <li>${i.ten} x${i.soLuong} - ${i.gia.toLocaleString()}₫</li>
  `
    )
    .join("");

  alert(`
    KHÁCH HÀNG: ${o.hoTen}
    EMAIL: ${o.email}
    SĐT: ${o.sdt}
    ĐỊA CHỈ: ${o.diaChi}
    ------------------
    SẢN PHẨM:
    ${items}
    ------------------
    TỔNG: ${o.total.toLocaleString()}₫
  `);
}

const usersTableBody = document.querySelector("#usersTable tbody");

async function loadUsers() {
  const res = await fetch("http://localhost:3000/users");
  const users = await res.json();

  usersTableBody.innerHTML = users
    .map(
      (user) => `
      <tr>
        <td>${user.id}</td>
        <td>${user.hoTen}</td>
        <td>${user.email}</td>
        <td>${user.sdt}</td>
        <td>${user.role}</td>
      </tr>
    `
    )
    .join("");
}

// Lấy tất cả đơn hàng
async function fetchOrders() {
  const res = await fetch("http://localhost:3000/orders");
  return res.json();
}

// Lấy tất cả sản phẩm
async function fetchProducts() {
  const res = await fetch("http://localhost:3000/seaFoodProducts");
  return res.json();
}

// 1️⃣ Tổng sản phẩm đã đặt
async function getTotalProducts() {
  const orders = await fetchOrders();
  let total = 0;
  orders.forEach((order) => {
    order.cart.forEach((item) => {
      total += item.so_luong;
    });
  });
  document.getElementById("totalProducts").innerText = total;
  return total;
}

// 2️⃣ Tổng doanh thu
async function getTotalRevenue() {
  const orders = await fetchOrders();
  let totalRevenue = 0;

  orders.forEach((order) => {
    order.cart.forEach((product) => {
      totalRevenue += product.gia_giam * product.so_luong;
    });
  });

  document.getElementById("totalRevenue").innerText =
    totalRevenue.toLocaleString() + " VNĐ";
  return totalRevenue;
}

// 3 Tổng hàng tồn kho
async function getTotalStock() {
  const products = await fetchProducts();
  let total = 0;
  products.forEach((p) => {
    total += p.so_luong; // p.stock là số lượng tồn kho
  });
  document.getElementById("totalStock").innerText = total;
  return total;
}

// ==================== HÀM GỌI HIỂN THỊ ====================
async function updateStats() {
  await getTotalProducts();
  await getTotalRevenue();
  await getTotalStock(); // nếu có
}

// 3️⃣ Tính toán và hiển thị thống kê
async function renderStats() {
  const products = await fetchProducts();
  const orders = await fetchOrders();

  // Tổng sản phẩm đã đặt
  let totalProducts = 0;
  orders.forEach((order) => {
    order.cart.forEach((item) => (totalProducts += item.so_luong));
  });

  // Tổng doanh thu
  let totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  // Tổng hàng tồn kho
  let totalStock = products.reduce((sum, p) => sum + p.so_luong, 0);

  // Hiển thị
  document.getElementById("totalProducts").innerText = totalProducts;
  document.getElementById("totalRevenue").innerText =
    totalRevenue.toLocaleString() + " VNĐ";
  document.getElementById("totalStock").innerText = totalStock;

  // Biểu đồ doanh thu theo ngày
  const revenueByDate = {};
  orders.forEach((order) => {
    revenueByDate[order.date] = (revenueByDate[order.date] || 0) + order.total;
  });

  new Chart(document.getElementById("revenueChart"), {
    type: "line",
    data: {
      labels: Object.keys(revenueByDate),
      datasets: [
        {
          label: "Doanh thu theo ngày",
          data: Object.values(revenueByDate),
          backgroundColor: "rgba(54,162,235,0.2)",
          borderColor: "rgba(54,162,235,1)",
          fill: true,
        },
      ],
    },
    options: { scales: { y: { beginAtZero: true } } },
  });

  // Biểu đồ số sản phẩm bán theo loại
  const categorySales = {};
  orders.forEach((order) => {
    order.cart.forEach((item) => {
      const category = item.ten_loai;
      categorySales[category] = (categorySales[category] || 0) + item.so_luong;
    });
  });

  new Chart(document.getElementById("categoryChart"), {
    type: "bar",
    data: {
      labels: Object.keys(categorySales),
      datasets: [
        {
          label: "Số sản phẩm bán ra",
          data: Object.values(categorySales),
          backgroundColor: "rgba(255,159,64,0.5)",
          borderColor: "rgba(255,159,64,1)",
          borderWidth: 1,
        },
      ],
    },
    options: { scales: { y: { beginAtZero: true } } },
  });
}

// Gọi hàm render khi load trang
renderStats();

// Gọi hàm hiển thị khi load trang
updateStats();

loadUsers();

// Cho phép gọi từ HTML
window.deleteProduct = deleteProduct;
window.editProduct = editProduct;
window.deleteCategory = deleteCategory;
window.editCategory = editCategory;

// === KHỞI TẠO ===
loadProducts();
loadCategories();
loadOrders();
