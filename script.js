/* =========================================================
   ANGIE BEVERAGES & SALADS — APP LOGIC
   ========================================================= */
(function(){
  "use strict";

  const $  = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
  const money = (n) => "UGX " + n.toLocaleString("en-UG");
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");

  /* ---------- THEME ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("angie_theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  $("#themeToggle").addEventListener("click", () => {
    const cur = root.getAttribute("data-theme") === "dark" ? "" : "dark";
    if (cur) root.setAttribute("data-theme","dark"); else root.removeAttribute("data-theme");
    localStorage.setItem("angie_theme", cur);
    $("#themeToggle").textContent = cur ? "☀️" : "🌙";
  });
  $("#themeToggle").textContent = root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";

  /* ---------- NAV ---------- */
  const nav = $("#nav");
  const onScroll = () => {
    nav.classList.toggle("solid", window.scrollY > 40);
    $("#fabTop").classList.toggle("show", window.scrollY > 500);
  };
  document.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  const burger = $("#burger"), navLinks = $("#navLinks");
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

  $("#fabTop").addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  /* ---------- REVEAL ON SCROLL ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
  }, {threshold:.12});
  const observeReveals = (ctx=document) => $$(".reveal", ctx).forEach(el => io.observe(el));

  /* ---------- CART ---------- */
  let cart = JSON.parse(localStorage.getItem("angie_cart") || "{}");
  const saveCart = () => localStorage.setItem("angie_cart", JSON.stringify(cart));
  const cartCount = () => Object.values(cart).reduce((a,c) => a + c.qty, 0);
  const cartTotal = () => Object.values(cart).reduce((a,c) => a + c.qty * c.price, 0);

  function addToCart(id, qty=1){
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    if (!cart[id]) cart[id] = { id, name:p.name, price:p.price, image:p.image, emoji: (CATEGORY_META[p.category]||{}).icon || "🍽️", qty:0 };
    cart[id].qty += qty;
    saveCart(); renderCart(); toast(`Added ${p.name} to your order`);
    pulseCart();
  }
  function setQty(id, qty){
    if (qty <= 0){ delete cart[id]; } else { cart[id].qty = qty; }
    saveCart(); renderCart();
  }
  function pulseCart(){
    const b = $("#cartBadge");
    b.animate([{transform:"scale(1.4)"},{transform:"scale(1)"}], {duration:350, easing:"ease-out"});
  }

  function renderCart(){
    $("#cartBadge").textContent = cartCount();
    $("#cartBadge").style.display = cartCount() ? "grid" : "none";
    const body = $("#drawerBody");
    const items = Object.values(cart);
    if (!items.length){
      body.innerHTML = `<div class="cart-empty"><div style="font-size:2.4rem;margin-bottom:10px;">🛒</div>Your bag is empty.<br>Add something fresh from the menu.</div>`;
    } else {
      body.innerHTML = items.map(c => `
        <div class="cart-item" data-id="${c.id}">
          <img src="${c.image}" alt="${c.name}" loading="lazy" onerror="this.style.display='none'">
          <div class="info">
            <h6>${c.name}</h6>
            <div class="price">${money(c.price)}</div>
            <div class="qty-ctrl">
              <button data-act="dec" aria-label="Decrease quantity">−</button>
              <span>${c.qty}</span>
              <button data-act="inc" aria-label="Increase quantity">+</button>
              <button class="remove" data-act="remove">Remove</button>
            </div>
          </div>
        </div>`).join("");
    }
    $("#drawerTotal").textContent = money(cartTotal());
  }

  $("#drawerBody").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = btn.closest(".cart-item").dataset.id;
    if (btn.dataset.act === "inc") setQty(id, cart[id].qty + 1);
    if (btn.dataset.act === "dec") setQty(id, cart[id].qty - 1);
    if (btn.dataset.act === "remove") setQty(id, 0);
  });

  const overlay = $("#overlay"), drawer = $("#cartDrawer");
  function openCart(){ drawer.classList.add("show"); overlay.classList.add("show"); document.body.style.overflow="hidden"; }
  function closeCart(){ drawer.classList.remove("show"); overlay.classList.remove("show"); document.body.style.overflow=""; }
  $("#fabCart").addEventListener("click", openCart);
  $("#cartIconNav").addEventListener("click", openCart);
  $("#drawerClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", () => { closeCart(); closeModal(); });

  $("#checkoutBtn").addEventListener("click", () => {
    const items = Object.values(cart);
    if (!items.length) { toast("Add items to your order first"); return; }
    let msg = `Hello Angie Beverages & Salads! I'd like to place an order:%0A%0A`;
    items.forEach(c => { msg += `• ${c.name} x${c.qty} — ${money(c.price*c.qty)}%0A`; });
    msg += `%0ATotal: ${money(cartTotal())}%0A%0APlease confirm and let me know delivery details. Thank you!`;
    window.open(`https://wa.me/${CONTACT.whatsappDigits}?text=${msg}`, "_blank");
  });

  /* ---------- TOAST ---------- */
  let toastTimer;
  function toast(msg){
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- MENU RENDER ---------- */
  const menuRoot = $("#menuRoot");
  let activeFilter = "all";
  let searchTerm = "";

  function cardHTML(p){
    return `
    <article class="card reveal" data-id="${p.id}" data-emoji="${(CATEGORY_META[p.category]||{}).icon||'🍽️'}">
      <div class="card-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.card').classList.add('img-fallback')">
        <span class="card-price-tag">${money(p.price)}</span>
      </div>
      <div class="card-body">
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="card-foot">
          <button class="view-link" data-open="${p.id}">View details →</button>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to order">+</button>
        </div>
      </div>
    </article>`;
  }

  function renderMenu(){
    const term = searchTerm.trim().toLowerCase();
    const cats = activeFilter === "all" ? Object.keys(CATEGORY_META) : [activeFilter];
    let html = "";
    let totalShown = 0;

    cats.forEach(catKey => {
      const meta = CATEGORY_META[catKey];
      const items = PRODUCTS.filter(p => p.category === catKey && (
        !term || p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term) || p.ingredients.join(" ").toLowerCase().includes(term)
      ));
      if (!items.length) return;
      totalShown += items.length;
      html += `
        <div class="menu-category" id="cat-${catKey}">
          <div class="menu-category-head">
            <h3>${meta.icon} ${meta.label}</h3>
            <span class="count">${items.length} item${items.length>1?'s':''}</span>
            <div class="rule"></div>
          </div>
          <div class="grid-cards">${items.map(cardHTML).join("")}</div>
        </div>`;
    });

    if (!totalShown){
      html = `<div class="empty-state"><div class="big">🔍</div><p>No dishes match "${searchTerm}". Try another search or filter.</p></div>`;
    }
    menuRoot.innerHTML = html;
    observeReveals(menuRoot);
    $$(".card", menuRoot).forEach((el,i) => el.style.setProperty("--i", i % 8));
  }

  $$(".chip[data-filter]").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".chip[data-filter]").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderMenu();
    });
  });

  const searchInput = $("#menuSearch");
  searchInput.addEventListener("input", () => { searchTerm = searchInput.value; renderMenu(); });

  menuRoot.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn){ addToCart(addBtn.dataset.add); return; }
    const openBtn = e.target.closest("[data-open]");
    if (openBtn){ openModal(openBtn.dataset.open); }
  });

  /* ---------- PRODUCT MODAL ---------- */
  const modalOverlay = $("#modalOverlay");
  let modalQty = 1;

  function openModal(id){
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    modalQty = 1;
    const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0,4);
    $("#modalContent").innerHTML = `
      <button class="modal-close" id="modalClose" aria-label="Close">✕</button>
      <div class="modal-media"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg,var(--forest),var(--olive))'"></div>
      <div class="modal-body">
        <div class="tag">${(CATEGORY_META[p.category]||{}).label||""}</div>
        <h3>${p.name}</h3>
        <div class="modal-price">${money(p.price)}</div>
        <p class="desc">${p.desc}</p>
        <h6>Ingredients</h6>
        <div class="ingredient-tags">${p.ingredients.map(i=>`<span>${i}</span>`).join("")}</div>
        <div class="modal-qty">
          <button id="qtyDec">−</button>
          <span id="qtyVal">1</span>
          <button id="qtyInc">+</button>
          <button class="btn btn-primary btn-ripple" id="modalAdd">Add to order</button>
        </div>
        ${related.length ? `
        <div class="modal-related">
          <h6>You might also like</h6>
          <div class="rel-list">
            ${related.map(r => `<div class="rel-item" data-open="${r.id}"><img src="${r.image}" onerror="this.style.background='var(--beige)'"><div>${r.name}</div></div>`).join("")}
          </div>
        </div>` : ""}
      </div>`;

    modalOverlay.classList.add("show");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
    location.hash = slugify(p.name);
    document.title = `${p.name} · Angie Beverages & Salads`;

    $("#modalClose").addEventListener("click", closeModal);
    $("#qtyInc").addEventListener("click", () => { modalQty++; $("#qtyVal").textContent = modalQty; });
    $("#qtyDec").addEventListener("click", () => { modalQty = Math.max(1, modalQty-1); $("#qtyVal").textContent = modalQty; });
    $("#modalAdd").addEventListener("click", () => { addToCart(p.id, modalQty); closeModal(); });
    $$(".rel-item", $("#modalContent")).forEach(el => el.addEventListener("click", () => openModal(el.dataset.open)));
  }

  function closeModal(){
    modalOverlay.classList.remove("show");
    if (!drawer.classList.contains("show")) { overlay.classList.remove("show"); document.body.style.overflow = ""; }
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    document.title = "Angie Beverages & Salads — Fresh. Healthy. Delicious.";
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape"){ closeModal(); closeCart(); } });

  function tryOpenFromHash(){
    const h = location.hash.replace("#","");
    if (!h) return;
    const p = PRODUCTS.find(x => slugify(x.name) === h);
    if (p) openModal(p.id);
  }

  /* ---------- DRESSINGS ---------- */
  $("#dressingsRoot").innerHTML = DRESSINGS.map(d => `
    <div class="dressing-card reveal"><span class="ic">${d.icon}</span><h5>${d.name}</h5></div>
  `).join("");

  /* ---------- ADD-ONS ---------- */
  $("#addonsRoot").innerHTML = ADDONS.map(g => `
    <div class="addon-card reveal">
      <h5>${g.icon} ${g.group}</h5>
      ${g.items.map(i => `<div class="addon-row"><span>${i.name}</span><span>+${(i.price/1000).toFixed(0)}k</span></div>`).join("")}
    </div>
  `).join("");

  /* ---------- GALLERY ---------- */
  const galleryImgs = [
    IMG.salad[0], IMG.smoothie[0], IMG.juice[1], IMG.breakfast[1], IMG.salad[3],
    IMG.detox[0], IMG.smoothie[2], IMG.juice[3], IMG.salad[5], IMG.breakfast[2],
    IMG.shake[0], IMG.juice[4]
  ];
  $("#galleryRoot").innerHTML = galleryImgs.map((src,i) => `<img class="reveal" src="${src}" loading="lazy" alt="Angie Beverages & Salads gallery image ${i+1}" onerror="this.remove()">`).join("");

  /* ---------- TESTIMONIALS ---------- */
  const TESTIMONIALS = [
    { name:"Namutebi A.", role:"Kampala", text:"The Rainbow Salad has become my Tuesday ritual. Fresh, generous, and it actually keeps me full till dinner.", avatar:"https://i.pravatar.cc/100?img=32" },
    { name:"David K.", role:"Nakasero", text:"Green Power Shake after every gym session. You can taste that it's made same-day, not from a powder mix.", avatar:"https://i.pravatar.cc/100?img=12" },
    { name:"Sarah N.", role:"Bugolobi", text:"Ordered the Seafood Salad for a client lunch and it looked exactly like the photos. Genuinely restaurant-quality.", avatar:"https://i.pravatar.cc/100?img=47" },
    { name:"Brian O.", role:"Ntinda", text:"The detox shots are a great reset after travel. Small bottle, big difference by the afternoon.", avatar:"https://i.pravatar.cc/100?img=8" },
    { name:"Faith M.", role:"Muyenga", text:"Best Caesar Salad in Kampala, full stop. WhatsApp ordering makes it dangerously easy too.", avatar:"https://i.pravatar.cc/100?img=45" },
  ];
  $("#testiRoot").innerHTML = TESTIMONIALS.map(t => `
    <div class="testi-card reveal">
      <div class="testi-stars">★★★★★</div>
      <p>"${t.text}"</p>
      <div class="testi-who">
        <img src="${t.avatar}" alt="${t.name}" loading="lazy">
        <div><b>${t.name}</b><span>${t.role}</span></div>
      </div>
    </div>`).join("");

  /* ---------- FAQ ---------- */
  const FAQS = [
    { q:"How do I place an order?", a:"Browse the menu, add items to your bag, then tap checkout — it opens WhatsApp with your order pre-filled so we can confirm delivery details instantly." },
    { q:"Do you deliver across Kampala?", a:"Yes, we deliver across Kampala and surrounding areas. Delivery time and fee depend on your location — our team will confirm this on WhatsApp." },
    { q:"Can I customize a salad or smoothie?", a:"Absolutely. Choose your dressing, milk base, or add extras like grilled chicken, salmon, or avocado from the Add-Ons menu." },
    { q:"Are the ingredients organic?", a:"We source fresh produce daily and prioritise natural, minimally processed ingredients with no preservatives in our juices and detox shots." },
    { q:"How far in advance should I order?", a:"Same-day orders are welcome. For events or bulk catering, we recommend at least 24 hours notice." },
    { q:"Do you offer subscriptions or meal plans?", a:"Weekly detox shot packs and recurring smoothie orders can be arranged directly over WhatsApp." },
  ];
  $("#faqRoot").innerHTML = FAQS.map((f,i) => `
    <div class="faq-item reveal" data-i="${i}">
      <button class="faq-q"><span>${f.q}</span><span class="plus">+</span></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`).join("");
  $$("#faqRoot .faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      $$("#faqRoot .faq-item").forEach(it => { it.classList.remove("open"); $(".faq-a",it).style.maxHeight = null; });
      if (!wasOpen){ item.classList.add("open"); const a = $(".faq-a", item); a.style.maxHeight = a.scrollHeight + "px"; }
    });
  });

  /* ---------- NEWSLETTER + CONTACT FORM ---------- */
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    toast("Thanks for subscribing! Fresh offers coming your way.");
    e.target.reset();
  });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const msg = `Hello Angie! My name is ${data.get("name")}.%0A${data.get("message")}%0A%0AContact me at: ${data.get("contact")}`;
    window.open(`https://wa.me/${CONTACT.whatsappDigits}?text=${msg}`, "_blank");
  });

  /* ---------- FOOTER MENU SHORTCUTS ---------- */
  $$("[data-filter-link]").forEach(a => {
    a.addEventListener("click", (e) => {
      const key = a.dataset.filterLink;
      const chip = $(`.chip[data-filter="${key}"]`);
      if (chip) chip.click();
    });
  });

  /* ---------- INIT ---------- */
  renderMenu();
  renderCart();
  observeReveals();
  tryOpenFromHash();
  window.addEventListener("hashchange", tryOpenFromHash);

  // Button ripple position
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn-ripple");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    btn.style.setProperty("--x", `${e.clientX - r.left}px`);
    btn.style.setProperty("--y", `${e.clientY - r.top}px`);
  });

})();
