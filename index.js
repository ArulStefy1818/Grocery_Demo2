/* ================= ADVANCED LOADER JS ================= */

window.addEventListener("load", () => {

  const loader =
  document.querySelector(".loader-wrapper");

  /* PREVENT SCROLL WHILE LOADING */

  document.body.style.overflow = "hidden";

  /* LOADER HIDE */

  setTimeout(() => {

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition =
    "all 1s ease";

    /* ENABLE SCROLL */

    document.body.style.overflow = "auto";

  }, 2000);

});

/* ================= OPTIONAL DOT EFFECT ================= */

const dots =
document.querySelectorAll(".dots span");

dots.forEach((dot, index) => {

  dot.addEventListener("animationiteration", () => {

    dot.style.transform =
    "scale(1.3)";

    setTimeout(() => {

      dot.style.transform =
      "scale(1)";

    }, 150);

  });

});

/* ================= CART SYSTEM ================= */

const addButtons =
document.querySelectorAll(".add-cart-btn");

const plusButtons =
document.querySelectorAll(".plus");

const minusButtons =
document.querySelectorAll(".minus");

/* CART */

let cartCount = 0;

/* CART TEXT */

const cartText =
document.querySelector(
".icon-box:last-child span"
);

/* ================= ADD BUTTON ================= */

addButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    /* HIDE ADD BUTTON */

    button.style.display = "none";

    /* SHOW QUANTITY BOX */

    const qtyBox =
    button.parentElement.querySelector(".qty-box");

    qtyBox.classList.remove("hidden");

    /* DEFAULT QTY */

    const qty =
    qtyBox.querySelector(".qty");

    qty.innerText = 1;

    /* UPDATE CART */

    cartCount++;

    updateCart();

  });

});

/* ================= PLUS BUTTON ================= */

plusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyElement =
    button.parentElement.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    qty++;

    qtyElement.innerText = qty;

    /* UPDATE CART */

    cartCount++;

    updateCart();

    /* ANIMATION */

    button.parentElement.classList.add("active-cart");

    setTimeout(()=>{

      button.parentElement.classList.remove("active-cart");

    },300);

  });

});

/* ================= MINUS BUTTON ================= */

minusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyBox =
    button.parentElement;

    const qtyElement =
    qtyBox.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    /* DECREASE */

    if(qty > 1){

      qty--;

      qtyElement.innerText = qty;

      cartCount--;

    }

    /* REMOVE ITEM */

    else{

      qtyBox.classList.add("hidden");

      const addButton =
      qtyBox.parentElement.querySelector(
      ".add-cart-btn"
      );

      addButton.style.display = "block";

      cartCount--;

    }

    /* FIX NEGATIVE */

    if(cartCount < 0){

      cartCount = 0;
    }

    /* UPDATE CART */

    updateCart();

  });

});

/* ================= UPDATE CART ================= */

function updateCart(){

  cartText.innerText =
  `Cart (${cartCount})`;

}

/* ================= SEARCH FILTER ================= */

const searchInput =
document.querySelector(".search-box input");

const products =
document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",()=>{

  let value =
  searchInput.value.toLowerCase();

  products.forEach((product)=>{

    let title =
    product.querySelector("h3")
    .innerText
    .toLowerCase();

    if(title.includes(value)){

      product.style.display = "block";
    }

    else{

      product.style.display = "none";
    }

  });

});

 

/* ================= HERO AUTO SLIDER ================= */

const banners =
document.querySelectorAll(".banner");

let currentBanner = 0;

setInterval(()=>{

  banners.forEach((banner)=>{

    banner.style.opacity = "0.5";

  });

  banners[currentBanner].style.opacity = "1";

  currentBanner++;

  if(currentBanner >= banners.length){

    currentBanner = 0;
  }

},3000);

/* ================= PAGE LOAD ANIMATION ================= */

window.addEventListener("load",()=>{

  document.body.classList.add("loaded");

});

/* ================= SMOOTH SCROLL ================= */

document.documentElement.style.scrollBehavior =
"smooth";

 

let cart = JSON.parse(localStorage.getItem("cart")) || {};

function addToCart(name, price) {
  if (!cart[name]) {
    cart[name] = { price: price, qty: 1 };
  } else {
    cart[name].qty += 1;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}