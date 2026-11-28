# clothes-website123

BlueThread — a modern clothing storefront built as a static site with HTML, Tailwind CSS and vanilla JavaScript. It ships with a local product catalogue, cart drawer, product detail pages and English / Khmer / Chinese language switching.

## Pages

- `index.html` — homepage: hero, categories, new arrivals, bestsellers, values, testimonials and newsletter
- `products.html` — shop with category / size / price filters, sorting and load-more
- `product-detail.html?id=p1` — product gallery, colour and size pickers, tabs and related products
- `contact.html` — contact form and store details

## Features

- Tailwind CSS (CDN) with a custom `brand` blue palette
- Multi-language copy in `js/i18n.js` with a header language switcher
- Local cart with drawer, quantity controls and a free-shipping progress bar
- Product photos served from `assets/image` with automatic SVG artwork fallback
- Reveal-on-scroll animations with `prefers-reduced-motion` support

## Project structure

```
index.html            homepage
products.html         shop listing
product-detail.html   product page
contact.html          contact page
css/style.css         base styles layered on Tailwind
js/
  i18n.js             translations + language switcher
  data.js             product catalogue (ids, prices, colours, image paths)
  artwork.js          SVG illustrations and photo fallback
  components.js       shared UI builders (product cards, ratings, prices)
  home.js             homepage rendering
  shop.js             filtering, sorting and pagination
  detail.js           product detail rendering
  cart.js             cart state + drawer
  layout.js           header, navigation and overlays
assets/image/         product photos p1.jpg … p12.jpg
```

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Product images

`assets/image/p1.jpg` … `p12.jpg` map to the product ids in `js/data.js`
(`p1` = Oversized Cotton Tee, `p2` = Everyday Hoodie, and so on). Replace a
file with a real photo of the same name to update the store; if a file is
missing, the product automatically falls back to its generated illustration.
