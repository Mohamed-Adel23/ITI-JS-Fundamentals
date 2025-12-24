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
            // Decode the value
            return decodeURIComponent(value);
        }
    }
    return null;
}

// Regular expressions for validation
var usernameRegex = /^[a-zA-Z0-9]{4,20}$/;
// Password: min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char
var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Show message function
function showMessage(message, type) {
    var messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = 'message ' + type;
}

// Validate username
function validateUsername(username) {
    if (!usernameRegex.test(username)) {
        return "Username must be 4-20 characters long and contain only letters and numbers.";
    }
    return null;
}

// Validate password
function validatePassword(password) {
    if (!passwordRegex.test(password)) {
        return "Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character.";
    }
    return null;
}

// Check if user is already logged in
var loggedInUser = getCookie('loggedInUser');
if (loggedInUser) {
    window.location.href = 'home.html';
}

// Handle form submission
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = document.getElementById('username').value.trim();
    var password = document.getElementById('password').value;
    
    // Validate username
    var usernameError = validateUsername(username);
    if (usernameError) {
        showMessage(usernameError, 'error');
        return;
    }
    
    // Validate password
    var passwordError = validatePassword(password);
    if (passwordError) {
        showMessage(passwordError, 'error');
        return;
    }
    
    // Check if user already exists
    var existingUser = getCookie('user_' + username);
    if (existingUser) {
        showMessage('Username already exists! Please choose another one.', 'error');
        return;
    }
    
    // Store user credentials in cookie
    setCookie('user_' + username, password, 30); // Store for 30 days
    
    // Show success message
    showMessage('Account created successfully! Redirecting to login...', 'success');
    
    // Redirect to login page after 2 seconds
    setTimeout(function() {
        window.location.href = 'login.html';
    }, 2000);
});
