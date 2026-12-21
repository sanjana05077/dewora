# Dewora - Skincare & Cosmetics Store 💄

Dewora is a clean, multi-page beauty website built with plain HTML, CSS and JavaScript. Shoppers can browse skincare and makeup by category, skin type and form, compare ingredients, prices and ratings, then buy, rebuy or return products. It runs straight in the browser with no frameworks, no backend and no API keys.

## ✨ Features

* **Skincare & Cosmetics Catalogue:** Face wash, serum, moisturiser and sunscreen, plus primer, foundation, blush, lipstick, eyeshadow, brushes and more.
* **Smart Filters:** Filter by category, skin type (oily, dry, normal, sensitive) and form (gel, liquid, stick, powder, cream).
* **Product Details:** Each card shows key ingredients, price, star rating and a link to the retailer listing.
* **Orders Page:** Buy, buy again (keeps one entry with the latest date), request a return, or delete an order.
* **Reviews & Trusted Customers:** Visitors can rate the site, see the total and average rating, and view the best feedback.
* **Polished Design:** White and navy theme, translucent navigation bar, dropdown menus, hover-lift cards and a navy footer with social icons.
* **Easy to Extend:** All products live in a single `data.js` file.

## 🛠️ Tech Stack

* **Structure:** HTML5
* **Styling:** CSS3 (Flexbox, Grid, custom properties)
* **Logic:** Vanilla JavaScript
* **Storage:** Browser `localStorage` for orders and reviews
* **Icons & Fonts:** Font Awesome, Google Fonts
* **Hosting:** Vercel

## 🚀 Setup & Installation

### 1. Clone the Repository

```
git clone https://github.com/your-username/dewora.git
cd dewora
```

### 2. Run the Site

No installation is needed. Open `index.html` in your browser, or use the **Live Server** extension in VS Code.

### 3. Add Your Products and Photos

* Add or edit products in `data.js`.
* Save product photos in the `images/` folder, using the file name given in each product's `photo` field.

## 📁 Project Structure

```
dewora/
├── index.html        # Home page
├── skincare.html     # Skincare products
├── cosmetics.html    # Cosmetics products
├── about.html        # About Dewora
├── customers.html    # Trusted customers
├── reviews.html      # Site reviews
├── contact.html      # Contact, orders, returns
├── style.css         # Styling for every page
├── script.js         # Filters, cart/orders, reviews, footer
├── data.js           # Product data
└── images/           # Product photos and backgrounds
```

## ⚠️ Notes

* Orders and reviews are saved in each visitor's own browser, so they are not shared between users.
* Product names, prices and ratings are sample data gathered from public listings and may change.
* This is a student project, not a real store.
