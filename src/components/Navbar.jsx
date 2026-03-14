import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, User, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { cart } = useCart()
  const { wishlist } = useWishlist()
  const { user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">ShopHub</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
        </ul>

        <div className="nav-icons">
          <Link to="/wishlist" className="nav-icon-link wishlist-link">
            <Heart size={24} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>

          <Link to="/cart" className="nav-icon-link cart-link">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          {user ? (
            <Link to="/profile" className="nav-icon-link profile-link">
              <span className="user-avatar">{user.avatar}</span>
            </Link>
          ) : (
            <Link to="/profile" className="nav-icon-link profile-link">
              <User size={24} />
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
