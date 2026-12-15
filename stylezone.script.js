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

let selectedDress = null;
let customerDetails = {};
let cartCount = 0;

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

        </div>
    `;
});

// SHOP NOW

function goToCollection() {
    document.getElementById("collections")
        .scrollIntoView({ behavior: "smooth" });
}

// BUY NOW

function buyNow(id) {

    selectedDress = dresses.find(dress => dress.id === id);

    document.getElementById("selectedProduct").innerText =
        selectedDress.name + " - ₹" + selectedDress.price;

    document.getElementById("customerModal").style.display = "flex";
}

// CLOSE CUSTOMER FORM

function closeForm() {
    document.getElementById("customerModal").style.display = "none";
}

// CUSTOMER DETAILS

document.getElementById("customerForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    customerDetails = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim()
    };

    if (!/^[0-9]{10}$/.test(customerDetails.phone)) {
        alert("Enter a valid 10-digit phone number.");
        return;
    }

    closeForm();

    document.getElementById("paymentProduct").innerText =
        selectedDress.name;

    document.getElementById("paymentAmount").innerText =
        "₹" + selectedDress.price.toLocaleString("en-IN");

    document.getElementById("paymentModal").style.display = "flex";
});

// CLOSE PAYMENT

function closePayment() {
    document.getElementById("paymentModal").style.display = "none";
}

// DEMO ORDER PLACEMENT

function placeOrder() {

    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    document.getElementById("paymentModal").style.display = "none";

    document.getElementById("orderCustomer").innerText =
        "Thank you, " + customerDetails.name + "!";

    document.getElementById("successModal").style.display = "flex";

    document.getElementById("customerForm").reset();
}

// CONTINUE SHOPPING

function continueShopping() {

    document.getElementById("successModal").style.display = "none";

    document.getElementById("collections")
        .scrollIntoView({ behavior: "smooth" });
}
const razorpayTestLink=
"https://rzp.io/rzp/MiDeqJj";
function paynow()
   window.location.href=razorpayTestLink;
}