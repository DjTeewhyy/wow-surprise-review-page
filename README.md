# WOW Surprise Package - Review System

A beautiful, responsive website for customers to rate and review surprise packages.

## 📁 Project Files

This project consists of 3 main files:

1. **index.html** - The main HTML structure
2. **style.css** - All styling and design
3. **script.js** - All functionality and interactivity

## 🚀 How to Use

### Quick Start
1. Download all three files to the same folder
2. Open `index.html` in your web browser
3. Start adding reviews!

### For VS Code Users
1. Create a new folder for your project
2. Copy all three files into this folder
3. Open the folder in VS Code
4. Right-click on `index.html` and select "Open with Live Server" (if you have the Live Server extension)
5. Or simply open `index.html` in your browser

## ✏️ Customization Guide

### Changing Colors

**Primary Color (Purple/Blue gradient):**
In `style.css`, search for `#667eea` and `#764ba2` to change the main theme colors.

```css
/* Example: Change to green gradient */
background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
```

**Star Color:**
Search for `#ffd700` in `style.css` to change the star rating color.

### Changing Package Types

In `index.html`, find the `<select id="packageType">` section and modify the options:

```html
<option value="Your Package Name">Your Package Name</option>
```

### Changing Text Content

- **Header Title:** Edit the `<h1>` tag in `index.html`
- **Subtitle:** Edit the `<p>` tag under the header
- **About Section:** Edit the content in the "About Our Packages" card

### Adding More Features

**To add a delete button for reviews:**
Add this to the `createReviewCard()` function in `script.js`:

```javascript
<button onclick="deleteReview(${review.id})">Delete</button>
```

**To change the date format:**
Modify this line in `script.js`:

```javascript
date: new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
})
```

## 🎨 Design Customization Ideas

### Change to a Different Theme

**Professional/Corporate:**
```css
/* In style.css, change body background to: */
background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
```

**Warm/Friendly:**
```css
/* In style.css, change body background to: */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

**Nature/Eco:**
```css
/* In style.css, change body background to: */
background: linear-gradient(135deg, #4ca1af 0%, #c4e0e5 100%);
```

### Adjust Card Spacing

In `style.css`, modify the `.main-content` section:

```css
.main-content {
    gap: 30px; /* Change this value (e.g., 40px, 50px) */
}
```

### Change Font

In `style.css`, modify the `body` font-family:

```css
body {
    font-family: 'Arial', sans-serif; /* Or any other font */
}
```

## 📊 Features

- ⭐ Interactive 5-star rating system
- 📝 Customer review form with validation
- 📊 Real-time statistics (total reviews, average rating, happy customers)
- 🔍 Filter reviews by star rating
- 💾 Automatic data persistence (localStorage)
- 📱 Fully responsive design
- ✨ Smooth animations and transitions
- 🎨 Beautiful gradient design

## 🛠️ Technical Details

### Data Storage
Reviews are stored in the browser's localStorage, which means:
- Data persists between sessions
- No server or database required
- Data is stored locally on each user's device
- To use across multiple devices, you'll need to implement a backend

### Browser Compatibility
Works on all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

### No Dependencies
This project uses pure HTML, CSS, and JavaScript with no external libraries required!

## 🔧 Advanced Customization

### Adding a Backend

To save reviews to a server instead of localStorage, you'll need to:

1. Set up a backend (Node.js, PHP, Python, etc.)
2. Create a database (MySQL, MongoDB, etc.)
3. Modify `script.js` to send reviews to your server:

```javascript
// Example with fetch API
function saveReviewToServer(review) {
    fetch('your-server-url/api/reviews', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(review)
    })
    .then(response => response.json())
    .then(data => console.log('Success:', data));
}
```

### Email Notifications

To receive email notifications when someone leaves a review, you'll need:
1. A backend server
2. An email service (SendGrid, Mailgun, etc.)
3. Modify the form submission to trigger an email

## 📝 Tips for Success

1. **Test on Multiple Devices:** Check how it looks on phones, tablets, and desktops
2. **Customize Colors:** Match your brand colors
3. **Update Content:** Change the text to match your business tone
4. **Add Your Logo:** Insert an image in the header section
5. **Monitor Reviews:** Regularly check and respond to customer feedback

## 🆘 Troubleshooting

**Reviews not saving:**
- Check if your browser allows localStorage
- Try a different browser
- Check browser console for errors (F12 key)

**Styling looks broken:**
- Ensure all three files are in the same folder
- Check file names match exactly (case-sensitive)
- Clear browser cache and refresh

**Form not submitting:**
- Ensure all required fields are filled
- Make sure a star rating is selected
- Check browser console for JavaScript errors

## 📞 Support

For questions or issues, check the browser console (F12) for error messages.

## 📄 License

Free to use and modify for your business!

---

**Enjoy your new review system! 🎉**
