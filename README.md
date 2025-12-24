# Smart E-Commerce

A fully functional e-commerce website built with **HTML, CSS, and vanilla JavaScript**. This project demonstrates fundamental web development concepts including authentication, API integration, and dynamic content.

## 🚀 Features

### Authentication System
- **Signup Page** with strict validation:
  - Username: 4-20 alphanumeric characters (Regex: `/^[a-zA-Z0-9]{4,20}$/`)
  - Password: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char (Regex: `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/`)
- **Login Page** with credential verification
- **Cookie-based session management** (no localStorage/sessionStorage)
- **Protected routes** - redirects to login if not authenticated

### Home Page
- **Auto-sliding carousel** using `setInterval()` (3-second intervals)
- **Product grid** fetched from Fake Store API
- **Welcome message** displayed after login
- **Responsive design** with header and footer
- **Logout functionality**

### Product Details
- **Dynamic product display** from API
- **Star rating visualization**
- **Back to home button**
- **Category and review count**

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styling (no frameworks like Bootstrap)
- **Vanilla JavaScript** - ES5 compatible (no ES6+ features)
- **Cookies** - For user session and data storage
- **Public APIs**:
  - Unsplash (via direct URLs) - Carousel images
  - Fake Store API - Product data

## 📁 Project Structure

```
smart-e-commerce/
│
├── signup.html          # User registration page
├── login.html           # User login page
├── home.html            # Main page with carousel and products
├── product.html         # Product details page
│
├── styles.css           # Custom CSS stylesheet
│
├── signup.js            # Signup validation and registration logic
├── login.js             # Login authentication logic
├── home.js              # Home page functionality (carousel + products)
├── product.js           # Product details display logic
│
└── README.md            # Project documentation
```

## 🎯 How to Use

1. **Open `signup.html`** in your browser
2. **Create an account** with valid credentials:
   - Username: e.g., `john123` (4-20 alphanumeric)
   - Password: e.g., `Pass@123` (meets strong password criteria)
3. **Login** with your credentials
4. **Browse products** on the home page
5. **Click on any product** to view details
6. **Use logout** button to end session

## 🔐 Validation Rules

### Username
- Must be 4-20 characters
- Only letters and numbers allowed
- No spaces or special characters

### Password
- Minimum 8 characters
- At least 1 uppercase letter (A-Z)
- At least 1 lowercase letter (a-z)
- At least 1 number (0-9)
- At least 1 special character (@$!%*?&)

**Example valid passwords:**
- `Password@123`
- `MyPass$2024`
- `Secure!Pass1`

## 🍪 Cookie Management

The project uses cookies for:
- **User credentials**: `user_[username]` stores password
- **Session**: `loggedInUser` tracks logged-in user
- **Messages**: `loginMessage` for welcome notification

## 🌐 APIs Used

1. **Fake Store API** - Product data
   - Endpoint: `https://fakestoreapi.com/products`
   - Free, no authentication required

2. **Unsplash Images** - Carousel images
   - Direct image URLs for shopping/ecommerce themes

## ✨ Key Features Explained

### 1. Regular Expressions (RegExp)
Used for strict input validation on signup:
```javascript
var usernameRegex = /^[a-zA-Z0-9]{4,20}$/;
var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
```

### 2. setInterval() for Carousel
Auto-slides every 3 seconds:
```javascript
setInterval(function() {
    currentSlide++;
    goToSlide(currentSlide);
}, 3000);
```

### 3. Cookie Functions
Custom cookie utilities for session management:
- `setCookie(name, value, days)` - Store data
- `getCookie(name)` - Retrieve data
- `deleteCookie(name)` - Remove data

### 4. API Integration
Fetch products dynamically:
```javascript
fetch('https://fakestoreapi.com/products?limit=8')
    .then(function(response) { return response.json(); })
    .then(function(products) { displayProducts(products); });
```

## 🎨 Design Highlights

- **Gradient backgrounds** - Modern purple gradient theme
- **Card-based layouts** - Clean product cards with hover effects
- **Responsive design** - Works on mobile, tablet, and desktop
- **Smooth animations** - Transitions on hover and carousel
- **Professional typography** - Segoe UI font family

## 🔄 User Flow

```
1. Signup (with validation) → 2. Login → 3. Home (carousel + products)
                                           ↓
                                    4. Product Details
                                           ↓
                                    5. Back to Home or Logout
```

## 📝 Notes

- All JavaScript uses **ES5 syntax** (no arrow functions, let/const, template literals)
- Uses **var** for variable declarations
- Uses **function** declarations instead of arrow functions
- Cookie-based authentication (no localStorage as per requirements)
- Clean, commented code for educational purposes

## 🎓 Learning Outcomes

This project demonstrates:
- Form validation with RegExp
- Cookie manipulation
- Async API calls with fetch
- DOM manipulation
- Event handling
- setInterval for animations
- Responsive CSS design
- User authentication flow

---

**Built with BnAdel for fundamental web development learning**
