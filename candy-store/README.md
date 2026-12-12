# Candy Store — site structure

Static HTML/CSS/JS skeleton for an online candy store. No build step: open `index.html` or serve the folder
(`python3 -m http.server`).

## Pages
- `index.html` — home: announcement bar, header + mega menu, hero slider, trust strip, shop by category,
  best sellers rail, build-your-own-box promo, new arrivals, shop by occasion, brand story, reviews,
  social grid, newsletter, footer.
- `collection.html` — category/listing page: category chips, filter sidebar (filter drawer on mobile), sort, grid, pagination.
- `product.html?id=p1` — product page: gallery, size options, quantity, add to bag, subscribe & save,
  detail accordions, related products, reviews, sticky add-to-bag bar on mobile.

## Where to plug things in
| What | Where |
|---|---|
| Logo | Replace the `YOUR LOGO` spans in `assets/layout.js` (header, mobile menu, footer) |
| Products | `assets/products.js` (`CATALOG`, `CATEGORIES`) |
| Menu links | `NAV` array in `assets/layout.js` |
| Colors and fonts | CSS variables at the top of `assets/styles.css` |
| Images | Every grey `.ph` box is an image placeholder. Swap it for an `<img>` |
| Free-shipping threshold | `FREE_SHIP_AT` in `assets/layout.js` |

The cart is saved in the browser's localStorage for demo purposes. Checkout isn't wired up yet; connect it to
Shopify, Stripe or WooCommerce when you're ready.
