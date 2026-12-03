/* =====================================================================
   CLIENT: ShopEase — full example (shopping app with working cart).
   Made from clients/_template. See that file for all options.
   ===================================================================== */
const PRODUCTS = [
  { name: "Air Runner",  price: 89,  rate: "4.8", emoji: "👟", bg: "#E0E7FF" },
  { name: "Smart Watch", price: 199, rate: "4.9", emoji: "⌚", bg: "#FCE7F3" },
  { name: "Travel Bag",  price: 65,  rate: "4.6", emoji: "🎒", bg: "#DCFCE7" },
  { name: "Headphones",  price: 149, rate: "4.7", emoji: "🎧", bg: "#FEF3C7" },
  { name: "Sunglasses",  price: 45,  rate: "4.5", emoji: "🕶️", bg: "#E0F2FE" },
  { name: "Camera",      price: 399, rate: "4.9", emoji: "📷", bg: "#F3E8FF" },
];

TF.register({
  client:  "Your Company",
  name:    "ShopEase",
  tagline: "Shop smarter, live better",
  colors:  { brand: "#6C4CF1", brand2: "#9B7BFF" },

  start: "splash",
  tabs: [
    { id: "home",          label: "Home",    icon: "home" },
    { id: "cart",          label: "Cart",    icon: "cart" },
    { id: "notifications", label: "Alerts",  icon: "bell" },
    { id: "profile",       label: "Profile", icon: "user" },
  ],

  screens: [
    {
      id: "splash", title: "Splash", className: "full splash", lightStatus: true,
      next: { to: "onboarding", after: 2200 },
      html: `
        <div class="app-icon">{{initial}}</div>
        <h1>{{name}}</h1><p>{{tagline}}</p>
        <div class="loader"><i></i></div>
        <div class="powered">Powered by Techfami</div>`
    },
    {
      id: "onboarding", title: "Welcome", className: "full onb",
      html: `
        <div class="onb-art"><div class="blob">🛍️</div></div>
        <div class="dots"><i class="on"></i><i></i><i></i></div>
        <h2>Everything you love, in {{name}}</h2>
        <p>Browse products, order in seconds and track your delivery live. All in one simple app.</p>
        <button class="btn" data-go="login">Get Started</button>
        <button class="btn ghost" data-go="home">Skip for now</button>`
    },
    {
      id: "login", title: "Login", className: "white",
      html: `
        <div class="avatar" style="width:64px;height:64px;border-radius:20px;font-size:26px;margin-top:30px">{{initial}}</div>
        <h2 class="h1" style="margin-top:22px">Welcome back 👋</h2>
        <p class="muted" style="margin:8px 0 26px">Sign in to continue to {{name}}</p>
        <input class="input" type="email" placeholder="Email address" value="demo@client.com">
        <input class="input" type="password" placeholder="Password" value="password">
        <div style="text-align:right;margin:-2px 0 22px"><button class="link" data-toast="Reset link sent to your email">Forgot password?</button></div>
        <button class="btn" data-go="home" data-toast="Signed in successfully">Sign In</button>
        <p class="muted center" style="margin:22px 0 14px">or continue with</p>
        <button class="btn outline" data-go="home"> Continue with Apple</button>
        <button class="btn outline" style="margin-top:10px" data-go="home"><b style="color:#4285F4">G</b> Continue with Google</button>
        <p class="muted center" style="margin-top:22px">New here? <button class="link" data-toast="Sign up screen (coming in full app)">Create account</button></p>`
    },
    {
      id: "home", title: "Home",
      html: `
        <div class="row">
          <div class="row" style="justify-content:flex-start">
            <div class="avatar">A</div>
            <div><div class="muted" style="font-size:13px">Good morning</div><b>Alex Morgan</b></div>
          </div>
          <button class="icon-btn" data-go="notifications">[[icon:bell]]<i class="dot"></i></button>
        </div>
        <div class="search">[[icon:search]]Search products…</div>
        <div class="banner">
          <small>Limited offer</small>
          <h3>Get 30% off your first order</h3>
          <button data-toast="Coupon WELCOME30 applied 🎉">Claim now</button>
        </div>
        <div class="sec-title">Categories</div>
        <div class="pills">
          <button class="pill on" data-select="cat">All</button><button class="pill" data-select="cat">Shoes</button>
          <button class="pill" data-select="cat">Watches</button><button class="pill" data-select="cat">Bags</button><button class="pill" data-select="cat">Tech</button>
        </div>
        <div class="row sec-title"><span>Popular</span><button class="link">See all</button></div>
        <div class="grid2" id="grid"></div>`
    },
    {
      id: "detail", title: "Product",
      html: `
        <div class="top-nav">
          <button class="icon-btn" data-back>[[icon:back]]</button><b>Details</b>
          <button class="icon-btn" data-action="fav">[[icon:heart]]</button>
        </div>
        <div class="hero-img" id="dImg"></div>
        <div class="row mt">
          <div><h2 class="h2" id="dName"></h2><div class="muted" id="dRate"></div></div>
          <div class="qty"><button data-action="minus">−</button><span id="qVal">1</span><button data-action="plus">+</button></div>
        </div>
        <div class="sec-title" style="font-size:16px">Size</div>
        <div class="sizes"><button class="size" data-select="size">S</button><button class="size on" data-select="size">M</button><button class="size" data-select="size">L</button><button class="size" data-select="size">XL</button></div>
        <div class="sec-title" style="font-size:16px">Description</div>
        <p class="muted" style="line-height:1.6;padding-bottom:40px">Premium quality, made to last. Free delivery on orders over $50 and easy 30-day returns.</p>
        <div class="bottom-bar">
          <div class="total"><small>Total price</small><b id="dTotal">$0</b></div>
          <button class="btn" style="flex:1" data-action="addCart">Add to Cart</button>
        </div>`
    },
    { id: "cart", title: "Cart", html: `<div class="top-nav"><span></span><b>My Cart</b><span></span></div><div id="cartList"></div>` },
    {
      id: "success", title: "Order done", className: "full success",
      html: `
        <div class="check"><div>[[icon:check]]</div></div>
        <h2 class="h1">Order Placed!</h2>
        <p class="muted" style="margin:10px 0 30px;line-height:1.5">Thank you for your order. You'll get a notification when it's on the way.</p>
        <div style="width:100%"><button class="btn" data-go="notifications">Track Order</button><button class="btn ghost" data-go="home">Back to Home</button></div>`
    },
    {
      id: "notifications", title: "Alerts",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Notifications</b><span style="width:44px"></span></div>
        <div class="notif"><div class="ni" style="background:#DBEAFE">🚚</div><div><b>Your order is on the way</b><p>Driver arrives in about 25 minutes.</p><small>Just now</small></div></div>
        <div class="notif"><div class="ni" style="background:#DCFCE7">✅</div><div><b>Payment confirmed</b><p>We received your payment successfully.</p><small>2 min ago</small></div></div>
        <div class="notif"><div class="ni" style="background:#FEF3C7">🎁</div><div><b>Weekend sale is live</b><p>Up to 50% off on selected items.</p><small>Yesterday</small></div></div>
        <div class="notif"><div class="ni" style="background:#F3E8FF">⭐</div><div><b>Rate your last order</b><p>Tell us how we did and earn points.</p><small>2 days ago</small></div></div>`
    },
    {
      id: "profile", title: "Profile",
      html: `
        <div class="center" style="padding:10px 0 20px"><div class="avatar lg">A</div><h2 class="h2">Alex Morgan</h2><p class="muted">alex.morgan@email.com</p></div>
        <div class="stats"><div><b>12</b><small>Orders</small></div><div><b>5</b><small>Wishlist</small></div><div><b>340</b><small>Points</small></div></div>
        <div class="list">
          <button class="list-row" data-toast="Edit profile screen"><div class="li">👤</div><span>Edit Profile</span>›</button>
          <button class="list-row" data-go="notifications"><div class="li">🔔</div><span>Notifications</span>›</button>
          <button class="list-row" data-toast="Saved addresses screen"><div class="li">📍</div><span>Addresses</span>›</button>
          <button class="list-row" data-toast="Payment methods screen"><div class="li">💳</div><span>Payment Methods</span>›</button>
        </div>
        <div class="list">
          <div class="list-row"><div class="li">🌙</div><span>Dark Mode</span><button class="toggle" data-toggle></button></div>
          <div class="list-row"><div class="li">📩</div><span>Email Updates</span><button class="toggle on" data-toggle></button></div>
        </div>
        <div class="list"><button class="list-row danger" data-go="login"><div class="li" style="background:#FEE2E2;color:#EF4444">⎋</div><span>Log Out</span></button></div>`
    },
  ],

  /* ---------- client-only styles ---------- */
  css: `
    .qty{display:flex;align-items:center;gap:14px;background:#fff;border-radius:999px;padding:6px}
    .qty button{width:34px;height:34px;border-radius:50%;background:var(--app-bg);font-size:18px;font-weight:600}
    .qty span{font-weight:700;min-width:16px;text-align:center}
    .sizes{display:flex;gap:10px}
    .size{width:52px;height:44px;border-radius:12px;background:#fff;font-weight:600;border:1.5px solid transparent}
    .size.on{border-color:var(--brand);color:var(--brand)}
    .total small{color:var(--app-muted);font-size:12px}
    .total b{display:block;font-size:22px}
    .cart-item{display:flex;gap:12px;align-items:center;background:#fff;padding:12px;border-radius:18px;margin-bottom:10px}
    .cart-item .img{width:70px;height:70px;border-radius:14px;display:grid;place-items:center;font-size:34px;flex:none}
    .cart-item .info{flex:1}
    .summary .row{padding:6px 0;font-size:14px}
    .summary .row.t{border-top:1px dashed #E5E7EB;margin-top:6px;padding-top:12px;font-weight:700;font-size:17px}`,

  /* ---------- client logic ---------- */
  init(api) {
    api.state = { cart: [], item: PRODUCTS[0], qty: 1 };
    api.$('#grid').innerHTML = PRODUCTS.map((p, i) => `
      <button class="tile" data-action="open" data-id="${i}">
        <div class="img" style="background:${p.bg}">${p.emoji}</div>
        <b>${p.name}</b><div class="muted" style="font-size:12px">⭐ ${p.rate}</div><div class="accent">$${p.price}</div>
      </button>`).join("");
    fillDetail(api);
    api.setBadge("cart", 0);
  },

  onShow(id, api) {
    if (id === "cart") renderCart(api);
  },

  actions: {
    open(el, api)  { api.state.item = PRODUCTS[+el.dataset.id]; api.state.qty = 1; fillDetail(api); api.go("detail"); },
    plus(el, api)  { api.state.qty++; fillDetail(api); },
    minus(el, api) { api.state.qty = Math.max(1, api.state.qty - 1); fillDetail(api); },
    fav(el, api)   { const on = el.classList.toggle("on"); el.style.color = on ? "#EF4444" : ""; api.toast(on ? "Added to wishlist ❤️" : "Removed from wishlist"); },
    addCart(el, api) {
      const { cart, item, qty } = api.state;
      const f = cart.find(c => c.name === item.name);
      f ? f.qty += qty : cart.push({ ...item, qty });
      updateBadge(api); api.toast(`${item.name} added to cart`);
    },
    remove(el, api) { api.state.cart.splice(+el.dataset.id, 1); updateBadge(api); renderCart(api); api.toast("Item removed"); },
    checkout(el, api) { api.state.cart = []; updateBadge(api); api.go("success"); },
  },
});

/* ---------- helpers ---------- */
function fillDetail(api) {
  const { item, qty } = api.state;
  api.$("#dImg").style.background = item.bg; api.$("#dImg").textContent = item.emoji;
  api.$("#dName").textContent = item.name;
  api.$("#dRate").textContent = `⭐ ${item.rate} · 120 reviews`;
  api.$("#qVal").textContent = qty;
  api.$("#dTotal").textContent = "$" + item.price * qty;
}
function updateBadge(api) { api.setBadge("cart", api.state.cart.reduce((s, c) => s + c.qty, 0)); }
function renderCart(api) {
  const cart = api.state.cart, list = api.$("#cartList");
  if (!cart.length) {
    list.innerHTML = `<div class="empty"><div class="big">🛒</div><b style="color:var(--app-text)">Your cart is empty</b><p style="margin:6px 0 20px">Add something you like</p><button class="btn" data-go="home">Start Shopping</button></div>`;
    return;
  }
  const sub = cart.reduce((s, c) => s + c.price * c.qty, 0), ship = 5;
  list.innerHTML = cart.map((c, i) => `
    <div class="cart-item">
      <div class="img" style="background:${c.bg}">${c.emoji}</div>
      <div class="info"><b>${c.name}</b><div class="muted">Qty ${c.qty}</div><div class="accent" style="color:var(--brand);font-weight:700">$${c.price * c.qty}</div></div>
      <button data-action="remove" data-id="${i}" style="color:#EF4444;font-size:20px;padding:8px">✕</button>
    </div>`).join("") + `
    <div class="box summary">
      <div class="row"><span class="muted">Subtotal</span><b>$${sub}</b></div>
      <div class="row"><span class="muted">Delivery</span><b>$${ship}</b></div>
      <div class="row t"><span>Total</span><span>$${sub + ship}</span></div>
    </div>
    <button class="btn mt" data-action="checkout">Checkout</button>`;
}
