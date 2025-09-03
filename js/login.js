// تعريف المتغيرات //
let container1 =document.getElementById("products-container")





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
    <div class="col-sm-6 col-md-4 col-lg-3">
      <div class="card shadow-sm" style="height: 450px; width: 250px;">
        
        <!-- صورة -->
        <div style="height: 250px; overflow: hidden;">
          <img src="${product.img}" 
               class="card-img-top" 
               alt="${product.name}" 
               style="height: 100%; width: 100%; object-fit:cover;">
        </div>

        <!-- محتوى -->
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text text-muted">Short description about the product goes here.</p>

          <div class="mt-auto">
            <p class="fw-bold text-primary">${product.price}</p>
            <div class="d-flex justify-content-between align-items-center">
              <!-- زرار -->
              <a href="#" class="btn btn-sm btn-primary">Add to Cart</a>
              <!-- أيقونة قلب -->
              <button class="btn btn-outline-danger btn-sm">
     <i class="fas fa-heart"></i>
              </button>
            </div>
          </div>
        </div>

      
 `;
});
// عرض اسم المستخدم في الـ header
const welcomeUser = document.getElementById("welcomeUser");
const isLoggedIn = localStorage.getItem("isLoggedIn");
const loggedInUser = localStorage.getItem("loggedInUser");

if (isLoggedIn === "true" && loggedInUser) {
    welcomeUser.textContent = "Welcome, " + loggedInUser;
    
    // 🟢 إخفاء زرار register/login
    document.getElementById("loginIcon").style.display = "none";
    document.getElementById("registerIcon").style.display = "none";
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const registeredUser = localStorage.getItem("registeredUser");
  const registeredPass = localStorage.getItem("registeredPass");

  if (username === registeredUser && password === registeredPass) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loggedInUser", username);

    alert("تم تسجيل الدخول بنجاح");
    window.location.href = "index.html"; // يحول للصفحة الرئيسية
  } else {
    alert("البيانات غير صحيحة");
  }
});
