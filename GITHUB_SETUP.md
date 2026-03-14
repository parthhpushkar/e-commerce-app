# GitHub Repository Setup Guide

This guide will help you create a GitHub repository and push your e-commerce application to GitHub to submit to your college teacher.

## Step-by-Step Instructions

### Step 1: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process
4. Verify your email address

### Step 2: Create a New Repository on GitHub

1. Go to https://github.com/new (or click the "+" icon in the top right and select "New repository")
2. Fill in the repository details:
   - **Repository name**: `ecommerce-app`
   - **Description**: `A fully-featured E-Commerce application with product catalog, shopping cart, wishlist, and user profile management`
   - **Public/Private**: Select `Public` (so your teacher can access it)
   - **Initialize repository**: Leave all boxes UNCHECKED (we already have local commits)
3. Click "Create repository"

### Step 3: Configure Git with Your Information

Run these commands in PowerShell (replace with your details):

```powershell
git config --global user.name "Your Full Name"
git config --global user.email "youremail@example.com"
```

For example:
```powershell
git config --global user.name "Parth Pushkar"
git config --global user.email "parth@example.com"
```

### Step 4: Add Remote Repository and Push Code

Navigate to your project directory and run these commands:

```powershell
cd "c:\Users\parth pushkar\Desktop\Assignment\ecommerce-app"
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
git branch -M main
git push -u origin main
```

**Important**: Replace `YOUR_USERNAME` with your GitHub username

Example:
```powershell
git remote add origin https://github.com/parthpushkar/ecommerce-app.git
git branch -M main
git push -u origin main
```

You might be prompted for authentication:
- For HTTPS: Enter your GitHub username and personal access token
- For SSH: Use SSH keys if you have them configured

### Step 5: Getting Your Repository Link

After successful push, your repository will be available at:
```
https://github.com/YOUR_USERNAME/ecommerce-app
```

This is the link you should submit to your college teacher!

## Troubleshooting

### Authentication Issues

#### If you get an authentication error with HTTPS:

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select all scopes (especially `repo`)
4. Copy the generated token
5. When prompted for password during push, paste the token instead

#### For SSH (Alternative):

1. Generate SSH key:
```powershell
ssh-keygen -t ed25519 -C "youremail@example.com"
```

2. Press Enter for all prompts (use defaults)

3. Go to https://github.com/settings/keys

4. Click "New SSH key" and add your public key

5. Use SSH URL for remote:
```powershell
git remote add origin git@github.com:YOUR_USERNAME/ecommerce-app.git
```

### Already Added Remote?

If you already added the remote and want to change it:
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
```

### Push Rejected?

If you get conflicts, pull first then push:
```powershell
git pull origin main
git push origin main
```

## Verify Your Repository

After pushing, verify everything is on GitHub:
1. Go to https://github.com/YOUR_USERNAME/ecommerce-app
2. You should see all your files and folders
3. Check the commit history in the "Commits" section
4. Verify the README.md is displayed

## Features to Highlight for Your Teacher

Your E-Commerce application includes:

- ✅ **Product Section**: Browse, filter, and sort products by category and price
- ✅ **Shopping Cart**: Add/remove items, update quantities, calculate totals
- ✅ **Wishlist**: Save favorite items, move to cart, manage separately
- ✅ **User Profile**: Sign up, login, edit profile information
- ✅ **Checkout**: Multi-step checkout with shipping, payment, and order confirmation
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile devices
- ✅ **State Management**: Uses React Context API for clean code
- ✅ **Modern UI**: Beautiful design with smooth animations
- ✅ **Data Persistence**: User data saved to localStorage

## Submitting to Your Teacher

1. Share the repository link: `https://github.com/YOUR_USERNAME/ecommerce-app`
2. Include the README.md link which explains all features
3. Teacher can:
   - Review the code
   - See commit history
   - Download and test the application locally

## Running the Application Locally

Your teacher or anyone can run the app by:

1. Cloning the repository:
```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-app.git
cd ecommerce-app
```

2. Installing dependencies:
```bash
npm install
```

3. Starting development server:
```bash
npm run dev
```

4. Opening in browser at `http://localhost:3000`

## Additional Git Commands Reference

```powershell
# Check status
git status

# View commit history
git log --oneline

# Make changes and commit
git add .
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout branch-name

# Delete a branch
git branch -d branch-name
```

## Tips for College Submission

1. **Clean commit history**: Make meaningful commits as you develop
2. **Good commit messages**: Describe what changed in each commit
3. **Complete README**: Your README.md is comprehensive and informative
4. **Code comments**: Consider adding comments to complex code sections
5. **Consistent style**: Use proper indentation and naming conventions
6. **No secrets**: Never commit sensitive data like API keys or passwords

## Final Checklist

Before submitting to your teacher:

- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] Repository is PUBLIC
- [ ] README.md is visible on GitHub
- [ ] All features are working
- [ ] Link shared with teacher
- [ ] .gitignore is working (node_modules not in repo)

---

Good luck with your submission! 🚀

For any GitHub issues, visit: https://docs.github.com/en
