const dresses = [
    {
        id: 1,
        name: "Maxi Dress",
        price: 1499,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
    },
    {
        id: 2,
        name: "Floral Dress",
        price: 1199,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
    },
    {
        id: 3,
        name: "Evening Dress",
        price: 1899,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500"
    },
    {
        id: 4,
        name: "Casual Dress",
        price: 999,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 5,
        name: "Anarkali Dress",
        price: 1699,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
    },
    {
        id: 6,
        name: "Party Wear",
        price: 1799,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
    },
    {
        id: 7,
        name: "Formal Dress",
        price: 1299,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    },
    {
        id: 8,
        name: "Western Dress",
        price: 1499,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500"
    }
];
const mensFormals = [
    {
        id: 15,
        name: "Formal Shirt",
        price: 999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 16,
        name: "Formal Pants",
        price: 1199,
        image: "https://imagescdn.vanheusenindia.com/img/app/product/4/40057065-21425942.jpg"
    },
    {
        id: 17,
        name: "Formal Blazer",
        price: 2499,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"
    },
    {
        id: 18,
        name: "Business Suit",
        price: 3999,
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500"
    },
    {
        id: 19,
        name: "Waistcoat",
        price: 1499,
        image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=500"
    },
    {
        id: 20,
        name: "Office Wear",
        price: 1799,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500"
    },
    {
        id: 21,
        name: "Formal Chinos",
        price: 1299,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
    },
    {
        id: 22,
        name: "Premium Suit",
        price: 4499,
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500"
    }
];
const accessories = [
    {
        id: 23,
        name: "Handbag",
        price: 1599,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 24,
        name: "Watch",
        price: 1499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 25,
        name: "Necklace",
        price: 899,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 26,
        name: "Sunglasses",
        price: 699,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 27,
        name: "Earrings",
        price: 499,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500"
    },
    {
        id: 28,
        name: "Leather Belt",
        price: 799,
        image: "https://images.unsplash.com/photo-1711443982852-b3df5c563448?fm=jpg&w=500"
    },
    {
        id: 29,
        name: "Wallet",
        price: 599,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"
    },
    {
        id: 30,
        name: "Bracelet",
        price: 699,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500"
    },
    {
        id: 31,
        name: "Scarf",
        price: 599,
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500"
    },
    {
        id: 32,
        name: "High Heels",
        price: 1299,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    },
    {
    id: 35,
    name: "Hair Clip",
    price: 299,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
    },
    {
    id: 36,
    name: "Pearl Gold Anklet",
    price: 399,
    image: "https://i.etsystatic.com/56220790/r/il/503c70/6920085795/il_1080xN.6920085795_39qx.jpg"
}
];

// WOMEN'S WEAR DISPLAY
const womenContainer = document.getElementById("products");

dresses.forEach(dress => {
    womenContainer.innerHTML += `
        <div class="card">
            <img src="${dress.image}" alt="${dress.name}">
            <h3>${dress.name}</h3>
            <p>₹${dress.price}</p>

            <button onclick="buyNow(${dress.id})">
                BUY NOW
            </button>

            <button class="add-cart-btn"
    onclick="addToCart(${dress.id}); this.classList.add('heart-active'); this.querySelector('.heart-icon').innerText='♥';">
    <span class="heart-icon">♡</span> ADD TO CART
            </button>
        </div>
    `;
}); 
const mensContainer =
    document.getElementById("mensProducts");

mensFormals.forEach(dress => {
    mensContainer.innerHTML += `
        <div class="card">
            <img src="${dress.image}">
            <h3>${dress.name}</h3>
            <p>₹${dress.price}</p>
            <button onclick="buyNow(${dress.id})">
                BUY NOW
            </button>
            <button class="add-cart-btn"
    onclick="addToCart(${dress.id}); this.classList.add('heart-active'); this.querySelector('.heart-icon').innerText='♥';">
    <span class="heart-icon">♡</span> ADD TO CART
            </button>
        </div>
    `;
});
// DISPLAY ACCESSORIES

const accessoryContainer =
    document.getElementById("accessoryProducts");

accessories.forEach(item => {
    accessoryContainer.innerHTML += `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="buyNow(${item.id})">
                BUY NOW
            </button>
            <button class="add-cart-btn"
    onclick="addToCart(${item.id}); this.classList.add('heart-active'); this.querySelector('.heart-icon').innerText='♥';">
    <span class="heart-icon">♡</span> ADD TO CART
            </button>
        </div>
    `;
});
let selectedDress = null;
let customerDetails = {};
let cartCount = 0;

let cart = [];

function addToCart(id) {

    const allProducts = [
        ...dresses,
        ...mensFormals,
        ...accessories
    ];

    const product = allProducts.find(
        item => Number(item.id) === Number(id)
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    cart.push(product);

    document.getElementById("cartCount").innerText =
        cart.length;

    displayCart();

    const msg = document.getElementById("cartMessage");

    if (msg) {
        msg.innerText = product.name + " added to cart! ♡";
        msg.style.display = "block";

        setTimeout(() => {
            msg.style.display = "none";
        }, 2000);
    }
}
// SHOW CART

function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

    displayCart();
}

// DISPLAY CART ITEMS

function displayCart() {

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is empty! ♡</p>";

        cartTotal.innerText = "Total: ₹0";
        return;
    }

    let total = 0;

cartItems.innerHTML = cart.map((item, index) => {
    total += Number(item.price);

    return `
        <div class="cart-product">
            <img src="${item.image}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="removeCartItem(${index})">
                REMOVE
            </button>
        </div>
    `;
}).join("");

cartTotal.innerText = "Total: ₹" + total.toLocaleString("en-IN");
}
displayCart();

// REMOVE PRODUCT

function removeCartItem(index) {

    cart.splice(index, 1);

    document.getElementById("cartCount").innerText =
        cart.length;

    displayCart();
}

// DISPLAY PRODUCTS

const productContainer = document.getElementById("products");

dresses.forEach(dress => {

    productContainer.innerHTML += `
        <div class="card">

            <img src="${dress.image}" alt="${dress.name}">

            <h3>${dress.name}</h3>

            <p>₹${dress.price.toLocaleString("en-IN")}</p>

            <button onclick="buyNow(${dress.id})">
                BUY NOW
            </button>
            <button class="add-cart-btn"
            onclick="addToCart(${dress.id})">
               ♡ ADD TO CART
            </button>
        </div>
    `;
});

function checkoutCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("customerModal").style.display = "flex";

    document.getElementById("selectedProduct").innerText =
        cart.map(item => item.name).join(", ");
}
 
document.getElementById("customerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    customerDetails = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
    };

    let total = cart.reduce(
        (sum, item) => sum + Number(item.price), 0
    );

    document.getElementById("paymentProduct").innerText =
        cart.map(item => item.name).join(", ");

    document.getElementById("paymentAmount").innerText =
        "Total Amount: ₹" + total.toLocaleString("en-IN");

    document.getElementById("customerModal").style.display = "none";

window.location.href = "https://rzp.io/rzp/JdUbR9lW";

});

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "https://rzp.io/rzp/JdUbR9lW";

}