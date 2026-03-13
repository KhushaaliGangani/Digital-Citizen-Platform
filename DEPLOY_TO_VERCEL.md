# Deploy to Vercel - Quick Guide

## Option 1: Vercel CLI (Fastest)

```bash
# 1. Install Vercel CLI (if not already installed)
npm i -g vercel

# 2. Navigate to this project
cd "C:\Users\Naitik Kanchanwala\Desktop\netflix-portfolio\my-projects\digital-citizen-platform (1) - Copy"

# 3. Deploy
vercel

# Follow the prompts:
# - Login to Vercel
# - Link to existing project or create new
# - Accept defaults
# - Get deployment URL!
```

## Option 2: Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import from GitHub (push this folder to GitHub first) OR
4. Drag & drop this folder
5. Click "Deploy"
6. Done! Copy the URL

## After Deployment

1. Copy your Vercel URL (e.g., `https://digital-citizen-platform.vercel.app`)

2. Update `package.json` in this folder:
   ```json
   "portfolio": {
     "demoUrl": "https://YOUR-ACTUAL-URL.vercel.app"
   }
   ```

3. Re-scan portfolio:
   ```bash
   cd "C:\Users\Naitik Kanchanwala\Desktop\netflix-portfolio"
   npm run scan
   ```

4. Refresh browser - your live link will work!

## Quick Commands

```bash
# Deploy
vercel

# Deploy to production
vercel --prod

# View deployments
vercel ls

# Open deployment
vercel open
```

Your project will be live in ~2 minutes! 🚀
