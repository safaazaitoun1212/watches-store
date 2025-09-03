// ✅ إنشاء الكروت
let container1 = document.getElementById("products-container");

const products = [
  { name: "SWATCH", price: "$29.99", img: "images/p5.jpg" },
  { name: "CASIO", price: "$39.99", img: "images/p1.jpg" },
  { name: "PARADA", price: "$19.99", img: "images/p2.jpg" },
  { name: "LACOSTE", price: "$49.99", img: "images/p3.jpg" },
  { name: "SWATCH", price: "$29.99", img: "images/p4.jpg" },
  { name: "PARADA", price: "$39.99", img: "images/p3.jpg" },
  { name: "CASIO", price: "$19.99", img: "images/p5.jpg" },
  { name: "LACOSTE", price: "$49.99", img: "images/p1.jpg" }
];

products.forEach(product => {
  container1.innerHTML += `
    <!-- كارت منتج -->
   <div class="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center my-4">
  <div class="card shadow-sm" style="height: 450px; width: 250px;">
    <div style="height: 250px; overflow: hidden;">
          <img src="${product.img}" 
               class="card-img-top" 
               alt="${product.name}" 
               style="height: 100%; width: 100%; object-fit:cover;">
        </div>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text text-muted">Short description about the product goes here.</p>
          <div class="mt-auto">
            <p class="fw-bold text-primary">${product.price}</p>
            <div class="d-flex justify-content-between align-items-center">
              <!-- هنا مكان Add to Cart -->
              <a href="#" 
                 class="btn btn-sm btn-primary add-to-cart" 
                 data-name="${product.name}" 
                 data-price="${product.price}" 
                 data-img="${product.img}">
                 Add to Cart
              </a>
          
           <button class="btn btn-outline-danger btn-sm add-to-wishlist">
  <i class="fas fa-heart"></i>
</button>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
});

// ✅ التعامل مع تسجيل الدخول والـ navbar
document.addEventListener("DOMContentLoaded", function () {
let username = localStorage.getItem("loggedInUser");

  const welcomeUser = document.getElementById("welcomeUser");
  const cartIcon = document.getElementById("cartIcon");
  const loginIcon = document.getElementById("loginIcon");
  const registerIcon = document.getElementById("registerIcon");
  const logoutBtn = document.getElementById("logoutBtn");

  if (username) {
    welcomeUser.textContent = `Welcome, ${username}`;
    cartIcon.style.display = "block"; 
    logoutBtn.style.display = "block"; 
    loginIcon.style.display = "none"; 
    registerIcon.style.display = "none"; 
  } else {
    welcomeUser.textContent = "";
    cartIcon.style.display = "none"; 
    logoutBtn.style.display = "none"; 
    loginIcon.style.display = "block"; 
    registerIcon.style.display = "block"; 
  }

  // ✅ تسجيل الخروج
  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
localStorage.removeItem("loggedInUser");
localStorage.removeItem("isLoggedIn");

    window.location.href = "login.html"; 
  });
});





// ///////////////////////////////////////////////////////////
function updateCartDropdown() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartDropdown = document.getElementById("cartDropdown");

  // نحتفظ بالزرار الأخير فقط
  const goToCartButton = cartDropdown.querySelector("li:last-child");
  cartDropdown.innerHTML = "";
  
  // نضيف كل المنتجات
  cart.forEach(item => {
    const li = document.createElement("li");
    li.className = "d-flex justify-content-between align-items-center mb-2";
    li.innerHTML = `
      <span>${item.name} x ${item.quantity}</span>
      <span>${item.price}</span>
    `;
    cartDropdown.appendChild(li);
  });

  // نضيف زر "Go to Cart" في الآخر
  cartDropdown.appendChild(goToCartButton);
}

// تحديث العداد والـ Dropdown
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = totalItems;

  updateCartDropdown();
}

// عند الضغط على Add to Cart
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("add-to-cart")) {
    e.preventDefault();
    const product = {
      name: e.target.dataset.name,
      price: e.target.dataset.price,
      img: e.target.dataset.img
    };
    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(p => p.name === product.name);
    if (existing) existing.quantity++;
    else { product.quantity = 1; cart.push(product); }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }
});




function updateCartDropdown() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartDropdown = document.getElementById("cartDropdown");

  // نحتفظ بزر Go to Cart
  const goToCartButton = `
    <li class="text-center mt-2">
      <a href="cart.html" class="btn btn-primary w-100">Go to Cart</a>
    </li>
  `;

  cartDropdown.innerHTML = "";

  if (cart.length === 0) {
    cartDropdown.innerHTML = `<li class="text-center text-muted">Cart is empty</li>`;
    cartDropdown.innerHTML += goToCartButton;
    return;
  }

  // نضيف المنتجات مع + و -
  cart.forEach(item => {
    const li = document.createElement("li");
    li.className = "d-flex justify-content-between align-items-center mb-2";
    li.innerHTML = `
      <div>
        <span class="fw-bold">${item.name}</span><br>
        <small class="text-muted">${item.price}</small>
      </div>
      <div class="d-flex align-items-center">
        <button class="btn btn-sm btn-outline-danger me-3" onclick="event.stopPropagation(); changeQuantity('${item.name}', -1)">-</button>
        <span>${item.quantity}</span>
        <button class="btn btn-sm btn-outline-success ms-3" onclick="event.stopPropagation(); changeQuantity('${item.name}', 1)">+</button>
      </div>
    `;
    cartDropdown.appendChild(li);
  });

  // زر Go to Cart في الآخر
  cartDropdown.innerHTML += goToCartButton;
}

 
function changeQuantity(productName, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.map(item => {
    if (item.name === productName) {
      item.quantity += change;
      if (item.quantity < 1) item.quantity = 0;
    }
    return item;
  }).filter(item => item.quantity > 0);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
}


// تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});
const liBtn = document.createElement("li");
  liBtn.className = "text-center mt-2";
  liBtn.innerHTML = `<a href="cart.html" class="btn btn-primary w-100">Go to Cart</a>`;
  cartDropdown.appendChild(liBtn);

//   دا الجزء الخاص بالبحث 
// تعريف المتغير 
// المتغير اللي هيحدد طريقة البحث
let searchType = "brand"; // افتراضي

// التعامل مع اختيار من الـ dropdown
document.querySelectorAll(".search-option").forEach(option => {
  option.addEventListener("click", function(e) {
    e.preventDefault();
    searchType = this.dataset.type; // يا brand يا product
    document.getElementById("searchByBtn").textContent = "Search by " + searchType.toUpperCase();
  });
});

// البحث
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {
  let filter = searchInput.value.toLowerCase(); 
  let cards = document.querySelectorAll("#products-container .card"); 

  cards.forEach(card => {
    let title = card.querySelector(".card-title").textContent.toLowerCase(); // اسم المنتج (brand)
    let desc = card.querySelector(".card-text").textContent.toLowerCase();   // الوصف
    let price = card.querySelector(".fw-bold").textContent.toLowerCase();   // السعر

    let match = false;

    if (searchType === "brand") {
      match = title.includes(filter);
    } else if (searchType === "product") {
      match = desc.includes(filter) || price.includes(filter);
    }

    card.parentElement.style.display = match ? "block" : "none";
  });
});


// الزرار الاحمر بتاع القلب 

document.addEventListener("DOMContentLoaded", function () {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // نختار كل الأزرار بتاعت المفضلة
  document.querySelectorAll(".add-to-wishlist").forEach((btn, index) => {
    let product = products[index];

    // لو المنتج موجود أصلاً في المفضلة نخلي القلب أحمر من البداية
    let exists = wishlist.find(item => item.name === product.name);
    if (exists) {
      btn.classList.add("active-heart");
    }

    btn.addEventListener("click", function () {
      let exists = wishlist.find(item => item.name === product.name);
      if (!exists) {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        btn.classList.add("active-heart"); // ✅ يخلي القلب أحمر
      } else {
        // لو عايزة تديه خيار إلغاء المفضلة
        wishlist = wishlist.filter(item => item.name !== product.name);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        btn.classList.remove("active-heart"); // ✅ يشيل اللون الأحمر
      }
    });
  });
});
localStorage.setItem("wishlist", JSON.stringify(wishlist));
window.location.href = "cart.html"; // يفتح صفحة الكارت مباشرة
