/* Shared layout: announcement bar, header + mega menu, mobile menu, cart drawer, footer.
   Each page includes <div id="site-header"></div> and <div id="site-footer"></div>. */
(function () {
  const FREE_SHIP_AT = 500; // free-shipping threshold in dollars
  const money = (n) => "R" + n.toFixed(2);

  const icon = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 7h14l-1 14H6L5 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };
  window.ICONS = icon;

  // Navigation structure — edit labels/links here and both desktop + mobile menus update.
  const NAV = [
    { label: "Shop All", href: "collection.html", mega: {
        "By Type": ["Gummies", "Sour Candy", "Chocolate", "Hard Candy", "Lollipops", "Licorice"],
        "By Flavor": ["Fruity", "Sour", "Sweet & Salty", "Mint", "Caramel"],
        "Dietary": ["Sugar Free", "Vegan", "Gluten Free", "Kosher"],
        promo: "Build your own Pick & Mix box" } },
    { label: "Best Sellers", href: "collection.html?c=best" },
    { label: "New", href: "collection.html?c=new" },
    { label: "Build Your Box", href: "index.html#build-box" },
    { label: "Gifts", href: "collection.html?c=gifts", mega: {
        "By Occasion": ["Birthday", "Thank You", "Holidays", "Wedding & Party Favors", "Corporate Gifts"],
        "By Price": ["Under R100", "R100 – R250", "R250 – R500", "Luxury"],
        "Gift Types": ["Gift Boxes", "Candy Bouquets", "Gift Cards", "Subscriptions"],
        promo: "Gifts they’ll actually eat" } },
    { label: "Bulk & Party", href: "collection.html?c=bulk" },
    { label: "Sale", href: "collection.html?c=sale", sale: true },
  ];

  const slug = (s) => "collection.html?c=" + encodeURIComponent(s.toLowerCase().replace(/[^a-z0-9]+/g, "-"));

  function megaHTML(m) {
    const cols = Object.entries(m).filter(([k]) => k !== "promo").map(([title, links]) => `
      <div><h4>${title}</h4><ul>${links.map((l) => `<li><a href="${slug(l)}">${l}</a></li>`).join("")}</ul></div>`).join("");
    return `<div class="mega"><div class="container mega__grid">${cols}
      <a class="mega__promo" href="index.html#build-box"><div class="art-tile" style="background:#ffe3e3">${candyArt("jar")}</div><strong>${m.promo} →</strong></a>
    </div></div>`;
  }

  const header = `
  <div class="announce" role="region" aria-label="Announcements">
    <div class="announce__track">
      <span>Free delivery in Sedgefield on orders over R${FREE_SHIP_AT}</span>
      <span>Order on WhatsApp: 073 343 7014</span>
      <span>Collect in Sedgefield or get it delivered</span>
    </div>
  </div>
  <header class="header">
    <div class="container header__bar">
      <div style="display:flex;align-items:center;gap:8px">
        <button class="icon-btn menu-toggle" data-open="menu" aria-label="Open menu">${icon.menu}</button>
        <a href="index.html" class="logo" aria-label="Amai home"><img src="assets/logo.png" alt="Amai — tantalizing taste buds" class="logo__img"></a>
      </div>
      <form class="header__search" role="search" action="collection.html">
        <label class="search"><span class="visually-hidden">Search</span>${icon.search}
          <input type="search" name="q" placeholder="Search gummies, chocolate, gifts…"></label>
      </form>
      <div class="header__icons">
        <a class="icon-btn" href="collection.html" aria-label="Search">${icon.search}</a>
        <a class="icon-btn hide-sm" href="#" aria-label="Account">${icon.user}</a>
        <a class="icon-btn hide-sm" href="#" aria-label="Wishlist">${icon.heart}</a>
        <button class="icon-btn" data-open="cart" aria-label="Open cart">${icon.bag}<span class="cart-count" data-cart-count>0</span></button>
      </div>
    </div>
    <nav class="nav" aria-label="Main">
      <ul class="container nav__list">
        ${NAV.map((n) => `<li class="nav__item"><a class="nav__link${n.sale ? " nav__link--sale" : ""}" href="${n.href}">${n.label}</a>${n.mega ? megaHTML(n.mega) : ""}</li>`).join("")}
      </ul>
    </nav>
  </header>

  <div class="drawer drawer--left" id="drawer-menu" aria-hidden="true">
    <div class="drawer__overlay" data-close></div>
    <div class="drawer__panel" role="dialog" aria-label="Menu">
      <div class="drawer__head"><img src="assets/logo.png" alt="Amai" class="logo__img"><button class="icon-btn" data-close aria-label="Close">${icon.close}</button></div>
      <div class="drawer__body">
        <form action="collection.html" style="margin-bottom:12px"><label class="search">${icon.search}<input type="search" name="q" placeholder="Search candy…"></label></form>
        <nav class="mobile-nav">
          ${NAV.map((n) => n.mega
            ? `<details><summary>${n.label}</summary>${Object.entries(n.mega).filter(([k]) => k !== "promo").map(([t, ls]) => `<ul><li><strong>${t}</strong></li>${ls.map((l) => `<li><a href="${slug(l)}">${l}</a></li>`).join("")}</ul>`).join("")}</details>`
            : `<a href="${n.href}"${n.sale ? ' style="color:var(--brand)"' : ""}>${n.label}</a>`).join("")}
        </nav>
      </div>
      <div class="drawer__foot"><a class="btn btn--ghost btn--block" href="#">Sign in / Create account</a></div>
    </div>
  </div>

  <div class="drawer drawer--right" id="drawer-cart" aria-hidden="true">
    <div class="drawer__overlay" data-close></div>
    <div class="drawer__panel" role="dialog" aria-label="Cart">
      <div class="drawer__head"><h3>Your Bag (<span data-cart-count>0</span>)</h3><button class="icon-btn" data-close aria-label="Close">${icon.close}</button></div>
      <div class="drawer__body">
        <div class="free-ship"><span data-free-ship-msg></span><div class="free-ship__bar"><span data-free-ship-bar></span></div></div>
        <div data-cart-lines></div>
      </div>
      <div class="drawer__foot">
        <div class="cart-subtotal"><span>Subtotal</span><span data-cart-subtotal>R0.00</span></div>
        <p style="font-size:.8rem;color:var(--muted);margin:0 0 12px">Your order opens in WhatsApp. We confirm collection or delivery and payment there.</p>
        <a class="btn btn--block btn--wa" data-checkout href="https://wa.me/27733437014" target="_blank" rel="noopener">${icon.wa} Send order on WhatsApp</a>
      </div>
    </div>
  </div>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <span class="footer__logo"><img src="assets/logo.jpg" alt="Amai — tantalizing taste buds"></span>
          <p style="max-width:34ch">A small business based in Sedgefield. We have a full range of sweets.</p>
          <ul class="footer__contact">
            <li>📍 Volstruis Street, Sedgefield, 6573, South Africa</li>
            <li>📞 <a href="tel:+27733437014">+27 73 343 7014</a></li>
            <li>✉️ <a href="mailto:mallowandmore@gmail.com">mallowandmore@gmail.com</a></li>
            <li>🕒 Always open</li>
          </ul>
          <div class="social"><a href="https://www.facebook.com/AmaiPortElizabeth/" aria-label="Facebook" target="_blank" rel="noopener">FB</a><a href="https://www.instagram.com/amaiportelizabeth/" aria-label="Instagram" target="_blank" rel="noopener">IG</a><a href="https://wa.me/27733437014" aria-label="WhatsApp" target="_blank" rel="noopener">WA</a></div>
        </div>
        <div><h4>Shop</h4><ul><li><a href="collection.html">Shop All</a></li><li><a href="collection.html?c=best">Best Sellers</a></li><li><a href="collection.html?c=new">New Arrivals</a></li><li><a href="index.html#build-box">Build Your Box</a></li><li><a href="collection.html?c=gifts">Gifts</a></li><li><a href="#">Gift Cards</a></li></ul></div>
        <div><h4>Help</h4><ul><li><a href="#">FAQ</a></li><li><a href="#">Shipping &amp; Delivery</a></li><li><a href="index.html#how">How to Order</a></li><li><a href="https://wa.me/27733437014" target="_blank" rel="noopener">WhatsApp Us</a></li></ul></div>
        <div><h4>About</h4><ul><li><a href="index.html#story">Our Story</a></li><li><a href="index.html#parties">Parties &amp; Bulk</a></li><li><a href="index.html#parties">Corporate Gifting</a></li></ul></div>
        <div><h4>Follow</h4><ul><li><a href="https://www.facebook.com/AmaiPortElizabeth/" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://www.instagram.com/amaiportelizabeth/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://wa.me/27733437014" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>
      </div>
      <div class="footer__bottom">
        <span>© <span data-year></span> Amai, Sedgefield. All rights reserved. · <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Accessibility</a></span>
        <div class="payments"><span>VISA</span><span>MASTERCARD</span><span>PAYFAST</span><span>SNAPSCAN</span><span>YOCO</span><span>EFT</span></div>
      </div>
    </div>
  </footer>`;

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Drawers ---------- */
  function openDrawer(name) {
    const d = document.getElementById("drawer-" + name);
    d.classList.add("is-open"); d.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawers() {
    document.querySelectorAll(".drawer.is-open").forEach((d) => { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); });
    document.body.style.overflow = "";
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { openDrawer(o.dataset.open); return; }
    if (e.target.closest("[data-close]")) closeDrawers();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawers(); });

  /* ---------- Cart (localStorage; swap for your platform's cart API later) ---------- */
  const KEY = "candy-cart";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const write = (c) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} render(); };
  const find = (id, line) => (window.CATALOG || []).find((p) => p.id === id) || (line && line.custom);

  function render() {
    const cart = read();
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const subtotal = cart.reduce((s, l) => s + (find(l.id, l)?.price || 0) * l.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = count));
    document.querySelector("[data-cart-subtotal]").textContent = money(subtotal);
    const left = Math.max(0, FREE_SHIP_AT - subtotal);
    document.querySelector("[data-free-ship-msg]").innerHTML = left > 0
      ? `You're <strong>${money(left)}</strong> away from free delivery in Sedgefield!` : "<strong>You've unlocked free delivery!</strong>";
    document.querySelector("[data-free-ship-bar]").style.width = Math.min(100, (subtotal / FREE_SHIP_AT) * 100) + "%";
    const lines = document.querySelector("[data-cart-lines]");
    lines.innerHTML = cart.length ? cart.map((l) => {
      const p = find(l.id, l); if (!p) return "";
      return `<div class="cart-line">
        <div class="art-tile art-tile--sm" style="background:${p.tint || "#ffe3e3"}">${candyArt(p.art, p.color)}</div>
        <div><div class="cart-line__name">${p.name}</div><div style="font-size:.85rem;color:var(--muted)">${p.category}</div>
          <div class="qty" style="margin-top:8px"><button data-qty="${p.id}" data-d="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-qty="${p.id}" data-d="1" aria-label="Increase">+</button></div></div>
        <div style="text-align:right"><div class="price">${money(p.price * l.qty)}</div><button class="link-btn" data-remove="${p.id}">Remove</button></div>
      </div>`;
    }).join("") : `<div class="cart-empty"><p>Your bag is empty.</p><a class="btn" href="collection.html">Start shopping</a></div>`;
    const msg = ["Hi Amai! I'd like to order:"].concat(cart.map((l) => {
      const p = find(l.id, l); return p ? `- ${l.qty} x ${p.name}${p.detail ? " (" + p.detail + ")" : ""} = ${money(p.price * l.qty)}` : "";
    }).filter(Boolean), [`Total: ${money(subtotal)}`]).join("\n");
    document.querySelector("[data-checkout]").href = "https://wa.me/" + (window.WHATSAPP || "27733437014") + "?text=" + encodeURIComponent(msg);
  }

  window.addToCart = function (id, qty = 1, custom) {
    const cart = read(); const line = cart.find((l) => l.id === id);
    line ? (line.qty += qty) : cart.push(custom ? { id, qty, custom } : { id, qty });
    write(cart); openDrawer("cart");
  };
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]"); if (add) { e.preventDefault(); window.addToCart(add.dataset.add); }
    const q = e.target.closest("[data-qty]");
    if (q) { const cart = read(); const l = cart.find((x) => x.id === q.dataset.qty); l.qty += +q.dataset.d; write(cart.filter((x) => x.qty > 0)); }
    const r = e.target.closest("[data-remove]"); if (r) write(read().filter((x) => x.id !== r.dataset.remove));
  });

  /* ---------- Product card template (used by all pages) ---------- */
  window.productCard = function (p) {
    const badgeCls = p.badge === "New" ? " card__badge--new" : "";
    return `<article class="card">
      <div class="card__media">
        <a href="product.html?id=${p.id}" class="art-tile" style="background:${p.tint}" aria-label="${p.name}">${candyArt(p.art, p.color)}</a>
        ${p.badge ? `<span class="card__badge${badgeCls}">${p.badge}</span>` : ""}
        <button class="icon-btn card__wish" aria-label="Add to wishlist">${icon.heart}</button>
        <button class="btn card__quick" data-add="${p.id}">Add to Bag</button>
      </div>
      <div class="card__meta">${p.category}</div>
      <a href="product.html?id=${p.id}" class="card__title">${p.name}</a>
      <div class="price">${money(p.price)}${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ""}</div>
    </article>`;
  };
  window.money = money;

  render();
})();
