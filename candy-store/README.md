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

The cart is saved in the browser's localStorage. "Send order on WhatsApp" opens a pre-filled WhatsApp message to Amai (number in `WHATSAPP`, `assets/products.js`). Card payments can be added later via
PayFast or Yoco. Candy illustrations (`assets/art.js`) stand in until product photos are added.

## Brand: Amai (甘い)
- Tagline: "tantalizing taste buds". Category: Candy Store. Bio: "A small business based in Sedgefield. We have a full range of sweets."
- Address: Volstruis Street, Sedgefield, 6573, South Africa. Hours: always open.
- Phone/WhatsApp: +27 73 343 7014 (links use `https://wa.me/27733437014`). Email: mallowandmore@gmail.com
- Facebook: facebook.com/AmaiPortElizabeth. Instagram: @amaiportelizabeth
- Logo: `assets/logo.png` (transparent, for light backgrounds) and `assets/logo.jpg` (white background, used in the dark footer)
- Colors: logo red `#ED1B24` (CSS `--brand-bright`); `--brand` `#D1131B` is a slightly darker red so text stays readable. Black `#161616`, white.
