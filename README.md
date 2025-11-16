# ComicVerse Hub - Static Website

A fully functional comic book store built with pure HTML5, CSS3, and vanilla JavaScript (ES6+). No build tools, no frameworks, no backend - just static files ready for deployment.

## 🚀 Features

- **4 Pages**: Homepage, Browse, Comic Detail, Shopping Cart
- **Client-Side Filtering**: Filter comics by publisher and genre
- **Client-Side Sorting**: Sort by title, price, or release date
- **Shopping Cart**: Persistent cart using localStorage
- **Responsive Design**: Mobile-first, works on all devices
- **Dynamic Content**: URL parameter-based comic detail pages
- **Smooth Animations**: CSS transitions and hover effects
- **High-Quality Images**: 4K comic book covers

## 📁 Project Structure

```
comicVerse/
├── index.html          # Homepage with hero carousel
├── browse.html         # Browse all comics with filters
├── comic-detail.html   # Dynamic comic detail page
├── cart.html           # Shopping cart with checkout
├── css/
│   └── styles.css      # All styling in one file
├── js/
│   ├── comics.js       # Comic book data
│   ├── cart.js         # Shopping cart logic
│   └── main.js         # Shared utilities
├── images/             # All comic book covers (7 images)
└── README.md           # This file
```

## 🌐 How to Deploy

### GitHub Pages

1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select branch and root folder
5. Your site will be live at `https://username.github.io/repository-name/`

### Netlify

1. Drag and drop the `comicVerse` folder to Netlify
2. Your site will be live immediately

### Vercel

1. Import the project from GitHub
2. Set build command to empty (no build needed)
3. Deploy

## 💻 Local Development

Simply open `index.html` in your browser. No server required!

For better development experience with live reload:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 🎨 Technologies Used

- **HTML5**: Semantic markup, SEO-friendly
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript ES6+**: Classes, modules, arrow functions, template literals
- **localStorage**: Persistent shopping cart
- **URL Parameters**: Dynamic comic detail pages

## 🛠️ Key Features Implementation

### Shopping Cart
- Stored in `localStorage` for persistence
- Survives page refresh and browser close
- Real-time updates across all pages

### Filtering & Sorting
- Client-side only, no server requests
- Instant updates using vanilla JavaScript
- URL parameter support for bookmarking filters

### Dynamic Detail Pages
- Single HTML page serves all comics
- Uses URL parameters (`?id=001`)
- Dynamically populated from `comics.js`

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly on mobile devices

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🎯 Performance

- No build step = instant load time
- Images loaded with `loading="lazy"`
- Minimal JavaScript, maximum performance
- CSS animations using GPU acceleration

## 📝 Notes

- All paths are relative for deployment compatibility
- Images are referenced from `./images/` directory
- No external dependencies except Google Fonts
- Works offline once loaded (except fonts)

## 🚧 Future Enhancements

- Add search functionality
- Implement wishlist feature
- Add user reviews
- Create comparison feature
- Add newsletter signup

---

Built with ❤️ for comic book enthusiasts
