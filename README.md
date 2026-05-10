# Pentspeck — Premium Calculator eCommerce Website

A modern, animated, responsive eCommerce website for Casio scientific calculators built with **HTML, CSS, and Vanilla JavaScript**.

## 🎨 Features

✅ **Modern UI** — Glassmorphism design, gradient accents, smooth animations  
✅ **4 Products** — fx-991CW, fx-991CW Pink, fx-991ES Plus, fx-991ES Plus Pink  
✅ **Sticky Navbar** — Glass effect, smooth scroll navigation, mobile hamburger menu  
✅ **Hero Section** — Full-screen with background image, gradient overlay, animated CTAs  
✅ **Product Grid** — Responsive 3-column (2 on tablet, 1 on mobile) with hover effects  
✅ **Live Search & Filter** — Filter by category, search by name/description  
✅ **Product Modal** — Detailed view with features, specs, warranty, payment methods  
✅ **Dark Mode Toggle** — Theme persistence in localStorage  
✅ **Scroll Animations** — AOS library for fade/slide/zoom on scroll  
✅ **Scroll Progress Bar** — Visual indicator at top of page  
✅ **Back-to-Top Button** — Appears after scrolling down  
✅ **Floating Help Button** — Quick contact link  
✅ **Google Form Integration** — Direct order link: https://forms.gle/TyP7BwGcFxpLq1EN6  
✅ **Footer** — Brand, socials, copyright  
✅ **Mobile Responsive** — Fully optimized for all screen sizes  

---

## 📁 File Structure

```
Pentspeck/
├── index.html              # Main HTML structure
├── style.css               # Complete styling (glassmorphism, animations, responsive)
├── script.js               # Vanilla JS (products, filtering, modal, theme, scroll effects)
├── Casio Fx-991CW..webp    # Product image
├── Casio Fx-991ES Plus.jpg # Product image
├── Casio Fx-991ES Plus - Pink.jpg  # Product image
├── Casio fx-991cw - Pink.avif      # Product image
├── Pentspeck.JPG           # Hero background image
└── README.md               # This file
```

---

## 🚀 Quick Start

### Local Development

```bash
# Navigate to project folder
cd /Users/chenithithsara/Dev/Pentspeck

# Start local server (Python 3)
python3 -m http.server 8000

# Open browser
open http://localhost:8000
```

### Or with Node.js (if available)

```bash
npx serve
```

---

## 📦 Products

| Product | Price | Image | Category |
|---------|-------|-------|----------|
| fx-991CW | Rs.7,899/- | Casio Fx-991CW..webp | Scientific |
| fx-991CW (Pink) | Rs.9,399/- | Casio fx-991cw - Pink.avif | Scientific |
| fx-991ES Plus | Rs.6,899/- | Casio Fx-991ES Plus.jpg | Scientific |
| fx-991ES Plus (Pink) | Rs.8,399/- | Casio Fx-991ES Plus - Pink.jpg | Scientific |

---

## 🎯 Key Sections

### Navbar
- Sticky positioning with glassmorphism effect
- Links: Home, Products, About, Contact
- Dark mode toggle (🌙)
- Mobile hamburger menu with animation

### Hero Section
- Full-screen background with `Pentspeck.JPG`
- Animated headline "Pentspeck Calculators"
- Subheading: "Precision Tools. Modern Design."
- CTA buttons: "Explore Products" & "Learn More"
- AOS fade-up animations with staggered delays

### Products Section
- Live search bar (filters by name, description, category)
- Category filter buttons (All, Scientific)
- Responsive grid layout
- Hover effects: scale, shadow, glow
- "View Details" button opens modal

### Product Modal
- Large product image
- Full description, features list, specifications
- **1-Year Calculator-to-Calculator Replacement Warranty** info
- Payment methods: COD & Online
- **Order Now** button → Google Form (https://forms.gle/TyP7BwGcFxpLq1EN6)
- Animated modal entry (GSAP)

### Footer
- Brand name & tagline
- Social links
- Copyright & year auto-update

---

## 🎨 Design System

### Color Palette
- **Primary Accent**: `#7c5cff` (Purple)
- **Secondary Accent**: `#00d4ff` (Cyan)
- **Background**: `#0f1724` (Dark Blue)
- **Text**: `#e6eef8` (Light)
- **Muted**: `#9aa4b2` (Gray)

### Typography
- Font Family: Inter, ui-sans-serif, system-ui
- Smooth rendering with `-webkit-font-smoothing: antialiased`

### Effects
- **Glassmorphism**: `backdrop-filter: blur()`, transparent backgrounds
- **Gradients**: Linear & radial gradients throughout
- **Shadows**: Subtle box-shadows for depth
- **Animations**: AOS library + GSAP for smooth effects

---

## ⚙️ JavaScript Features

- **AOS (Animate On Scroll)**: Scroll-triggered animations
- **GSAP**: Smooth modal entrance animations
- **Event Delegation**: Efficient event handling for dynamic content
- **LocalStorage**: Dark mode preference persistence
- **Smooth Scrolling**: Offset for sticky navbar
- **Dynamic Product Rendering**: Cards generated from JS array
- **Live Filtering**: Real-time search & category filtering
- **Modal Management**: Open/close with ESC key support

---

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (3-column grid)
- **Tablet**: 900px - 1199px (2-column grid, mobile nav visible)
- **Mobile**: < 900px (1-column grid, hamburger menu)

---

## 🔧 Customization

### Change Products
Edit `script.js` — modify the `products` array:
```js
const products = [
  {
    id: 'unique-id',
    name: 'Product Name',
    category: 'scientific',
    price: 'Rs.X/-',
    img: 'image-filename.jpg',
    short: 'Short description',
    description: 'Full description',
    features: ['Feature 1', 'Feature 2'],
    specs: { key: 'value' }
  }
];
```

### Update Google Form Link
In `script.js`, search for the order button and update:
```js
order.href = 'https://forms.gle/YOUR-FORM-ID';
```

### Change Colors
Edit `style.css` CSS variables:
```css
:root {
  --accent: #7c5cff;  /* Primary color */
  --glass: rgba(255,255,255,0.06);  /* Glass effect */
}
```

### Toggle Dark Mode
Automatically saved; can be preset by adding `dark` class to `<html>`:
```html
<html class="dark">
```

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts, select Pentspeck folder
```

### Option 2: Netlify
Drag & drop the folder to https://app.netlify.com/drop

### Option 3: GitHub Pages
1. Push to GitHub repo
2. Go to Settings → Pages
3. Select `main` branch, `/root` folder
4. Deploy

### Option 4: Traditional Hosting
Upload all files to any web host (GoDaddy, Bluehost, etc.)

---

## 📊 Browser Support

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📄 License

Free to use and modify. Built with ❤️ for Pentspeck.

---

## 🎯 Next Steps

- [ ] Add more products or variants
- [ ] Integrate backend for order management
- [ ] Add customer reviews/ratings section
- [ ] Implement email notifications
- [ ] Add WhatsApp/Telegram order links
- [ ] SEO optimization (meta tags, structured data)
- [ ] Analytics integration (Google Analytics)
- [ ] A/B testing for CTAs

---

**Questions?** Modify any file directly or reach out! 🚀
