/* =====================================================================
   CLIENT TEMPLATE — copy this whole folder for each new client.
     1. Copy  clients/_template  →  clients/yourclient
     2. Add a line for it in      clients/clients.js
     3. Open   index.html?client=yourclient
   Only change THIS file. The phone frame and TechFami branding stay shared.

   Tap behaviour you can put on any element in a screen's html:
     data-go="screenId"   data-back   data-toast="Message"
     data-toggle          data-select="group"   data-action="name"
   Placeholders: {{name}} {{tagline}} {{initial}} {{client}}
   Built-in icons: [[icon:home]] cart bell user search heart back
                   calendar chat grid map settings check
   Ready-made styles (core/frame.css): btn, btn ghost, btn outline, input,
     h1, h2, muted, row, sec-title, box, grid2, tile, banner, pills/pill,
     list/list-row, toggle, notif, stats, avatar, icon-btn, top-nav,
     splash, onb, success/check, empty, hero-img, bottom-bar
   ===================================================================== */
TF.register({

  /* ---------- 1. Client details ---------- */
  client:  "Client Company",
  name:    "AppName",
  tagline: "Your app tagline here",
  colors:  { brand: "#6C4CF1", brand2: "#9B7BFF" },

  /* ---------- 2. First screen + bottom tab bar ---------- */
  start: "splash",
  tabs: [
    { id: "home",    label: "Home",    icon: "home" },
    { id: "alerts",  label: "Alerts",  icon: "bell" },
    { id: "profile", label: "Profile", icon: "user" },
  ],

  /* ---------- 3. Screens (add / remove / edit freely) ----------
     id:          name used by data-go
     title:       readable screen name (for your notes)
     className:   "full" (no padding), "white" (white background), "splash", "onb", "success"
     lightStatus: true  → white status bar text (for dark/colored screens)
     next:        { to: "screenId", after: 2000 } → auto-move after ms
     tabs:        true / false → force tab bar on or off
     hidden:      (not used)
  */
  screens: [
    {
      id: "splash", title: "Splash", className: "full splash", lightStatus: true,
      next: { to: "welcome", after: 2200 },
      html: `
        <div class="app-icon">{{initial}}</div>
        <h1>{{name}}</h1>
        <p>{{tagline}}</p>
        <div class="loader"><i></i></div>
        <div class="powered">Powered by Techfami</div>`
    },
    {
      id: "welcome", title: "Welcome", className: "full onb",
      html: `
        <div class="onb-art"><div class="blob">✨</div></div>
        <div class="dots"><i class="on"></i><i></i><i></i></div>
        <h2>Welcome to {{name}}</h2>
        <p>Short intro text about what the app does for the user.</p>
        <button class="btn" data-go="login">Get Started</button>
        <button class="btn ghost" data-go="home">Skip</button>`
    },
    {
      id: "login", title: "Login", className: "white",
      html: `
        <div class="avatar" style="width:64px;height:64px;border-radius:20px;font-size:26px;margin-top:30px">{{initial}}</div>
        <h2 class="h1" style="margin-top:22px">Welcome back 👋</h2>
        <p class="muted" style="margin:8px 0 26px">Sign in to continue to {{name}}</p>
        <input class="input" type="email" placeholder="Email address">
        <input class="input" type="password" placeholder="Password">
        <button class="btn mt" data-go="home" data-toast="Signed in successfully">Sign In</button>`
    },
    {
      id: "home", title: "Home",
      html: `
        <div class="row">
          <div class="row" style="justify-content:flex-start">
            <div class="avatar">A</div>
            <div><div class="muted" style="font-size:13px">Hello</div><b>User Name</b></div>
          </div>
          <button class="icon-btn" data-go="alerts">[[icon:bell]]<i class="dot"></i></button>
        </div>
        <div class="banner">
          <small>Highlight</small>
          <h3>Main offer or message here</h3>
          <button data-toast="Banner tapped">Learn more</button>
        </div>
        <div class="sec-title">Items</div>
        <div class="grid2">
          <button class="tile" data-go="detail"><div class="img">📦</div><b>Item one</b><div class="accent">Info</div></button>
          <button class="tile" data-go="detail"><div class="img">📦</div><b>Item two</b><div class="accent">Info</div></button>
        </div>`
    },
    {
      id: "detail", title: "Detail",
      html: `
        <div class="top-nav"><button class="icon-btn" data-back>[[icon:back]]</button><b>Details</b><span style="width:44px"></span></div>
        <div class="hero-img">📦</div>
        <h2 class="h2 mt">Item title</h2>
        <p class="muted mt" style="line-height:1.6">Description of this item.</p>
        <button class="btn mt" data-go="done">Main Action</button>`
    },
    {
      id: "done", title: "Success", className: "full success",
      html: `
        <div class="check"><div>[[icon:check]]</div></div>
        <h2 class="h1">Done!</h2>
        <p class="muted" style="margin:10px 0 30px">Confirmation message here.</p>
        <button class="btn" data-go="home">Back to Home</button>`
    },
    {
      id: "alerts", title: "Alerts",
      html: `
        <div class="top-nav"><span></span><b>Notifications</b><span></span></div>
        <div class="notif"><div class="ni">🔔</div><div><b>Notification title</b><p>Notification text.</p><small>Just now</small></div></div>`
    },
    {
      id: "profile", title: "Profile",
      html: `
        <div class="center" style="padding:10px 0 20px">
          <div class="avatar lg">A</div>
          <h2 class="h2">User Name</h2>
          <p class="muted">user@email.com</p>
        </div>
        <div class="list">
          <button class="list-row" data-toast="Edit profile"><div class="li">👤</div><span>Edit Profile</span>›</button>
          <div class="list-row"><div class="li">🌙</div><span>Dark Mode</span><button class="toggle" data-toggle></button></div>
          <button class="list-row danger" data-go="login"><div class="li">⎋</div><span>Log Out</span></button>
        </div>`
    },
  ],

  /* ---------- 4. Optional extras (delete if not needed) ---------- */
  css: ``,                        // extra CSS only for this client
  init(api) {},                   // runs once at start / on Restart
  onShow(screenId, api) {},       // runs every time a screen opens
  actions: {},                    // data-action="name" → name(el, api)
});
