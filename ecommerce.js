
//         
document.addEventListener("DOMContentLoaded", function () {
    // Login Form Handling
    document.getElementById("loginForm").addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission

        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        if (username === "admin" && password === "1234") { // Dummy login check
            alert("Login Successful!");
            window.location.href = "ecommerce.html"; // Redirect to homepage
        } else {
            alert("Invalid username or password. Try again.");
        }
    });

    // Cart Functionality
    let cart = [];
    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", (event) => {
            const id = event.target.getAttribute("data-id");
            const name = event.target.getAttribute("data-name");
            const price = event.target.getAttribute("data-price");

            addToCart(id, name, price);
        });
    });

    function addToCart(id, name, price) {
        let product = cart.find(item => item.id === id);

        if (product) {
            product.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        updateCartUI();
    }

    function updateCartUI() {
        let cartCount = document.getElementById("cart_count");
        cartCount.innerText = cart.reduce((total, item) => total + item.quantity, 0);
    }

    // Dropdown Handling for KIDS Menu
    let kidsMenu = document.getElementById("kids-menu");
    let kidsDropdown = document.getElementById("kids-dropdown");

    if (kidsMenu && kidsDropdown) {
        kidsMenu.addEventListener("click", function (event) {
            event.preventDefault(); // Prevent anchor jump
            kidsDropdown.classList.toggle("show");
        });

        // Close dropdown if clicked outside
        document.addEventListener("click", function (event) {
            if (!kidsMenu.contains(event.target) && !kidsDropdown.contains(event.target)) {
                kidsDropdown.classList.remove("show");
            }
        });
    } else {
        console.error("❌ 'kids-menu' or 'kids-dropdown' not found! Check your IDs.");
    }
});
// kids menuitems
// nav items displayed
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
  
    hamburger.addEventListener("click", function () {
      navMenu.classList.toggle("active"); // toggles display
    });
  });