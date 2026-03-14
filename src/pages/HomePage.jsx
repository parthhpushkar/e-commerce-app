import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'
import './HomePage.css'

function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 6)

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="cta-button">
            Shop Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🚚</span>
          <h3>Fast Shipping</h3>
          <p>Quick and reliable delivery to your doorstep</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Secure Payment</h3>
          <p>Safe and encrypted transactions</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">↩️</span>
          <h3>Easy Returns</h3>
          <p>Hassle-free returns within 30 days</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💬</span>
          <h3>24/7 Support</h3>
          <p>Always here to help you</p>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all-btn">
            View All →
          </Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <span className="category-emoji">📱</span>
            <h3>Electronics</h3>
          </div>
          <div className="category-card">
            <span className="category-emoji">👕</span>
            <h3>Fashion</h3>
          </div>
          <div className="category-card">
            <span className="category-emoji">🏋️</span>
            <h3>Sports</h3>
          </div>
          <div className="category-card">
            <span className="category-emoji">🏠</span>
            <h3>Home</h3>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
