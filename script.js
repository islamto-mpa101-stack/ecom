const productsSection = document.getElementById("products-section");
const wishlistSection = document.getElementById("wishlist-section");
const cartSection = document.getElementById("cart-section");

const productsContainer = document.getElementById("products");
const wishlistContainer = document.getElementById("wishlist");
const cartContainer = document.getElementById("cart");

const navProducts = document.getElementById("nav-products");
const navWishlist = document.getElementById("nav-wishlist");
const navCart = document.getElementById("nav-cart");

const wishlistCount = document.getElementById("wishlist-count");
const cartCount = document.getElementById("cart-count");

const searchInput = document.getElementById("search-input");

let products = [];
let wishlist = [];
let cart = [];


function showSection(section) {
    productsSection.classList.add("hidden");
    wishlistSection.classList.add("hidden");
    cartSection.classList.add("hidden");

    navProducts.classList.remove("active");
    navWishlist.classList.remove("active");
    navCart.classList.remove("active");

    if (section === "products") {
        productsSection.classList.remove("hidden");
        navProducts.classList.add("active");
    } 
    else if (section === "wishlist") {
        wishlistSection.classList.remove("hidden");
        navWishlist.classList.add("active");
    } 
    else if (section === "cart") {
        cartSection.classList.remove("hidden");
        navCart.classList.add("active");
    }
}

navProducts.onclick = () => showSection("products");
navWishlist.onclick = () => showSection("wishlist");
navCart.onclick = () => showSection("cart");


async function loadProducts() {
    const res = await fetch("https://fakestoreapi.com/products");
    products = await res.json();
    displayProducts();
}


function displayProducts(list = products) {
    productsContainer.innerHTML = "";
    list.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
           <div class="card">
                <img src="${p.image}" alt="" style="width:100px;height:100px;">
                <h3>${p.title}</h3>
                <p><strong>$${p.price}</strong></p>
           </div>

            <button class="btn btn-wishlist">Add to Wishlist</button>
            <button class="btn btn-cart">Add to Cart</button>
        `;

        card.querySelector(".btn-wishlist").onclick = () => {
             if (!wishlist.find(item => item.id === p.id)) {
                 wishlist.push(p);
                 updateWishlist();
             }
        };

        card.querySelector(".btn-cart").onclick = () => {
            if (!cart.find(item => item.id === p.id)) {
                 cart.push(p);
                 updateCart();
            }
        };
        
        productsContainer.appendChild(card);
    });
}


function updateWishlist() {
    wishlistCount.textContent = wishlist.length;
    wishlistContainer.innerHTML = "";
    wishlist.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${item.image}" alt="" style="width:100px;height:100px;">
            <h3>${item.title}</h3>
            <p><strong>$${item.price}</strong></p>
            <button class="btn btn-wishlist" style="background: crimson">Remove</button>
        `;

        card.querySelector("button").onclick = () => {
            wishlist = wishlist.filter(x => x.id !== item.id);
            updateWishlist();
        };

        wishlistContainer.appendChild(card);
    });
}


function updateCart() {
    cartCount.textContent = cart.length;
    cartContainer.innerHTML = "";
    cart.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${item.image}" alt="" style="width:100px;height:100px;">
            <h3>${item.title}</h3>
            <p><strong>$${item.price}</strong></p>
            <button class="btn btn-cart" style="background: crimson">Remove</button>    
        `;

        card.querySelector("button").onclick = () => {
            cart = cart.filter(x => x.id !== item.id);
            updateCart();
        };

        cartContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();
    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
});


loadProducts();
