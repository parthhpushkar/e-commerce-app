import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Edit2, LogOut, Save, X } from 'lucide-react'
import './ProfilePage.css'

function ProfilePage() {
  const { user, login, logout, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(!user)
  const [formData, setFormData] = useState(
    user || {
      name: '',
      email: '',
      phone: '',
      address: '',
      avatar: '👤'
    }
  )

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      login(formData)
      setIsLoggingIn(false)
    }
  }

  const handleUpdateProfile = (e) => {
    e.preventDefault()
    updateProfile(formData)
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      avatar: '👤'
    })
    setIsLoggingIn(true)
  }

  if (isLoggingIn || !user) {
    return (
      <div className="profile-page">
        <div className="login-container">
          <div className="login-card">
            <h1>Sign In to Your Account</h1>
            <p>Create or log in to your profile to track orders and manage preferences</p>
            
            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Main St, City, State ZIP"
                  rows="3"
                />
              </div>

              <button type="submit" className="submit-btn">
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  if (isEditing) {
    return (
      <div className="profile-page">
        <div className="edit-container">
          <div className="edit-card">
            <h1>Edit Profile</h1>
            
            <form onSubmit={handleUpdateProfile} className="edit-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  <Save size={18} />
                  Save Changes
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  <X size={18} />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">{user.avatar}</div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="join-date">Member since {user.joinDate}</p>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Contact Information</h2>
            <div className="info-item">
              <label>Email</label>
              <p>{user.email}</p>
            </div>
            <div className="info-item">
              <label>Phone</label>
              <p>{user.phone || 'Not provided'}</p>
            </div>
            <div className="info-item">
              <label>Address</label>
              <p>{user.address || 'Not provided'}</p>
            </div>
          </div>

          <div className="profile-section">
            <h2>Account Status</h2>
            <div className="status-item">
              <span>Account Status</span>
              <span className="status-active">Active</span>
            </div>
            <div className="status-item">
              <span>Member Since</span>
              <span>{user.joinDate}</span>
            </div>
          </div>

          <div className="profile-actions">
            <button
              className="edit-profile-btn"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 size={18} />
              Edit Profile
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
