import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import './CheckoutPage.css'

function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState('shipping')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePlaceOrder = () => {
    if (validateForm()) {
      setOrderPlaced(true)
      setTimeout(() => {
        clearCart()
        navigate('/')
      }, 2000)
    }
  }

  const validateForm = () => {
    return (
      formData.firstName &&
      formData.lastName &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.city &&
      formData.state &&
      formData.zip &&
      formData.cardName &&
      formData.cardNumber.length === 16 &&
      formData.expiry &&
      formData.cvv.length === 3
    )
  }

  if (!user) {
    return (
      <div className="checkout-page">
        <div className="checkout-message">
          <p>Please sign in to your account to checkout</p>
          <Link to="/profile" className="signin-btn">
            Sign In
          </Link>
        </div>
      </div>
    )
  }

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="empty-cart-message">
          <p>Your cart is empty</p>
          <Link to="/products" className="continue-shopping-btn">
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="order-confirmation">
          <div className="confirmation-icon">
            <Check size={64} />
          </div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase. Your order is being processed.</p>
          <div className="confirmation-details">
            <p>Order ID: #ORD{Math.floor(Math.random() * 1000000)}</p>
            <p>A confirmation email has been sent to {user.email}</p>
          </div>
          <p className="redirect-message">Redirecting to home page...</p>
        </div>
      </div>
    )
  }

  const total = getTotalPrice()
  const tax = total * 0.1
  const finalTotal = total + tax

  return (
    <div className="checkout-page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-main">
          {/* Step Indicator */}
          <div className="steps-indicator">
            <div className={`step ${step === 'shipping' ? 'active' : step === 'payment' ? 'completed' : ''}`}>
              1. Shipping
            </div>
            <div className={`step ${step === 'payment' ? 'active' : step === 'review' ? 'completed' : ''}`}>
              2. Payment
            </div>
            <div className={`step ${step === 'review' ? 'active' : ''}`}>
              3. Review
            </div>
          </div>

          {/* Shipping Step */}
          {step === 'shipping' && (
            <div className="checkout-step">
              <h2>Shipping Address</h2>
              <form className="checkout-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP Code *</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="next-btn"
                  onClick={() => setStep('payment')}
                >
                  Continue to Payment
                </button>
              </form>
            </div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <div className="checkout-step">
              <h2>Payment Information</h2>
              <form className="checkout-form">
                <div className="form-group full-width">
                  <label>Cardholder Name *</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Card Number *</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="16"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date *</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV *</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength="3"
                      required
                    />
                  </div>
                </div>

                <div className="button-group">
                  <button
                    type="button"
                    className="back-btn"
                    onClick={() => setStep('shipping')}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="next-btn"
                    onClick={() => setStep('review')}
                  >
                    Review Order
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Review Step */}
          {step === 'review' && (
            <div className="checkout-step">
              <h2>Review Your Order</h2>
              
              <div className="review-section">
                <h3>Shipping Address</h3>
                <p>{formData.firstName} {formData.lastName}</p>
                <p>{formData.address}</p>
                <p>{formData.city}, {formData.state} {formData.zip}</p>
              </div>

              <div className="review-section">
                <h3>Items</h3>
                {cart.map(item => (
                  <div key={item.id} className="review-item">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setStep('payment')}
                >
                  Back
                </button>
                <button
                  type="button"
                  className="place-order-btn"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-total">
            <span>Total</span>
            <span>${finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
