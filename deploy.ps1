# GitHub Pages Deployment Script for Countdown Timer
# Run this script after creating your GitHub repository

Write-Host "🚀 GitHub Pages Deployment Script" -ForegroundColor Cyan
Write-Host "====================================`n" -ForegroundColor Cyan

# Get GitHub username
$username = Read-Host "Enter your GitHub username"

# Get repository name
$repoName = Read-Host "Enter your repository name (e.g., countdown-timer)"

# Confirm details
Write-Host "`n📋 Deployment Details:" -ForegroundColor Yellow
Write-Host "GitHub Username: $username" -ForegroundColor Green
Write-Host "Repository Name: $repoName" -ForegroundColor Green
Write-Host "Your URL will be: https://$username.github.io/$repoName/" -ForegroundColor Magenta

$confirm = Read-Host "`nDoes this look correct? (y/n)"

if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "❌ Deployment cancelled." -ForegroundColor Red
    exit
}

Write-Host "`n🔧 Setting up Git remote..." -ForegroundColor Cyan
$remoteUrl = "https://github.com/$username/$repoName.git"

# Remove existing remote if it exists
git remote remove origin 2>$null

# Add new remote
git remote add origin $remoteUrl

Write-Host "✅ Remote added: $remoteUrl" -ForegroundColor Green

Write-Host "`n🌿 Renaming branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "`n📤 Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "`n📝 Next Steps:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://github.com/$username/$repoName/settings/pages" -ForegroundColor White
    Write-Host "2. Under 'Source', select branch 'main' and folder '/ (root)'" -ForegroundColor White
    Write-Host "3. Click 'Save'" -ForegroundColor White
    Write-Host "4. Wait 1-2 minutes for deployment" -ForegroundColor White
    Write-Host "5. Your countdown timer will be live at:" -ForegroundColor White
    Write-Host "   https://$username.github.io/$repoName/" -ForegroundColor Magenta
    Write-Host "`n🎉 You can then embed this URL in Miro!" -ForegroundColor Cyan
} else {
    Write-Host "`n❌ Push failed. Make sure you:" -ForegroundColor Red
    Write-Host "1. Created the repository on GitHub first" -ForegroundColor Yellow
    Write-Host "2. Have the correct username and repository name" -ForegroundColor Yellow
    Write-Host "3. Are logged into Git (run: git config --global user.name 'Your Name')" -ForegroundColor Yellow
    Write-Host "4. Have Git credential manager set up" -ForegroundColor Yellow
}

Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
