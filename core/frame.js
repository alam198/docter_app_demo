/* =====================================================================
   TECHFAMI DEMO ENGINE — shared by every client. Do not edit per client.
   It reads a client's app.js (TF.register({...})) and builds the phone.

   Tap behaviour you can use in any screen's HTML:
     data-go="screenId"        go to a screen
     data-back                 go back to the previous screen
     data-toast="Message"      show a pop-up message at the top
     data-toggle               switch on/off (adds/removes class "on")
     data-select="group"       pick one in a group (e.g. sizes, categories)
     data-action="name"        run actions.name(el, api) from the client's app.js
   Text placeholders: {{name}} {{tagline}} {{initial}} {{client}}
   ===================================================================== */
(function () {
  const ICONS = {
    home:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10l9-7 9 7v10a2 2 0 01-2 2h-4v-7H9v7H5a2 2 0 01-2-2z"/></svg>',
    cart:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12zM6 6L5 2H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>',
    bell:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>',
    user:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>',
    search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    heart:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z"/></svg>',
    back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>',
    calendar:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    chat:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z"/></svg>',
    grid:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    map:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 00-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    settings:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-2.9 1.2V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-2.9-1.2l-.1.1a2 2 0 11-2.8-2.8l.1-.1A1.7 1.7 0 003 15H3a2 2 0 110-4h.1a1.7 1.7 0 001.2-2.9l-.1-.1a2 2 0 112.8-2.8l.1.1A1.7 1.7 0 0010 3V3a2 2 0 114 0v.1a1.7 1.7 0 002.9 1.2l.1-.1a2 2 0 112.8 2.8l-.1.1A1.7 1.7 0 0021 10h.1a2 2 0 110 4H21a1.7 1.7 0 00-1.6 1z"/></svg>',
    check:'<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>',
    plus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    users:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 013.5 6"/></svg>',
    clipboard:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/></svg>',
  };
  const DEFAULT_PALETTE = [["#6C4CF1","#9B7BFF"],["#0EA5E9","#38BDF8"],["#10B981","#34D399"],["#F97316","#FB923C"],["#E11D48","#FB7185"],["#111827","#4B5563"]];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let app = null, current = null, hist = [], autoTimer, toastTimer;

  /* public helpers passed to the client's init / onShow / actions */
  const api = {
    go, back, toast, setBadge, $, $$,
    icon: k => ICONS[k] || '',
    state: {},                       // free storage for client data (cart, selection…)
    get current() { return current; },
    get app() { return app; },
  };

  const bindify = html => String(html || '').replace(/\{\{(\w+)\}\}/g, (_, k) => `<span data-bind="${k}"></span>`)
                                            .replace(/\[\[icon:(\w+)\]\]/g, (_, k) => ICONS[k] || '');

  /* ---------------- load a client folder ---------------- */
  function load(id) {
    const s = document.createElement('script');
    s.src = `clients/${id}/app.js`;
    s.onerror = () => {
      $('#pages').innerHTML = `<div class="load-error">Could not find <b>clients/${id}/app.js</b><br>Check the folder name and the list in clients/clients.js</div>`;
    };
    document.body.appendChild(s);
  }

  /* ---------------- build phone from client data ---------------- */
  function register(a) {
    app = a;
    app.screens = app.screens || [];
    if (app.css) { const st = document.createElement('style'); st.textContent = app.css; document.head.appendChild(st); }
    setColors(app.colors?.brand || DEFAULT_PALETTE[0][0], app.colors?.brand2 || DEFAULT_PALETTE[0][1]);

    $('#pages').innerHTML = app.screens.map(s =>
      `<div class="page ${s.className || ''}${s.tabs === false || !isTab(s.id) ? ' no-tabs' : ''}" data-page="${s.id}">${bindify(s.html)}</div>`).join('');

    bindText();
    app.init?.(api);
    go(app.start || app.screens[0]?.id);
  }

  /* tabs can be one list, or several named lists: tabs: { patient:[...], doctor:[...] } */
  const tabSets = () => Array.isArray(app.tabs) ? { main: app.tabs } : (app.tabs || {});
  const setOf = id => Object.keys(tabSets()).find(k => tabSets()[k].some(t => t.id === id));
  const isTab = id => !!setOf(id);
  const screenOf = id => app.screens.find(s => s.id === id) || {};
  let shownSet = null; const badges = {};
  function renderTabs(set) {
    shownSet = set;
    $('#tabbar').innerHTML = (tabSets()[set] || []).map(t =>
      `<button class="tab" data-go="${t.id}" data-tab="${t.id}">${ICONS[t.icon] || t.icon || ''}${t.label}<i class="count" data-badge="${t.id}">0</i></button>`).join('');
    Object.keys(badges).forEach(k => setBadge(k, badges[k]));
  }

  function setColors(a, b) {
    document.documentElement.style.setProperty('--brand', a);
    document.documentElement.style.setProperty('--brand-2', b);
  }

  function bindText() {
    const name = app.name || 'App';
    const vals = { name, tagline: app.tagline || '', client: app.client || '', initial: name.trim()[0]?.toUpperCase() || 'A' };
    $$('[data-bind]').forEach(e => { const k = e.dataset.bind; if (k in vals) e.textContent = vals[k]; else if (app[k] != null) e.textContent = app[k]; });
    document.title = `${name} · Techfami Demo`;
  }

  /* ---------------- navigation ---------------- */
  function go(id, isBack = false) {
    if (!id || id === current) return;
    const el = $(`[data-page="${id}"]`);
    if (!el) return toast(`Screen "${id}" not found`);
    clearTimeout(autoTimer);
    const prev = current && $(`[data-page="${current}"]`);
    if (prev) prev.classList.toggle('back', !isBack);
    $$('.page.active').forEach(p => p.classList.remove('active'));   // only one screen visible at a time
    if (!isBack && current) hist.push(current);
    current = id;
    el.classList.remove('back'); el.scrollTop = 0;
    requestAnimationFrame(() => { if (current === id) el.classList.add('active'); });

    const s = screenOf(id);
    // s.tab = which tab to highlight on a sub-screen (e.g. a detail page under "Patients")
    const activeTab = s.tab || id, set = setOf(activeTab);
    if (set && set !== shownSet) renderTabs(set);
    $('#tabbar').classList.toggle('hide', s.tabs === false || !isTab(id) && s.tabs !== true);
    $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === activeTab));
    $('#statusbar').classList.toggle('light', !!s.lightStatus);
    $('#homeInd').classList.toggle('light', !!s.lightStatus);
    if (s.next) autoTimer = setTimeout(() => go(s.next.to), s.next.after || 2000);
    app.onShow?.(id, api);
  }
  function back() { const p = hist.pop(); go(p || app.start, true); }

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show'); $('#island').classList.add('wide');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove('show'); $('#island').classList.remove('wide'); }, 1900);
  }
  function setBadge(tabId, n) {
    badges[tabId] = n;                                   // remembered when the tab bar changes
    const b = $(`[data-badge="${tabId}"]`); if (!b) return;
    b.textContent = n; b.style.display = n ? 'grid' : 'none';
  }

  /* ---------------- taps inside the phone ---------------- */
  function onTap(e) {
    const scr = $('#screen'), r = scr.getBoundingClientRect(), k = r.width / scr.offsetWidth;
    const dot = document.createElement('span'); dot.className = 'tap-dot';
    dot.style.left = (e.clientX - r.left) / k + 'px'; dot.style.top = (e.clientY - r.top) / k + 'px';
    scr.appendChild(dot); setTimeout(() => dot.remove(), 500);

    const t = e.target.closest('[data-go],[data-back],[data-toast],[data-toggle],[data-select],[data-action]');
    if (!t) { const s = screenOf(current); if (s.next) go(s.next.to); return; }
    if (t.hasAttribute('data-toggle')) t.classList.toggle('on');
    if (t.dataset.select) { $$(`[data-select="${t.dataset.select}"]`, t.closest('.page')).forEach(x => x.classList.remove('on')); t.classList.add('on'); }
    if (t.dataset.toast) toast(t.dataset.toast);
    if (t.dataset.action) {
      const fn = app.actions?.[t.dataset.action];
      fn ? fn(t, api, e) : toast(`Action "${t.dataset.action}" not set up`);
    }
    if (t.dataset.go) go(t.dataset.go);
    else if (t.hasAttribute('data-back')) back();
  }

  /* ---------------- restart button, clock, sizing ---------------- */
  function setupFrame() {
    $('#screen').addEventListener('click', onTap);
    $('#restart').onclick = () => { hist = []; api.state = {}; app.init?.(api); const s = current; current = null; if (s) $(`[data-page="${s}"]`)?.classList.remove('active'); go(app.start || app.screens[0].id); };
    const tick = () => { const d = new Date(); $('#clock').textContent = (d.getHours() % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0'); };
    tick(); setInterval(tick, 15000);
    const fit = () => {
      const ph = $('#iphone'), w = window.innerWidth - 32;
      const s = Math.min(1, (window.innerHeight - 90) / 852, w / 393);
      ph.style.transform = `scale(${s})`;
      ph.style.marginBottom = `${-(852 * (1 - s))}px`;
      ph.style.marginLeft = ph.style.marginRight = `${-(393 * (1 - s)) / 2}px`;
    };
    window.addEventListener('resize', fit); fit();
  }

  document.addEventListener('DOMContentLoaded', setupFrame);
  window.TF = { load, register, api, icons: ICONS };
})();
