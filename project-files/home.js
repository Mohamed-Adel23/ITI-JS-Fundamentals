// Cookie utility functions
function getCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Check if user is logged in
var loggedInUser = getCookie('loggedInUser');
if (!loggedInUser) {
    window.location.href = 'login.html';
}

// Display welcome message
var welcomeUser = document.getElementById('welcomeUser');
welcomeUser.textContent = 'Hello, ' + loggedInUser + '!';

var loginMessage = getCookie('loginMessage');
if (loginMessage) {
    var welcomeMessageDiv = document.getElementById('welcomeMessage');
    welcomeMessageDiv.textContent = loginMessage;
    deleteCookie('loginMessage');
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', function() {
    deleteCookie('loggedInUser');
    window.location.href = 'login.html';
});

// ============ CAROUSEL FUNCTIONALITY ============
var carouselImages = [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
];

var currentSlide = 0;
var carouselInner = document.getElementById('carouselInner');
var carouselDots = document.getElementById('carouselDots');

// Initialize carousel
function initCarousel() {
    // Create carousel items
    for (var i = 0; i < carouselImages.length; i++) {
        var carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item';
        
        var img = document.createElement('img');
        img.src = carouselImages[i];
        img.alt = 'Slide ' + (i + 1);
        
        carouselItem.appendChild(img);
        carouselInner.appendChild(carouselItem);
        
        // Create dots
        var dot = document.createElement('span');
        dot.className = 'dot';
        if (i === 0) dot.className += ' active';
        dot.setAttribute('data-slide', i);
        dot.addEventListener('click', function() {
            goToSlide(parseInt(this.getAttribute('data-slide')));
        });
        carouselDots.appendChild(dot);
    }
}

// Go to specific slide
function goToSlide(n) {
    currentSlide = n;
    if (currentSlide >= carouselImages.length) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = carouselImages.length - 1;
    }
    
    var offset = -currentSlide * 100;
    carouselInner.style.transform = 'translateX(' + offset + '%)';
    
    // Update dots
    var dots = document.querySelectorAll('.dot');
    for (var i = 0; i < dots.length; i++) {
        dots[i].className = 'dot';
    }
    dots[currentSlide].className = 'dot active';
}

// Auto slide using setInterval
function startAutoSlide() {
    setInterval(function() {
        currentSlide++;
        goToSlide(currentSlide);
    }, 3000); // Change slide every 3 seconds
}

// Initialize carousel
initCarousel();
startAutoSlide();

// ============ PRODUCTS FUNCTIONALITY ============
var productsGrid = document.getElementById('productsGrid');
var loadingProducts = document.getElementById('loadingProducts');

// Fetch products from Fake Store API
function loadProducts() {
    fetch('https://fakestoreapi.com/products?limit=8')
        .then(function(response) {
            return response.json();
        })
        .then(function(products) {
            loadingProducts.style.display = 'none';
            displayProducts(products);
        })
        .catch(function(error) {
            console.log('Error loading products:', error);
            loadingProducts.textContent = 'Error loading products. Please try again later.';
        });
}

// Display products
function displayProducts(products) {
    productsGrid.innerHTML = '';
    
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        var productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    }
}

// Create product card
function createProductCard(product) {
    var card = document.createElement('div');
    card.className = 'product-card';
    card.addEventListener('click', function() {
        window.location.href = 'product.html?id=' + product.id;
    });
    
    var img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.className = 'product-image';
    
    var info = document.createElement('div');
    info.className = 'product-info';
    
    var name = document.createElement('div');
    name.className = 'product-name';
    name.textContent = product.title;
    
    var price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = '$' + product.price.toFixed(2);
    
    info.appendChild(name);
    info.appendChild(price);
    card.appendChild(img);
    card.appendChild(info);
    
    return card;
}

// Load products on page load
loadProducts();
