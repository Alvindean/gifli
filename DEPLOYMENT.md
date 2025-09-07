# Gifli Deployment Guide

## Quick GitHub + Vercel Deployment

This guide will help you deploy your Gifli platform to the web using GitHub and Vercel.

### Step 1: Push to GitHub

1. **Create a new repository** on GitHub (github.com)
   - Name it `gifli` or any name you prefer
   - Make it public or private
   - Don't initialize with README (we already have files)

2. **Push your code** using these commands in your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Gifli AI-Powered Gift Platform"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Deploy with Vercel (Recommended)

1. **Go to Vercel** (vercel.com)
2. **Sign up/Login** with your GitHub account
3. **Import your repository**:
   - Click "New Project"
   - Select your `gifli` repository
   - Vercel will automatically detect it's a Next.js project
4. **Deploy**:
   - Click "Deploy"
   - Vercel will automatically run `npm install` and `npm run build`
   - Your site will be live in ~2 minutes!

### Step 3: Automatic Deployments

Once connected:
- Every time you push to GitHub, Vercel automatically deploys
- The GitHub Actions workflow will run tests and build checks
- Your live site updates automatically

### Alternative: GitHub Codespaces

If you want to develop in the cloud:

1. **Open your GitHub repository**
2. **Click the green "Code" button**
3. **Select "Codespaces" tab**
4. **Click "Create codespace on main"**
5. **Wait for setup** (Node.js comes pre-installed)
6. **Run commands**:
   ```bash
   npm install
   npm run dev
   ```
7. **Access your app** via the forwarded port

### Environment Variables

If your app needs environment variables:

1. **In Vercel Dashboard**:
   - Go to your project settings
   - Add environment variables in the "Environment Variables" section

2. **In GitHub Codespaces**:
   - Create a `.env.local` file
   - Add your variables there

### Features Included

✅ **3D Spinning Gift Box** - Interactive gift discovery
✅ **AI-Powered Search** - Smart gift recommendations
✅ **Gamification** - Gift streaks, coins, and leagues
✅ **Social Features** - Group gifting and stories
✅ **E-commerce** - Full shopping cart and checkout
✅ **Admin Dashboard** - Complete management system
✅ **Real-time Chat** - GiftBot AI assistant

### Support

If you need help:
- Check the console for any errors
- Ensure all dependencies are in `package.json`
- Verify your Node.js version is 18 or higher

### Live Demo

Your deployed site will include:
- Homepage with 3D gift box
- AI search functionality
- Complete gift discovery platform
- Admin dashboard at `/admin`
- Chat interface at `/chat`

Enjoy your AI-powered gift platform! 🎁✨