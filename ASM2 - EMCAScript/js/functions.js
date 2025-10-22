// Render Menu
async function renDerMenu() {
  try {
    // 1️⃣ Gửi yêu cầu GET đến server
    const res = await fetch("http://localhost:3000/Links_arr");

    // 2️⃣ Kiểm tra phản hồi từ server có hợp lệ không
    if (!res.ok) {
      throw new Error(`Server trả lỗi: ${res.status} ${res.statusText}`);
    }

    const links = await res.json();

    let str = ``;
    links.forEach((link) => {
      str += ` <a href="loai.html?id=${link.id}" class="links__link">${link.ten_loai}</a>`;
    });

    document.querySelector(".links").innerHTML = str;
  } catch (err) {
    console.error("❌ Lỗi khi fetch dữ liệu:", err);
  }
}

// Render products
async function renderProducts() {
  try {
    const db = await fetch("http://localhost:3000/seaFoodProducts");
    const products = await db.json();

    const limit = products.slice(0, 10);

    document.querySelector(".category-seafood").innerHTML = limit
      .map((product) => {
        return `
    <div class="category-seafood__item">
      <i class="fa-regular fa-heart fa-heart__seafood"></i>
      <a href="chitiet.html?id=${product.id}">
        <img src="${product.hinh}" alt="${
          product.ten_sp
        }" class="category-seafood__icon" />
      </a>
      <h3 class="title-cahoi cahoisongkhoi">${product.ten_sp}</h3>
      <p class="desc-cahoi xuatxunauy">Xuất xứ: ${product.xuat_xu}</p>
      <p class="money money10">${product.gia.toLocaleString("vi-VN")} đ</p>
      <div class="chitietvagiohang" onclick="addToCart(${product.id})">
        <i class="fa-solid fa-cart-plus fa-cart-plus--haisan "></i>
        <i class="fa-solid fa-eye fa-eye--haisan"></i>
      </div>
    </div>
  `;
      })
      .join("");
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

// Render products Cool

async function renderProductsCool() {
  try {
    const getdb = await fetch("http://localhost:3000/seaFoodProducts");

    const changedb = await getdb.json();

    let str = "";

    let products = changedb.filter(
      (item) => item.ten_loai === "Hải sản đông lạnh"
    );

    products.forEach((sp) => {
      str += `<div class="product-flash">
                  <!-- left -->
                  <div class="product-flash__left">
                    <div class="giamgia-yeuthich">
                      <i class="fa-regular fa-heart fa-heart-flashsale"></i>
                    </div>
                    <img
                      src="${sp.hinh}"
                      alt="${sp.ten_sp}"
                      class="donglanhcahoi"
                      style="width: 150px; height: 150px"
                    />
                  </div>
                  <!-- right -->
                  <div class="haisandonglanh">
                    <h3 class="haisandonglanh__title-cahoi">${sp.ten_sp}</h3>
                    <p class="haisandonglanh__desc-cahoi">Xuất xứ: ${
                      sp.xuat_xu
                    }</p>
                    <p class="haisandonglanh__money">${sp.gia.toLocaleString(
                      "vi"
                    )}</p>
                  </div>
                </div>`;
    });
    document.getElementsByClassName("category-seafood-donglanh")[0].innerHTML =
      str;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

// Render products nhap khau
async function renderProductsNhapKhau(id) {
  try {
    const getItems = await fetch("http://localhost:3000/seaFoodProducts");

    const changeItems = await getItems.json();

    console.log(changeItems);

    let str = "";

    changeItems.forEach((sp) => {
      if (sp.id_loai === id) {
        str += `
                <div class="product-flash">
                  <!-- left -->
                  <div class="product-flash__left">
                    <div class="giamgia-yeuthich">
                      <i class="fa-regular fa-heart fa-heart-flashsale"></i>
                    </div>
                    <img src="${sp.hinh}" alt="${
          sp.ten_sp
        }" class="donglanhcahoi" style="width: 150px; height: 150px;">
                  </div>
                  <!-- right -->
                  <div class="haisandonglanh">
                    <h3 class="haisandonglanh__title-cahoi">${sp.ten_sp}</h3>
                    <p class="haisandonglanh__desc-cahoi">Xuất xứ: ${
                      sp.xuat_xu
                    }</p>
                    <p class="haisandonglanh__money">${sp.gia.toLocaleString(
                      "vi"
                    )}</p>
                  </div>
                </div>`;
      }
    });

    document.getElementById("category-haisannhapkhau").innerHTML = str;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

// Render categories products
async function renDerCategories() {
  try {
    const getdata = await fetch("http://localhost:3000/categories");
    console.log(getdata);

    const exportdb = await getdata.json();

    document.querySelector(".product-category-all").innerHTML = exportdb
      .map(
        (sp) => `<div class="product-category">
                <figure>
                  <img
                    src="./icons/icon-product.webp"
                    alt=""
                    class="product-category__icon"
                  />
                </figure>
                <a href="sanpham.html?id=${sp.id}"><p class="box-categories__desc">${sp.ten_loai}</p></a>
              </div>`
      )
      .join("");
  } catch (error) {
    console.log(`Loi ban gap phai la: ${error}`);
  }
}

// Render products detailed
async function renDerProductsDetail(id) {
  const getdt = await fetch("http://localhost:3000/seaFoodProducts");

  const renderDetail = await getdt.json();

  console.log(renderDetail);

  const sp = renderDetail.find((sp) => sp.id == id);
  console.log(id);
  console.log(sp);

  const str = `
    <div class="chitietproducts-left">
      <figure>
        <img src="${sp.hinh}" alt="${
    sp.ten_sp
  }" class="chitietproducts-left__banner" />
      </figure>
      <div class="cachinhanhbanner">
        ${sp.hinh_phu
          .map(
            (img) =>
              `<figure><img src="${img}" alt="${sp.ten_sp}" class="cachinhanhbanner__logo" /></figure>`
          )
          .join("")}
      </div>
    </div>
    <div class="chitietproducts-right">
      <h3 class="chitietproducts-right__title">${sp.ten_sp}</h3>
      <div class="chitietproducts-right__giagiam">
        <div class="chitietproducts-right__giagoc">
          <p class="chitietproducts-right__desc">${sp.gia.toLocaleString(
            "vi-VN"
          )} đ</p>
          <p class="chitietproducts-right__desc2">${sp.gia_goc.toLocaleString(
            "vi-VN"
          )} đ</p>
        </div>
        <p class="chitietproducts-right__desc3">Tiết kiệm: <span class="chitietproducts-right__70000">${sp.tiet_kiem.toLocaleString(
          "vi-VN"
        )}₫</span></p>
        <p class="chitietproducts-right__desc4"><span class="chitietproducts-right__quycach">Quy cách:</span> ${
          sp.quycach
        }</p>
        <p class="chitietproducts-right__desc4"><span class="chitietproducts-right__quycach">Tình trạng:</span> ${
          sp.tinh_trang
        }</p>
        <p class="chitietproducts-right__desc4"><span class="chitietproducts-right__quycach">Xuất xứ:</span> ${
          sp.xuat_xu
        }</p>
        <p class="chitietproducts-right__desc4"><span class="chitietproducts-right__quycach">HSD, bảo quản:</span> ${
          sp.hsd_baoquan
        }</p>
        <p class="chitietproducts-right__desc4"><span class="chitietproducts-right__quycach">Lưu ý:</span> ${
          sp.luu_y
        }</p>

        <div class="soluong soluong2">
          <span class="soluong__sl">Số lượng: </span>
          <div class="soluong__tanggiamsoluong">
            <div class="soluong__decrease">
              <i class="fa-solid fa-minus"></i>
            </div>
            <p class="soluong__number">1</p>
            <div class="soluong__increase">
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>
        </div>

        <div class="muangay">
          <div class="muangay__cart">
            <i class="fa-solid fa-cart-plus"></i>
          </div>
          <button class="muangay__btn" onclick="addtocart(${
            sp.id
          })">Mua ngay</button>
        </div>
      </div>
    </div>
  `;

  document.querySelector(".chitietproducts").innerHTML = str;
}

// Render productsPage
async function renderProductsPage(id) {
  try {
    const getItems = await fetch("http://localhost:3000/seaFoodProducts");

    const changeItems = await getItems.json();

    console.log(changeItems);

    let str = "";

    changeItems.forEach((sp) => {
      if (sp.id_loai === id) {
        str += `
                <div class="product-flash">
                  <!-- left -->
                  <div class="product-flash__left">
                    <div class="giamgia-yeuthich">
                      <i class="fa-regular fa-heart fa-heart-flashsale"></i>
                    </div>
                    <img src="${sp.hinh}" alt="${
          sp.ten_sp
        }" class="donglanhcahoi" style="width: 150px; height: 150px;">
                  </div>
                  <!-- right -->
                  <div class="haisandonglanh">
                    <h3 class="haisandonglanh__title-cahoi">${sp.ten_sp}</h3>
                    <p class="haisandonglanh__desc-cahoi">Xuất xứ: ${
                      sp.xuat_xu
                    }</p>
                    <p class="haisandonglanh__money">${sp.gia.toLocaleString(
                      "vi"
                    )}</p>
                  </div>
                </div>`;
      }
    });

    document.querySelector(".hanggiatot__boxitems").innerHTML = str;
    let widthAll = document.querySelectorAll(".product-flash");
    let btnLeft = document.querySelector(".controls__btnleft");
    let btnRight = document.querySelector(".controls__btnright");
    const visibleCount = 3;
    let track = document.querySelector(".hanggiatot__boxitems");
    let currentIndex = 0;
    let width = 390;

    // --- Khởi tạo trạng thái ban đầu ---
    btnLeft.style.opacity = "0.3";
    btnLeft.style.pointerEvents = "none";

    // --- Khi click nút phải ---
    btnRight.addEventListener("click", () => {
      if (currentIndex < widthAll.length - visibleCount) {
        currentIndex++;
        track.style.transform = `translateX(-${currentIndex * width}px)`;
      }

      // Kiểm tra trạng thái nút sau khi click
      if (currentIndex >= widthAll.length - visibleCount) {
        btnRight.style.opacity = "0.3";
        btnRight.style.pointerEvents = "none";
      } else {
        btnRight.style.opacity = "1";
        btnRight.style.pointerEvents = "auto";
      }

      if (currentIndex === 0) {
        btnLeft.style.opacity = "0.3";
        btnLeft.style.pointerEvents = "none";
      } else {
        btnLeft.style.opacity = "1";
        btnLeft.style.pointerEvents = "auto";
      }
    });

    // --- Khi click nút trái ---
    btnLeft.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        track.style.transform = `translateX(-${currentIndex * width}px)`;
      }

      // Kiểm tra trạng thái nút sau khi click
      if (currentIndex === 0) {
        btnLeft.style.opacity = "0.3";
        btnLeft.style.pointerEvents = "none";
      } else {
        btnLeft.style.opacity = "1";
        btnLeft.style.pointerEvents = "auto";
      }

      if (currentIndex >= widthAll.length - visibleCount) {
        btnRight.style.opacity = "0.3";
        btnRight.style.pointerEvents = "none";
      } else {
        btnRight.style.opacity = "1";
        btnRight.style.pointerEvents = "auto";
      }
    });
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

async function renDerProductsSeaFoodCool() {
  try {
    const importdata = await fetch("http://localhost:3000/seaFoodProducts");

    const exportdata = await importdata.json();

    let listItems = exportdata.filter(
      (sp) => sp.ten_loai == "Hải sản đông lạnh"
    );
    let str = "";
    listItems.forEach((item) => {
      str += `
    <div class="category-seafood__item">
      <i class="fa-regular fa-heart fa-heart__seafood"></i>
      <a href="chitiet.html?id=${item.id}">
        <img src="${item.hinh}" alt="${
        item.ten_sp
      }" class="category-seafood__icon" />
      </a>
      <h3 class="title-cahoi cahoisongkhoi">${item.ten_sp}</h3>
      <p class="desc-cahoi xuatxunauy">Xuất xứ: ${item.xuat_xu}</p>
      <p class="money money10">${item.gia.toLocaleString("vi-VN")} đ</p>
      <div class="chitietvagiohang" onclick="addToCart(${item.id})">
        <i class="fa-solid fa-cart-plus fa-cart-plus--haisan"></i>
        <i class="fa-solid fa-eye fa-eye--haisan"></i>
      </div>
    </div>
  `;
    });

    document.querySelector(".lists-bottom").innerHTML = str;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

// async function renDerProductsByPrice() {
//   try {
//     const importdata = await fetch("http://localhost:3000/seaFoodProducts");

//     const exportdata = await importdata.json();

//     let listItems = exportdata.filter((sp) => {
//       if (sp.ten_loai == "Hải sản đông lạnh" && sp.gia <= 500000) return true;
//       else {
//         return false;
//       }
//     });

//     let str = "";
//     listItems.forEach((item) => {
//       str += `
//     <div class="category-seafood__item">
//       <i class="fa-regular fa-heart fa-heart__seafood"></i>
//       <a href="chitiet.html?id=${item.id}">
//         <img src="${item.hinh}" alt="${
//         item.ten_sp
//       }" class="category-seafood__icon" />
//       </a>
//       <h3 class="title-cahoi cahoisongkhoi">${item.ten_sp}</h3>
//       <p class="desc-cahoi xuatxunauy">Xuất xứ: ${item.xuat_xu}</p>
//       <p class="money money10">${item.gia.toLocaleString("vi-VN")} đ</p>
//       <div class="chitietvagiohang" onclick="addToCart(${item.id})">
//         <i class="fa-solid fa-cart-plus fa-cart-plus--haisan"></i>
//         <i class="fa-solid fa-eye fa-eye--haisan"></i>
//       </div>
//     </div>
//   `;
//     });

//     document.querySelector(".lists-bottom").innerHTML = str;
//   } catch (error) {
//     console.error("❌ Lỗi khi fetch dữ liệu:", error);
//   }
// }

// let price500 = document.querySelector(".price-500000");
// console.log(price500);

// price500.addEventListener("click", renDerProductsByPrice);

let isFiltered = false;
async function getAllProducts() {
  try {
    const res = await fetch("http://localhost:3000/seaFoodProducts");
    const dt = await res.json();
    return dt;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

async function renderProducts2(products) {
  const html = products
    .map(
      (sp) => `
    <div class="category-seafood__item">
      <i class="fa-regular fa-heart fa-heart__seafood"></i>
      <a href="chitiet.html?id=${sp.id}">
        <img src="${sp.hinh}" alt="${
        sp.ten_sp
      }" class="category-seafood__icon" />
      </a>
      <h3 class="title-cahoi cahoisongkhoi">${sp.ten_sp}</h3>
      <p class="desc-cahoi xuatxunauy">Xuất xứ: ${sp.xuat_xu}</p>
      <p class="money money10">${sp.gia.toLocaleString("vi-VN")} đ</p>
      <div class="chitietvagiohang" onclick="addToCart(${sp.id})">
        <i class="fa-solid fa-cart-plus fa-cart-plus--haisan"></i>
        <i class="fa-solid fa-eye fa-eye--haisan"></i>
      </div>
    </div>
  `
    )
    .join("");

  document.querySelector(".lists-bottom").innerHTML = html;
}

async function handleFilterByPrice() {
  const data = await getAllProducts();
  const coldSeafood = data.filter((sp) => sp.ten_loai === "Hải sản đông lạnh");

  const checkboxes = document.querySelectorAll(
    ".chonmucgia input[type='checkbox']"
  );

  // Lấy các khoảng giá được chọn
  const selectedRanges = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => ({
      min: Number(cb.dataset.min),
      max: Number(cb.dataset.max),
    }));

  // Nếu không chọn gì => hiển thị tất cả
  if (selectedRanges.length === 0) {
    renderProducts2(coldSeafood);
    return;
  }

  // Lọc theo ít nhất một khoảng giá
  const filtered = coldSeafood.filter((sp) =>
    selectedRanges.some((range) => sp.gia >= range.min && sp.gia <= range.max)
  );

  renderProducts2(filtered);
}

// Gán sự kiện cho tất cả checkbox
document
  .querySelectorAll(".chonmucgia input[type='checkbox']")
  .forEach((checkbox) => {
    checkbox.addEventListener("change", handleFilterByPrice);
  });

// Render lần đầu (hiển thị toàn bộ)
(async () => {
  const data = await getAllProducts();
  const coldSeafood = data.filter((sp) => sp.ten_loai === "Hải sản đông lạnh");
  renderProducts(coldSeafood);
})();

async function hienspTheoID(id) {
  try {
    const res = await fetch("http://localhost:3000/seaFoodProducts");
    const res2 = await fetch("http://localhost:3000/categories");
    const dt = await res.json();
    const dt2 = await res2.json();

    const products = dt.filter((item) => item.id_loai == id);
    const categories = dt2.filter((category) => category.id == id);

    document.querySelector(".lists-top").innerHTML = categories
      .map(
        (
          nameCategory
        ) => ` <h3 class="lists-top__title">${nameCategory.ten_loai}</h3>
              <div class="lists-top-option">
                <form action="">
                  <label for="sort" style="margin-right: 10px"
                    >Sắp xếp theo:</label
                  >
                  <select id="sort" name="sort">
                    <option value="az">Mặc định</option>
                    <option value="az">A - Z</option>
                    <option value="za">Z - A</option>
                    <option value="price-asc">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                  </select>
                </form>
              </div>`
      )
      .join("");
    let str = "";

    products.forEach((sp) => {
      return (str += `
    <div class="category-seafood__item">
      <i class="fa-regular fa-heart fa-heart__seafood"></i>
      <a href="chitiet.html?id=${sp.id}">
        <img src="${sp.hinh}" alt="${
        sp.ten_sp
      }" class="category-seafood__icon" />
      </a>
      <h3 class="title-cahoi cahoisongkhoi">${sp.ten_sp}</h3>
      <p class="desc-cahoi xuatxunauy">Xuất xứ: ${sp.xuat_xu}</p>
      <p class="money money10">${sp.gia.toLocaleString("vi-VN")} đ</p>
      <div class="chitietvagiohang" onclick="addToCart(${sp.id})">
        <i class="fa-solid fa-cart-plus fa-cart-plus--haisan"></i>
        <i class="fa-solid fa-eye fa-eye--haisan"></i>
      </div>
    </div>
  `);
    });

    document.querySelector(".lists-bottom").innerHTML = str;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu:", error);
  }
}

//  Hàm lấy toàn bộ dữ liệu từ API
async function getAllProducts() {
  try {
    const res = await fetch("http://localhost:3000/seaFoodProducts");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("❌ Lỗi khi fetch dữ liệu sản phẩm:", error);
    return [];
  }
}

// Hàm thêm vào giỏ hàng
const addtocart = async (id, so_luong = 1) => {
  const products = await getAllProducts(); // lấy dữ liệu từ server
  const sp = products.find((item) => item.id == id);

  if (!sp) {
    alert("Không tìm thấy sản phẩm!");
    return;
  }

  // Gắn số lượng
  sp["so_luong"] = so_luong;

  // Lấy giỏ hàng từ localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Kiểm tra xem sản phẩm đã tồn tại chưa
  let index = cart.findIndex((item) => item.id == id);
  if (index >= 0) {
    cart[index].so_luong += so_luong;
  } else {
    cart.push(sp);
  }

  // Cập nhật lại localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`🛒 Đã thêm "${sp.ten_sp}" vào giỏ hàng!`);
};

//  Hiển thị giỏ hàng
const hiengiohang = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    document.querySelector(".giohang").innerHTML = `
      <h2 class='cartempty'>Chưa có sản phẩm nào</h2>
    `;
    document.querySelector(".thanhtoan").innerHTML = "";
    return;
  }

  document.querySelector(".giohang").innerHTML = `
    ${cart_header()}
    ${cart_body(cart)}
  `;
  document.querySelector(".thanhtoan").innerHTML = `${cart_tong(cart)}`;
};

//  Header giỏ hàng
const cart_header = () => `
  <div class="thongtingiohang">
    <h3 class="thongtingiohang__title">Thông tin sản phẩm</h3>
    <div class="canchinh2">
      <h3 class="thongtingiohang__title">Đơn giá</h3>
      <h3 class="thongtingiohang__title">Số lượng</h3>
      <h3 class="thongtingiohang__title">Thành tiền</h3>
    </div>
  </div>
`;

//  Body giỏ hàng
const cart_body = (cart) =>
  cart
    .map(
      (sp, index) => `
    <div class="thongtingiohang2">
      <div class="thongtingiohang2__infor">
        <img src="${sp.hinh}" alt="${
        sp.ten_sp
      }" class="thongtingiohang2__img" />
        <div class="thongtingiohang2__desc">
          <p class="thongtingiohang2__desc2">${sp.ten_sp}</p>
          <span class="thongtingiohang2__xoa" onclick="removeItem(${index})">Xóa</span>
        </div>
      </div>

      <div class="canchinh">
        <span class="thongtingiohang2__title abv">
          ${Number(sp.gia_giam || sp.gia).toLocaleString("vi-VN")} đ
        </span>

        <div class="soluong">
          <div class="soluong__tanggiamsoluong">
            <div class="soluong__decrease" onclick="decreaseQty(${index})">
              <i class="fa-solid fa-minus"></i>
            </div>
            <p class="soluong__number">${sp.so_luong}</p>
            <div class="soluong__decrease" onclick="increaseQty(${index})">
              <i class="fa-solid fa-plus"></i>
            </div>
          </div>
        </div>

        <span class="thongtingiohang2__title">
          ${(sp.so_luong * (sp.gia_giam || sp.gia)).toLocaleString("vi-VN")} đ
        </span>
      </div>
    </div>
  `
    )
    .join("");

//  Tính tổng
const cart_tong = (cart) => {
  let tong_so_luong = 0;
  let tong_tien = 0;

  cart.forEach((sp) => {
    tong_so_luong += sp.so_luong;
    tong_tien += sp.so_luong * (sp.gia_giam || sp.gia);
  });

  return `
    <div class="thanhtoan">
      <div class="thanhtoan__tongtien">
        <p class="thanhtoan__tongtien1">Tổng tiền:</p>
        <p class="thanhtoan__number">${tong_tien.toLocaleString("vi-VN")} đ</p>
      </div>
      <div class="thanhtoan__pay">
        <button class="thanhtoan__payment" onclick="window.location.href='thanhtoan.html'">
          Thanh toán
        </button>
      </div>
    </div>
  `;
};

//  Giảm số lượng
function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index]) {
    if (cart[index].so_luong > 1) {
      cart[index].so_luong--;
    } else {
      cart.splice(index, 1);
    }
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  hiengiohang();
}

//  Tăng số lượng
function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index]) {
    cart[index].so_luong++;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  hiengiohang();
}

//  Xóa sản phẩm
const removeItem = (index) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  hiengiohang();
};

//  Khi trang load, hiển thị giỏ hàng
document.addEventListener("DOMContentLoaded", hiengiohang);
