import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ArrowLeft } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import './WishlistPage.css'

function WishlistPage() {
  const { wishlist, clearWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleMoveToCart = (product) => {
    addToCart(product)
  }

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page empty-wishlist">
        <div className="empty-wishlist-container">
          <div className="empty-wishlist-icon">❤️</div>
          <h2>Your wishlist is empty</h2>
          <p>Add items to your wishlist to save them for later</p>
          <Link to="/products" className="continue-shopping-btn">
            <ArrowLeft size={20} />
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <h1 className="page-title">My Wishlist</h1>

      <div className="wishlist-header">
        <p className="wishlist-count">{wishlist.length} items in your wishlist</p>
        <button className="clear-wishlist-btn" onClick={clearWishlist}>
          Clear Wishlist
        </button>
      </div>

      <div className="wishlist-grid">
        {wishlist.map(product => (
          <div key={product.id} className="wishlist-item-wrapper">
            <ProductCard product={product} />
            <button
              className="move-to-cart-btn"
              onClick={() => handleMoveToCart(product)}
            >
              Move to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WishlistPage
