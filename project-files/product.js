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

// Display username
var welcomeUser = document.getElementById('welcomeUser');
welcomeUser.textContent = 'Hello, ' + loggedInUser + '!';

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', function() {
    deleteCookie('loggedInUser');
    window.location.href = 'login.html';
});

// Back button functionality
document.getElementById('backBtn').addEventListener('click', function() {
    window.location.href = 'home.html';
});

// Get product ID from URL
var urlParams = new URLSearchParams(window.location.search);
var productId = urlParams.get('id');

var productDetailsDiv = document.getElementById('productDetails');
var loadingProduct = document.getElementById('loadingProduct');

// Fetch product details
if (productId) {
    fetch('https://fakestoreapi.com/products/' + productId)
        .then(function(response) {
            return response.json();
        })
        .then(function(product) {
            loadingProduct.style.display = 'none';
            displayProductDetails(product);
        })
        .catch(function(error) {
            console.log('Error loading product:', error);
            loadingProduct.textContent = 'Error loading product details. Please try again.';
        });
} else {
    loadingProduct.textContent = 'No product selected.';
}

// Display product details
function displayProductDetails(product) {
    // Create stars for rating
    var stars = '';
    var rating = Math.round(product.rating.rate);
    for (var i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '★';
        } else {
            stars += '☆';
        }
    }
    
    var html = '<div class="product-details-content">';
    html += '<div>';
    html += '<img src="' + product.image + '" alt="' + product.title + '" class="product-details-image">';
    html += '</div>';
    html += '<div class="product-details-info">';
    html += '<h2>' + product.title + '</h2>';
    html += '<div class="price">$' + product.price.toFixed(2) + '</div>';
    html += '<div class="category">Category: ' + product.category + '</div>';
    html += '<div class="rating">';
    html += '<span class="stars">' + stars + '</span>';
    html += '<span class="rating-count">(' + product.rating.count + ' reviews)</span>';
    html += '</div>';
    html += '<div class="description">' + product.description + '</div>';
    html += '</div>';
    html += '</div>';
    
    productDetailsDiv.innerHTML = html;
}
