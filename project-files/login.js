// Cookie utility functions
function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    // Encode the value to handle special characters
    var encodedValue = encodeURIComponent(value);
    document.cookie = name + "=" + encodedValue + expires + "; path=/";
}

function getCookie(name) {
    var nameEQ = name + "=";
    console.log(document.cookie)
    var cookies = document.cookie.split(';');
    
    for (var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i];
        // Remove leading spaces
        while (cookie.charAt(0) == ' ') {
            cookie = cookie.substring(1);
        }
        // Check if this cookie matches
        if (cookie.indexOf(nameEQ) == 0) {
            var value = cookie.substring(nameEQ.length);
            console.log(decodeURIComponent(value))
            // Decode the value
            return decodeURIComponent(value);
        }
    }
    return null;
}

// Show message function
function showMessage(message, type) {
    var messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = 'message ' + type;
}

// Check if user is already logged in
var loggedInUser = getCookie('loggedInUser');
if (loggedInUser) {
    window.location.href = 'home.html';
}

// Check if redirected from signup
var params = new URLSearchParams(window.location.search);
if (params.get('registered') === 'true') {
    showMessage('Registration successful! Please login.', 'success');
}

// Handle form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = document.getElementById('username').value.trim();
    var password = document.getElementById('password').value;
    
    console.log("Attempting login for username:", username);
    
    // Check if username is empty
    if (!username || !password) {
        showMessage('Please enter both username and password.', 'error');
        return;
    }
    
    // Get stored password for this username
    var cookieName = 'user_' + username;
    console.log("Looking for cookie:", cookieName);
    var storedPassword = getCookie(cookieName);
    console.log("Stored password:", storedPassword);
    console.log("Entered password:", password);
    
    // Check if user exists and password matches
    if (!storedPassword) {
        showMessage('Account not found. Please sign up first!', 'error');
        setTimeout(function() {
            window.location.href = 'signup.html';
        }, 2000);
        return;
    }
    
    if (storedPassword !== password) {
        showMessage('Invalid password. Please try again.', 'error');
        return;
    }
    
    // Login successful - set logged in cookie
    setCookie('loggedInUser', username, 7); // Keep logged in for 7 days
    setCookie('loginMessage', 'Welcome!', 1); // Message for home page
    
    // Redirect to home page
    window.location.href = 'home.html';
});
