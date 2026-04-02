# ANSO Pharmaceuticals — Website

Built with **Next.js 14 (JavaScript)** + **Tailwind CSS**

Made by **RAFF.CO** — owned by **Rafe Kalim**

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

---

## Customise Your Hero Background

Open `app/globals.css` and find `.bg-img`:

```css
.bg-img {
  background-image:
    linear-gradient(...),  /* keep this overlay */
    url('/hero-bg.jpg');   /* ← PUT YOUR IMAGE in /public/hero-bg.jpg */
  background-size: cover;
  background-position: center;
}
```

Just drop any image into `/public/` and update the `url()`.

---

## Set Your Calendly Link

In `components/Contact.js`, find and replace in two places:

```js
// 1. The popup button
window.open("https://calendly.com/your-calendly-link", "_blank")

// 2. The inline iframe
src="https://calendly.com/your-calendly-link"
```

---

## Update Contact Info

In `components/Contact.js`, update the info tiles array:

```js
{
  Icon: Phone,
  title: "Call Us",
  content: "+91 XXXXX XXXXX\nYour hours here",
},
{
  Icon: Mail,
  title: "Email Us",
  content: "your@email.com",
},
```

---

## Project Structure

```
anso-pharma/
├── app/
│   ├── globals.css       ← All styles, animations, variables
│   ├── layout.js         ← Root layout + metadata
│   └── page.js           ← Assembles all sections
├── components/
│   ├── Navbar.js         ← Glassmorphism sticky navbar
│   ├── Hero.js           ← Full-screen hero with parallax
│   ├── TrustStrip.js     ← Scrolling product name marquee
│   ├── Products.js       ← Filterable product catalog grid
│   ├── productData.js    ← All 24 products from the PDF catalog
│   ├── Journey.js        ← Timeline + stats + mission
│   ├── Contact.js        ← Calendly + enquiry form
│   └── Footer.js         ← Footer with RAFF.CO credit
├── public/
│   └── hero-bg.jpg       ← DROP YOUR HERO IMAGE HERE
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

---

## Sections

| Section | ID | Description |
|---|---|---|
| Navbar | — | Glassmorphism, scrolled state, mobile menu |
| Hero | `#hero` | Full-screen, parallax bg, CTA → #contact |
| Trust Strip | — | Auto-scrolling product name marquee |
| Products | `#products` | 24 products, category filters, expand cards |
| Journey | `#journey` | Timeline, stats, mission statement |
| Contact | `#contact` | Calendly embed + enquiry form |
| Footer | — | RAFF.CO credit |
