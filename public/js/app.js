(() => {
  const CART_KEY = "shraa_cart_v1";
  const CONSENT_KEY = "shraa_cookie_consent_v1";
  const FREE_SHIPPING_THRESHOLD = 1499;

  const formatINR = (val) => "₹" + Number(val || 0).toLocaleString("en-IN");

  // ---------- Toast Notifications ----------
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `pointer-events-auto flex items-center gap-3 rounded-2xl border px-5 py-3.5 text-sm shadow-elevated transition-all duration-300 translate-y-4 opacity-0 ${
      type === "error"
        ? "border-red-300 bg-red-950 text-ivory"
        : "border-gold/50 bg-forest-900 text-ivory"
    }`;
    toast.innerHTML = `<span class="text-gold">${type === "error" ? "!" : "✦"}</span><span>${escapeText(message)}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove("translate-y-4", "opacity-0");
    });
    setTimeout(() => {
      toast.classList.add("translate-y-2", "opacity-0");
      setTimeout(() => toast.remove(), 350);
    }, 3200);
  }

  function escapeText(str) {
    const d = document.createElement("div");
    d.textContent = str == null ? "" : String(str);
    return d.innerHTML;
  }

  // ---------- Cart Storage & Sync ----------
  function getCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCartUI();
    window.dispatchEvent(new CustomEvent("shraa:cart-updated", { detail: items }));
  }

  function addToCart(product, quantity = 1) {
    const cart = getCart();
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const existing = cart.find((i) => Number(i.id) === Number(product.id));
    if (existing) {
      existing.quantity = Math.min(20, existing.quantity + qty);
    } else {
      cart.push({
        id: Number(product.id),
        name: product.name,
        slug: product.slug,
        price: Number(product.price),
        image: product.image,
        volume: product.volume || "",
        quantity: qty
      });
    }
    saveCart(cart);
    showToast(`Added ${product.name} to your bag`);
    openCartDrawer();
  }

  function updateQty(id, delta) {
    let cart = getCart();
    const item = cart.find((i) => Number(i.id) === Number(id));
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter((i) => Number(i.id) !== Number(id));
    }
    saveCart(cart);
  }

  function removeItem(id) {
    saveCart(getCart().filter((i) => Number(i.id) !== Number(id)));
  }

  function renderCartUI() {
    const cart = getCart();
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

    const badge = document.getElementById("cart-count-badge");
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle("hidden", count === 0);
    }

    const subtitle = document.getElementById("cart-drawer-subtitle");
    if (subtitle) {
      subtitle.textContent = count === 0 ? "Your bag is currently empty" : `${count} botanical item${count === 1 ? "" : "s"} selected`;
    }

    const shipText = document.getElementById("cart-shipping-text");
    const shipFill = document.getElementById("cart-shipping-fill");
    if (shipText && shipFill) {
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
      const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      shipFill.style.width = `${pct}%`;
      shipText.innerHTML =
        remaining === 0
          ? `<strong class="text-forest">✦ You've unlocked complimentary organic shipping!</strong>`
          : `Add <strong>${formatINR(remaining)}</strong> more for complimentary shipping`;
    }

    const subtotalEl = document.getElementById("cart-drawer-subtotal");
    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);

    const listEl = document.getElementById("cart-drawer-items");
    const footerEl = document.getElementById("cart-drawer-footer");
    if (listEl) {
      if (cart.length === 0) {
        listEl.innerHTML = `
          <div class="flex h-full flex-col items-center justify-center py-16 text-center">
            <p class="font-devanagari text-3xl text-gold-deep">श्रा</p>
            <p class="mt-3 font-serif text-2xl text-forest">Your bag awaits</p>
            <p class="mt-1 text-xs text-moss max-w-xs">Discover cold-pressed serums, herbal cleansers, and artisanal soaps rooted in nature.</p>
            <a href="/shop" class="btn-primary mt-6 !py-2.5 !px-6">Explore Shop</a>
          </div>`;
        if (footerEl) footerEl.classList.add("opacity-50", "pointer-events-none");
      } else {
        if (footerEl) footerEl.classList.remove("opacity-50", "pointer-events-none");
        listEl.innerHTML = cart
          .map(
            (item) => `
          <div class="flex gap-3.5 rounded-2xl border border-forest/10 bg-ivory-pure p-3">
            <a href="/product/${escapeText(item.slug)}" class="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-ivory-cream">
              <img src="${escapeText(item.image)}" alt="${escapeText(item.name)}" class="h-full w-full object-cover">
            </a>
            <div class="flex flex-1 flex-col justify-between min-w-0">
              <div class="flex items-start justify-between gap-2">
                <a href="/product/${escapeText(item.slug)}" class="font-serif text-lg font-semibold leading-snug text-forest truncate">${escapeText(item.name)}</a>
                <button type="button" data-cart-remove="${item.id}" aria-label="Remove ${escapeText(item.name)}" class="text-xs text-moss hover:text-red-700 px-1">✕</button>
              </div>
              <p class="text-[11px] text-moss">${escapeText(item.volume || "")}</p>
              <div class="mt-1 flex items-center justify-between">
                <div class="inline-flex items-center rounded-full border border-forest/15 bg-ivory">
                  <button type="button" data-cart-dec="${item.id}" aria-label="Decrease quantity" class="h-6 w-6 text-xs text-forest hover:text-gold-deep">−</button>
                  <span class="w-6 text-center text-xs font-semibold text-forest">${item.quantity}</span>
                  <button type="button" data-cart-inc="${item.id}" aria-label="Increase quantity" class="h-6 w-6 text-xs text-forest hover:text-gold-deep">+</button>
                </div>
                <span class="font-serif text-base font-semibold text-forest">${formatINR(item.price * item.quantity)}</span>
              </div>
            </div>
          </div>`
          )
          .join("");
      }
    }
  }

  // ---------- Drawer / Modal Controls ----------
  function openCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    drawer.classList.remove("pointer-events-none");
    drawer.classList.add("drawer-open");
    document.body.classList.add("overflow-hidden");
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (!drawer) return;
    drawer.classList.remove("drawer-open");
    setTimeout(() => drawer.classList.add("pointer-events-none"), 350);
    document.body.classList.remove("overflow-hidden");
  }

  function openMobileMenu() {
    const drawer = document.getElementById("mobile-drawer");
    const panel = document.getElementById("mobile-panel");
    const btn = document.getElementById("mobile-menu-open");
    if (!drawer || !panel) return;
    drawer.classList.remove("pointer-events-none");
    drawer.classList.add("drawer-open");
    panel.classList.remove("-translate-x-full");
    btn?.setAttribute("aria-expanded", "true");
    document.body.classList.add("overflow-hidden");
  }

  function closeMobileMenu() {
    const drawer = document.getElementById("mobile-drawer");
    const panel = document.getElementById("mobile-panel");
    const btn = document.getElementById("mobile-menu-open");
    if (!drawer || !panel) return;
    drawer.classList.remove("drawer-open");
    panel.classList.add("-translate-x-full");
    btn?.setAttribute("aria-expanded", "false");
    setTimeout(() => drawer.classList.add("pointer-events-none"), 300);
    document.body.classList.remove("overflow-hidden");
  }

  function openSearchModal() {
    const modal = document.getElementById("search-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    setTimeout(() => document.getElementById("global-search-input")?.focus(), 50);
  }

  function closeSearchModal() {
    const modal = document.getElementById("search-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  async function openQuickView(slug) {
    const modal = document.getElementById("quick-view-modal");
    const content = document.getElementById("quick-view-content");
    if (!modal || !content) return;
    content.innerHTML = `<div class="p-12 text-center text-sm text-moss">Loading botanical details...</div>`;
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    try {
      const res = await fetch(`/api/products/${encodeURIComponent(slug)}`);
      const data = await res.json();
      if (!data.product) throw new Error("Not found");
      const p = data.product;
      content.innerHTML = `
        <button type="button" id="qv-close" aria-label="Close quick view" class="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-forest shadow hover:bg-gold">✕</button>
        <div class="grid md:grid-cols-2">
          <div class="aspect-square md:aspect-auto bg-ivory-cream overflow-hidden">
            <img src="${escapeText(p.image)}" alt="${escapeText(p.name)}" class="h-full w-full object-cover">
          </div>
          <div class="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span class="badge-organic">${escapeText(p.category_name)}</span>
              <h2 class="mt-3 font-serif text-3xl font-semibold text-forest">${escapeText(p.name)}</h2>
              <p class="mt-2 font-serif text-2xl font-semibold text-forest">${formatINR(p.price)} ${
                p.compare_at_price ? `<span class="text-sm font-sans text-moss line-through ml-1">${formatINR(p.compare_at_price)}</span>` : ""
              }</p>
              <p class="mt-4 text-sm leading-relaxed text-moss">${escapeText(p.short_description)}</p>
              <p class="mt-3 text-xs text-forest"><strong>Skin Types:</strong> ${escapeText(p.skin_types)}</p>
            </div>
            <div class="mt-6 flex flex-col gap-2.5">
              <button type="button" id="qv-add" class="btn-primary w-full">Add to Botanical Bag</button>
              <a href="/product/${escapeText(p.slug)}" class="btn-outline w-full text-center">View Full Details</a>
            </div>
          </div>
        </div>`;
      document.getElementById("qv-close")?.addEventListener("click", closeQuickView);
      document.getElementById("qv-add")?.addEventListener("click", () => {
        addToCart(p, 1);
        closeQuickView();
      });
    } catch {
      content.innerHTML = `<div class="p-10 text-center text-sm text-red-700">Could not load product.</div>`;
    }
  }

  function closeQuickView() {
    const modal = document.getElementById("quick-view-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  // ---------- Live Search Suggestions ----------
  let searchTimer = null;
  function initSearch() {
    const input = document.getElementById("global-search-input");
    const box = document.getElementById("search-suggestions");
    if (!input || !box) return;
    input.addEventListener("input", () => {
      clearTimeout(searchTimer);
      const q = input.value.trim();
      if (q.length < 2) return;
      searchTimer = setTimeout(async () => {
        try {
          const res = await fetch(`/api/products?q=${encodeURIComponent(q)}&limit=6`);
          const data = await res.json();
          if (!data.products || data.products.length === 0) {
            box.innerHTML = `<p class="text-sm text-moss py-4 text-center">No matches found for "${escapeText(q)}".</p>`;
            return;
          }
          box.innerHTML = `
            <p class="mb-3 text-[11px] font-medium uppercase tracking-editorial text-moss">Matching Formulations (${data.products.length})</p>
            <div class="space-y-2">
              ${data.products
                .map(
                  (p) => `
                <a href="/product/${escapeText(p.slug)}" class="flex items-center gap-3.5 rounded-xl p-2 hover:bg-ivory-cream transition">
                  <img src="${escapeText(p.image)}" alt="${escapeText(p.name)}" class="h-12 w-12 rounded-lg object-cover shrink-0">
                  <div class="flex-1 min-w-0">
                    <p class="font-serif text-lg font-semibold text-forest truncate">${escapeText(p.name)}</p>
                    <p class="text-xs text-moss">${escapeText(p.category_name)}</p>
                  </div>
                  <span class="font-serif text-base font-semibold text-forest">${formatINR(p.price)}</span>
                </a>`
                )
                .join("")}
            </div>`;
        } catch {
          // ignore
        }
      }, 220);
    });
  }

  // ---------- Auth Header Sync ----------
  async function syncAuthHeader() {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      const link = document.getElementById("header-account-link");
      const label = document.getElementById("header-user-label");
      const mobileAdmin = document.getElementById("mobile-admin-link");
      if (data && data.user) {
        if (link) link.href = data.user.role === "admin" ? "/admin" : "/account";
        if (label) label.textContent = data.user.role === "admin" ? "Admin" : data.user.name.split(" ")[0];
        if (mobileAdmin && data.user.role === "admin") mobileAdmin.classList.remove("hidden");
        window.SHRAA_USER = data.user;
      } else {
        window.SHRAA_USER = null;
      }
    } catch {
      // ignore
    }
  }

  // ---------- GDPR Cookie Consent ----------
  function initCookieConsent() {
    const banner = document.getElementById("cookie-banner");
    const modal = document.getElementById("cookie-modal");
    if (!banner || !modal) return;

    const saved = localStorage.getItem(CONSENT_KEY);
    if (!saved) {
      setTimeout(() => banner.classList.remove("hidden"), 900);
    }

    async function persistConsent(prefs) {
      const consentId =
        JSON.parse(localStorage.getItem(CONSENT_KEY) || "{}").consent_id ||
        "shraa-" + Math.random().toString(36).slice(2, 11);
      const payload = { consent_id: consentId, necessary: true, ...prefs, timestamp: new Date().toISOString() };
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
      banner.classList.add("hidden");
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      try {
        await fetch("/api/consent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch {
        // non-blocking
      }
      showToast("Cookie preferences saved");
    }

    function openPrefs() {
      const current = JSON.parse(localStorage.getItem(CONSENT_KEY) || "{}");
      const a = document.getElementById("pref-analytics");
      const m = document.getElementById("pref-marketing");
      if (a) a.checked = Boolean(current.analytics);
      if (m) m.checked = Boolean(current.marketing);
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }

    document.getElementById("cookie-accept-btn")?.addEventListener("click", () => persistConsent({ analytics: true, marketing: true }));
    document.getElementById("cookie-reject-btn")?.addEventListener("click", () => persistConsent({ analytics: false, marketing: false }));
    document.getElementById("cookie-customize-btn")?.addEventListener("click", openPrefs);
    document.getElementById("open-cookie-prefs-footer")?.addEventListener("click", openPrefs);
    document.getElementById("cookie-modal-close")?.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    document.getElementById("cookie-save-prefs")?.addEventListener("click", () => {
      persistConsent({
        analytics: Boolean(document.getElementById("pref-analytics")?.checked),
        marketing: Boolean(document.getElementById("pref-marketing")?.checked)
      });
    });
  }

  // ---------- Scroll Reveal & Header Glassmorphism ----------
  function initScrollAnimations() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progress.style.width = `${pct}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-scale");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // ---------- Product Detail Controls & Reviews ----------
  function initProductDetail() {
    const dec = document.getElementById("qty-dec");
    const inc = document.getElementById("qty-inc");
    const input = document.getElementById("detail-qty");
    const addBtn = document.getElementById("detail-add-cart");

    if (dec && inc && input) {
      dec.addEventListener("click", () => {
        input.value = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
      });
      inc.addEventListener("click", () => {
        const max = parseInt(input.max, 10) || 20;
        input.value = Math.min(max, (parseInt(input.value, 10) || 1) + 1);
      });
    }
    if (addBtn && input) {
      addBtn.addEventListener("click", () => {
        const prod = JSON.parse(addBtn.dataset.product);
        addToCart(prod, parseInt(input.value, 10) || 1);
      });
    }

    const revForm = document.getElementById("review-form");
    if (revForm) {
      revForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const slug = revForm.dataset.slug;
        const msg = document.getElementById("review-msg");
        const fd = new FormData(revForm);
        try {
          const res = await fetch(`/api/products/${encodeURIComponent(slug)}/reviews`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(fd.entries()))
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Could not submit review");
          showToast("Thank you for sharing your review!");
          if (msg) {
            msg.textContent = "Your review has been published. Refreshing...";
            msg.className = "text-xs text-forest mt-2";
          }
          setTimeout(() => location.reload(), 900);
        } catch (err) {
          if (msg) {
            msg.textContent = err.message;
            msg.className = "text-xs text-red-700 mt-2";
          }
        }
      });
    }
  }

  // ---------- Footer Newsletter & Contact Form ----------
  function initForms() {
    const nlForm = document.getElementById("footer-newsletter-form");
    if (nlForm) {
      nlForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("footer-newsletter-email")?.value;
        const msg = document.getElementById("footer-newsletter-msg");
        try {
          const res = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error);
          if (msg) {
            msg.textContent = data.message;
            msg.classList.remove("hidden");
          }
          nlForm.reset();
        } catch (err) {
          showToast(err.message || "Could not subscribe", "error");
        }
      });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = document.getElementById("contact-msg");
        const fd = new FormData(contactForm);
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(fd.entries()))
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error);
          if (msg) {
            msg.textContent = data.message;
            msg.className = "text-sm text-forest font-medium mt-2";
          }
          contactForm.reset();
          showToast("Message sent to SHRAA Care");
        } catch (err) {
          if (msg) {
            msg.textContent = err.message;
            msg.className = "text-sm text-red-700 mt-2";
          }
        }
      });
    }
  }

  // ---------- Event Delegation ----------
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-to-cart]");
    if (addBtn) {
      e.preventDefault();
      try {
        addToCart(JSON.parse(addBtn.dataset.product), 1);
      } catch {
        // ignore
      }
      return;
    }

    const qvBtn = e.target.closest("[data-quick-view]");
    if (qvBtn) {
      e.preventDefault();
      openQuickView(qvBtn.dataset.quickView);
      return;
    }

    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) return updateQty(incBtn.dataset.cartInc, 1);

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) return updateQty(decBtn.dataset.cartDec, -1);

    const rmBtn = e.target.closest("[data-cart-remove]");
    if (rmBtn) return removeItem(rmBtn.dataset.cartRemove);

    const pwBtn = e.target.closest("[data-toggle-pw]");
    if (pwBtn) {
      const inp = document.getElementById(pwBtn.dataset.togglePw);
      if (inp) {
        const show = inp.type === "password";
        inp.type = show ? "text" : "password";
        pwBtn.textContent = show ? "Hide" : "Show";
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    renderCartUI();
    initScrollAnimations();
    initSearch();
    initCookieConsent();
    initProductDetail();
    initForms();
    syncAuthHeader();

    document.getElementById("cart-open-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("cart-close-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);

    document.getElementById("mobile-menu-open")?.addEventListener("click", openMobileMenu);
    document.getElementById("mobile-menu-close")?.addEventListener("click", closeMobileMenu);
    document.getElementById("mobile-backdrop")?.addEventListener("click", closeMobileMenu);

    document.getElementById("search-open-btn")?.addEventListener("click", openSearchModal);
    document.getElementById("search-close-btn")?.addEventListener("click", closeSearchModal);
    document.getElementById("search-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "search-modal") closeSearchModal();
    });
    document.getElementById("quick-view-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "quick-view-modal") closeQuickView();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCartDrawer();
        closeMobileMenu();
        closeSearchModal();
        closeQuickView();
      }
    });
  });

  // Expose minimal helper API for commerce/admin pages
  window.SHRAA = {
    getCart,
    saveCart,
    addToCart,
    updateQty,
    removeItem,
    formatINR,
    showToast,
    escapeText
  };
})();
