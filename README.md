# ShopHub - E-Commerce Application

A modern, fully-featured e-commerce web application built with React and Vite. ShopHub provides a seamless shopping experience with product browsing, shopping cart management, wishlist functionality, and user profile management.

## Features

### 🛍️ Product Section
- Browse all available products with detailed information
- Filter products by category (Electronics, Fashion, Sports, Home, Accessories)
- Sort products by price, rating, and newest items
- View product ratings and customer reviews
- Real-time product search and filtering

### 🛒 Shopping Cart
- Add products to shopping cart with quantity control
- Update product quantities directly in the cart
- Remove items from cart
- Real-time total price calculation with tax
- View cart summary with itemized breakdown
- Clear entire cart at once

### ❤️ Wishlist Management
- Save favorite products to wishlist
- View all wishlist items in dedicated page
- Move items from wishlist to shopping cart
- Remove individual items from wishlist
- Clear entire wishlist

### 👤 User Profile
- Sign in/Sign up functionality
- View and edit profile information
- Manage contact details (email, phone, address)
- View account status and join date
- Secure logout functionality
- Profile data persists using localStorage

### 💳 Checkout & Payment
- Multi-step checkout process:
  - Shipping address information
  - Payment details collection
  - Order review
- Order confirmation with order ID
- Tax calculation (10% tax on subtotal)
- Free shipping offer
- Email confirmation notification

### 📱 Responsive Design
- Fully responsive layout for all devices
- Mobile-friendly navigation
- Optimized for desktop, tablet, and smartphone screens

## Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Routing**: React Router DOM 6.20.0
- **Icons**: Lucide React 0.344.0
- **Styling**: CSS3 with CSS Variables
- **State Management**: React Context API

## Project Structure

```
ecommerce-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HomePage.css
│   │   ├── ProductPage.jsx
│   │   ├── ProductPage.css
│   │   ├── CartPage.jsx
│   │   ├── CartPage.css
│   │   ├── WishlistPage.jsx
│   │   ├── WishlistPage.css
│   │   ├── ProfilePage.jsx
│   │   ├── ProfilePage.css
│   │   ├── CheckoutPage.jsx
│   │   └── CheckoutPage.css
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd ecommerce-app
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

The application will open automatically in your default browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### Home Page
- Welcome screen with featured products
- Quick access to product categories
- Shop by category cards
- Feature highlights (Fast Shipping, Secure Payment, etc.)

### Products Page
- Browse all available products
- Use category filters to narrow down products
- Sort by price, rating, or newest items
- Add products to cart or wishlist directly
- View product details, price, and ratings

### Shopping Cart
- View all items in your cart
- Adjust quantities using +/- buttons
- See real-time total with tax calculation
- Remove individual items or clear entire cart
- Proceed to checkout

### Wishlist
- View all saved items
- Move items to cart
- Remove items individually
- Clear entire wishlist

### User Profile
- Create account or sign in
- View profile information
- Edit profile details
- View account status and member since date
- Sign out securely

### Checkout Process
1. **Shipping**: Enter delivery address
2. **Payment**: Enter payment card details
3. **Review**: Verify order details
4. **Confirmation**: Order placed successfully with order ID

## Features Implemented

✅ Complete product catalog with 10+ products
✅ Category-based filtering
✅ Advanced sorting options
✅ Dynamic shopping cart management
✅ Wishlist functionality
✅ User authentication and profile management
✅ Multi-step checkout process
✅ Responsive design
✅ Context API for state management
✅ Persistent user data with localStorage
✅ Modern UI with smooth animations
✅ Mobile-friendly navigation

## Components

### Context Providers
- **CartContext**: Manages shopping cart state and operations
- **WishlistContext**: Manages wishlist state
- **AuthContext**: Handles user authentication and profile

### Pages
- **HomePage**: Landing page with featured products
- **ProductPage**: Product catalog with filters and sorting
- **CartPage**: Shopping cart management
- **WishlistPage**: Wishlist display and management
- **ProfilePage**: User authentication and profile settings
- **CheckoutPage**: Multi-step checkout process

### Components
- **Navbar**: Navigation with cart and wishlist badges
- **ProductCard**: Reusable product card component
- **Footer**: Application footer with links

## Styling

The application uses a consistent color scheme:
- **Primary Color**: #6366f1 (Indigo)
- **Secondary Color**: #ec4899 (Pink)
- **Success Color**: #10b981 (Green)
- **Danger Color**: #ef4444 (Red)
- **Dark Color**: #1f2937 (Dark Gray)
- **Light Color**: #f9fafb (Off White)

All styles are responsive and optimized for different screen sizes.

## Data Persistence

- User profile data is saved to localStorage
- Cart and wishlist are stored in application state
- Data persists across browser sessions for user login

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration for dynamic products
- Real payment gateway integration
- Order history and tracking
- Product reviews and ratings from users
- Search functionality
- Product recommendations
- Email notifications
- Customer support chat
- Inventory management
- Multiple payment methods

## License

This project is open source and available for educational purposes.

## Author

Created as a college assignment for learning React and modern web development practices.

---

## Submission Instructions for GitHub

1. **Initialize Git Repository**:
```bash
cd ecommerce-app
git init
```

2. **Add Files to Git**:
```bash
git add .
```

3. **Create Initial Commit**:
```bash
git commit -m "Initial commit: Complete E-Commerce application with all features"
```

4. **Create Repository on GitHub**:
   - Go to https://github.com/new
   - Create a new repository named `ecommerce-app`
   - DO NOT initialize with README, .gitignore, or license

5. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
git branch -M main
git push -u origin main
```

6. **Share Repository Link**:
   - Copy your repository URL: `https://github.com/YOUR_USERNAME/ecommerce-app`
   - Submit this link to your college teacher

## Support

For any issues or questions, please create an issue in the GitHub repository.

Happy Shopping! 🛍️
