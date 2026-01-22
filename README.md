# 🎯 Countdown Timer

A beautiful, friendly countdown timer that can be embedded in Miro or accessed via a private URL.

## Features

✨ **Beautiful Design**: Gradient colors and smooth animations
⏱️ **Real-time Countdown**: Shows days, hours, minutes, and seconds
💾 **Persistent Storage**: Saves your countdown using localStorage
📱 **Responsive**: Works on desktop, tablet, and mobile
🔗 **URL Parameters**: Share countdowns with specific dates
🎨 **Embed-Ready**: Perfect for Miro boards or iframes

## How to Use

### Local Usage

1. Open `index.html` in your web browser
2. Select your target date and time
3. (Optional) Enter an event name
4. Click "Start Countdown"
5. Watch the countdown in real-time!

### Embedding in Miro

1. **Host the files**: Upload the files to a web server (GitHub Pages, Netlify, Vercel, etc.)
2. **Get your URL**: Copy your hosted URL
3. **In Miro**:
   - Click the "+" button or press Ctrl+K
   - Search for "Embed"
   - Select "Embed URL"
   - Paste your hosted URL
   - Resize the embed to fit your board

### Sharing with URL Parameters

You can share a countdown with pre-filled date and event:

```
https://your-domain.com/index.html?date=2026-12-31T23:59&event=New%20Year%20Countdown
```

## Hosting Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload these files
3. Enable GitHub Pages in repository settings
4. Your URL: `https://yourusername.github.io/repo-name`

### Netlify (Free)
1. Drag and drop the folder to netlify.com
2. Get instant URL
3. Optional: Add custom domain

### Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the countdown-timer folder
3. Follow prompts

## Email Permission / Access Control

For private URL with email permission, you'll need to add authentication. Options:

1. **Basic Auth**: Add `.htaccess` if using Apache
2. **Firebase Auth**: Add Google/Email login
3. **Auth0**: Professional authentication service
4. **Password Protection**: Simple password page before timer

Let me know if you need help implementing any of these!

## Customization

### Colors
Edit `styles.css` - look for gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Emoji
Change the emoji in the `<h1>` tag in `index.html`

### Font
Change the font-family in `styles.css`

## Browser Support

✅ Chrome, Edge, Firefox, Safari (modern versions)
✅ Mobile browsers (iOS Safari, Chrome)

## License

Free to use and modify!
