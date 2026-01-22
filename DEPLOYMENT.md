# 🚀 Easy Deployment Guide

## Quick Deploy to GitHub Pages

### Step 1: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `countdown-timer` (or any name)
3. Make it **Public** (required for free GitHub Pages)
4. **Don't** check "Add a README file" (we already have one)
5. Click **"Create repository"**

### Step 2: Run Deployment Script
1. Open PowerShell in the `countdown-timer` folder
2. Run: `.\deploy.ps1`
3. Enter your GitHub username when prompted
4. Enter your repository name when prompted
5. Confirm and let it deploy!

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under "Source":
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes

### Step 4: Get Your URL
Your countdown timer will be live at:
```
https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/
```

---

## Manual Deployment (Alternative)

If the script doesn't work, run these commands manually:

```powershell
# Add your repository as remote (replace YOUR-USERNAME and YOUR-REPO)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Troubleshooting

### "Authentication failed"
- Run: `git config --global user.name "Your Name"`
- Run: `git config --global user.email "your.email@example.com"`
- When pushing, enter your GitHub username and password (or Personal Access Token)

### "Repository not found"
- Make sure you created the repository on GitHub first
- Check that username and repository name are spelled correctly

### "Permission denied"
- You may need to set up SSH keys or use a Personal Access Token
- See: [GitHub Authentication Guide](https://docs.github.com/en/authentication)

---

## 🎨 Embedding in Miro

Once your countdown is live:

1. Copy your GitHub Pages URL
2. Open your Miro board
3. Press `Ctrl + K` or click the "+" button
4. Search for "Embed" and select it
5. Paste your URL
6. Resize and position as needed

**Pro Tip:** You can add URL parameters to pre-set the countdown:
```
https://YOUR-USERNAME.github.io/YOUR-REPO/?date=2026-12-31T23:59&event=Product%20Launch
```

---

## 🔄 Updating Your Countdown

Made changes? Push updates with:
```powershell
git add .
git commit -m "Update countdown timer"
git push
```

Changes will appear on your live site in 1-2 minutes!
