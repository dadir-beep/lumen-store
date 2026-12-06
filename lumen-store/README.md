# LUMEN — Premium E-Commerce Store (Frontend-Only)

A complete, modern, responsive e-commerce storefront built with **React 18**, **Vite**, **Tailwind CSS**, **React Router** and **lucide-react**. No backend, database or real payment processing — everything runs in the browser with mock data and `localStorage` persistence.

## Run it

```bash
npm install
npm run dev
```

Then open the printed URL (default http://localhost:5173).

## Features

- **Homepage** — hero, perks, category tiles, featured products, promo banner, new arrivals, testimonials
- **Shop** — live search, category filters, price slider, rating filter, sale-only toggle, 5 sort modes, responsive filter drawer
- **Product details** — image, ratings, pricing/discounts, quantity selector, add to cart, wishlist, related products
- **Cart** — quantity controls, remove item, clear cart, free-shipping progress, order summary
- **Checkout** — validated shipping + payment form (demo), order creation, success page
- **Wishlist** — toggle hearts anywhere, add-all-to-cart, persistence
- **Auth (mock)** — register/login with localStorage; customer dashboard with editable profile and order history
- **Admin dashboard** — revenue/order/user stats, 7-day revenue chart, recent orders table, product table with **add** and **delete**
- **Persistence** — cart, wishlist, user, orders and catalog changes survive reloads via `localStorage`

## Demo accounts

| Role     | Email            | Password   |
|----------|------------------|------------|
| Customer | demo@lumen.com   | demo123    |
| Admin    | admin@lumen.com  | admin123   |

## Project structure

```
src/
├── context/StoreContext.jsx    # global state + localStorage + toasts
├── data/products.js            # mock catalog, categories, helpers
├── components/                 # Navbar, Footer, ProductCard, RatingStars, Toasts, ScrollToTop
└── pages/                      # Home, Shop, ProductDetails, Cart, Wishlist,
                                # Checkout, OrderSuccess, Login, Register, Account, Admin, NotFound
```

## Notes

- Product/admin-added images load from Unsplash CDN, so an internet connection is needed for images.
- Checkout is a demo: no card is charged and no data leaves the browser.
