# 🎨 Miro Embedding Guide - Control Your Countdown

## ✨ What's New:
- 🎭 **Smooth animations** - Less jarring, gentle transitions
- 🔒 **Hidden controls** - Team only sees the countdown, not the input form
- 🎯 **You control the date** - Set it via URL, team can't change it

---

## 🚀 How to Set Up Your Countdown for Miro

### Step 1: Choose Your Countdown Date & Event

Pick your target date and event name. For example:
- **Date:** February 15, 2026 at 5:00 PM
- **Event:** Product Launch

### Step 2: Build Your Embed URL

Use this format:
```
https://hgarvin.github.io/CountdownTimer/?date=YYYY-MM-DDTHH:MM&event=EVENT_NAME&embed=true
```

**Examples:**

**Sprint Demo on Feb 1, 2026 at 9:00 AM:**
```
https://hgarvin.github.io/CountdownTimer/?date=2026-02-01T09:00&event=Sprint%20Demo&embed=true
```

**Product Launch on March 15, 2026 at 2:30 PM:**
```
https://hgarvin.github.io/CountdownTimer/?date=2026-03-15T14:30&event=Product%20Launch&embed=true
```

**Holiday Party on Dec 24, 2026 at 6:00 PM:**
```
https://hgarvin.github.io/CountdownTimer/?date=2026-12-24T18:00&event=Holiday%20Party&embed=true
```

### Step 3: Format the Date & Event Name

**Date Format:** `YYYY-MM-DDTHH:MM`
- Year: 2026
- Month: 02 (use 01-12)
- Day: 15 (use 01-31)
- T (separator)
- Hour: 14 (use 00-23, 24-hour format)
- Minute: 30 (use 00-59)

**Event Name:** Replace spaces with `%20`
- "Sprint Demo" → `Sprint%20Demo`
- "Product Launch" → `Product%20Launch`
- "Team Meeting" → `Team%20Meeting`

**Important:** Always end with `&embed=true` to hide controls!

### Step 4: Embed in Miro

1. Copy your formatted URL
2. Open your Miro board
3. Press `Ctrl + K`
4. Type "embed" and select **Embed**
5. Paste your URL
6. Click **Add**
7. Resize to fit your board (recommended: 600x400px)

---

## 🎯 Quick URL Builder

Use this template and fill in your details:

```
https://hgarvin.github.io/CountdownTimer/?date=____-__-__T__:__&event=__________&embed=true
                                              YYYY-MM-DD HH:MM    (use %20 for spaces)
```

---

## 💡 What Your Team Sees

When embedded with `&embed=true`:
- ✅ Beautiful countdown timer
- ✅ Smooth, gentle animations
- ✅ Event name at the top
- ✅ Days, Hours, Minutes, Seconds
- ❌ NO input controls
- ❌ NO ability to change the date
- ❌ NO reset button

**You control everything through the URL!**

---

## 🎨 Animation Features

The new smooth animations include:
- 🌊 Gentle fade-in when loading
- 💫 Subtle pulse effect on the entire countdown
- ✨ Smooth number transitions (no jarring jumps)
- 🎯 Gentle hover effects
- 🎉 Celebration animation when time's up

---

## 🔄 Updating the Countdown

Need to change the date or event?
1. Delete the old embed in Miro
2. Create a new URL with updated date/event
3. Add new embed

Or simply edit the embed URL in Miro's embed settings!

---

## 📱 Testing Before Embedding

Want to test your URL first?
1. Paste your URL in a browser
2. Verify the countdown shows correctly
3. Make sure controls are hidden
4. Then embed in Miro

---

## 🆘 Troubleshooting

**Controls still showing?**
- Make sure URL ends with `&embed=true`

**Wrong date showing?**
- Check date format: `YYYY-MM-DDTHH:MM`
- Use 24-hour time (14:30, not 2:30 PM)

**Event name not showing?**
- Replace spaces with `%20`
- Example: `Team Meeting` → `Team%20Meeting`

---

## 🌟 Pro Tips

1. **Create multiple countdowns** - Different boards can have different timers
2. **Color matches Miro** - The purple gradient looks great with Miro's design
3. **Always live** - Updates every second in real-time
4. **Persistent** - Stays even if you refresh Miro
5. **Mobile friendly** - Works on Miro mobile app too!

Enjoy your countdown timer! 🎉
