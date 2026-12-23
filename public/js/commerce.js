(() => {
  const { getCart, saveCart, formatINR, showToast, escapeText } = window.SHRAA;
  const FREE_SHIP = 1499;

  // ========== FULL CART PAGE ==========
  function renderCartPage() {
    const itemsEl = document.getElementById("cart-page-items");
    if (!itemsEl) return;

    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const shipping = cart.length === 0 ? 0 : subtotal >= FREE_SHIP ? 0 : 99;
    const total = subtotal + shipping;

    const subEl = document.getElementById("cp-subtotal");
    const shipEl = document.getElementById("cp-shipping");
    const totEl = document.getElementById("cp-total");
    const btn = document.getElementById("cp-checkout-btn");

    if (subEl) subEl.textContent = formatINR(subtotal);
    if (shipEl) shipEl.textContent = cart.length === 0 ? "₹0" : shipping === 0 ? "Complimentary" : formatINR(shipping);
    if (totEl) totEl.textContent = formatINR(total);
    if (btn) btn.classList.toggle("pointer-events-none", cart.length === 0);
    if (btn) btn.classList.toggle("opacity-50", cart.length === 0);

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="rounded-3xl border border-dashed border-forest/20 bg-ivory-pure py-16 text-center px-6">
          <p class="font-devanagari text-4xl text-gold-deep">श्रा</p>
          <h2 class="mt-3 font-serif text-3xl font-semibold text-forest">Your Botanical Bag is Empty</h2>
          <p class="mt-2 text-sm text-moss">Begin your ritual with cold-pressed serums, natural face washes, and artisan soaps.</p>
          <a href="/shop" class="btn-primary mt-6">Explore the Collection</a>
        </div>`;
      return;
    }

    itemsEl.innerHTML = `
      <div class="space-y-4">
        ${cart
          .map(
            (item) => `
          <div class="flex flex-col gap-4 rounded-2xl border border-forest/10 bg-ivory-pure p-5 shadow-soft sm:flex-row sm:items-center">
            <a href="/product/${escapeText(item.slug)}" class="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-ivory-cream">
              <img src="${escapeText(item.image)}" alt="${escapeText(item.name)}" class="h-full w-full object-cover">
            </a>
            <div class="flex-1 min-w-0">
              <a href="/product/${escapeText(item.slug)}" class="font-serif text-2xl font-semibold text-forest hover:text-gold-deep transition">${escapeText(item.name)}</a>
              <p class="text-xs text-moss mt-0.5">${escapeText(item.volume || "Organic Formulation")}</p>
              <p class="mt-2 font-serif text-lg text-forest">${formatINR(item.price)} each</p>
            </div>
            <div class="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
              <div class="inline-flex items-center rounded-full border border-forest/20 bg-ivory">
                <button type="button" data-cart-dec="${item.id}" class="h-9 w-9 text-sm text-forest hover:text-gold-deep">−</button>
                <span class="w-8 text-center text-sm font-semibold text-forest">${item.quantity}</span>
                <button type="button" data-cart-inc="${item.id}" class="h-9 w-9 text-sm text-forest hover:text-gold-deep">+</button>
              </div>
              <div class="flex items-center gap-4">
                <span class="font-serif text-2xl font-semibold text-forest">${formatINR(item.price * item.quantity)}</span>
                <button type="button" data-cart-remove="${item.id}" class="text-xs text-moss underline hover:text-red-700">Remove</button>
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  // ========== CHECKOUT PAGE ==========
  let appliedPromo = "";
  function renderCheckoutSummary() {
    const box = document.getElementById("co-items-summary");
    if (!box) return;
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = appliedPromo === "NATURE10" || appliedPromo === "SHRAA10" ? Math.round(subtotal * 0.1) : 0;
    const shipping = cart.length === 0 ? 0 : subtotal >= FREE_SHIP ? 0 : 99;
    const total = Math.max(0, subtotal - discount + shipping);

    if (cart.length === 0) {
      box.innerHTML = `<p class="py-4 text-sm text-moss">Your bag is empty. <a href="/shop" class="text-forest underline">Shop now</a>.</p>`;
    } else {
      box.innerHTML = cart
        .map(
          (i) => `
        <div class="flex items-center gap-3 py-3">
          <img src="${escapeText(i.image)}" alt="${escapeText(i.name)}" class="h-14 w-12 rounded-lg object-cover shrink-0">
          <div class="flex-1 min-w-0">
            <p class="font-serif text-base font-semibold text-forest truncate">${escapeText(i.name)}</p>
            <p class="text-xs text-moss">Qty: ${i.quantity}</p>
          </div>
          <span class="font-serif text-base font-semibold text-forest">${formatINR(i.price * i.quantity)}</span>
        </div>`
        )
        .join("");
    }

    document.getElementById("co-subtotal").textContent = formatINR(subtotal);
    document.getElementById("co-shipping").textContent = shipping === 0 ? "Complimentary" : formatINR(shipping);
    const dRow = document.getElementById("co-discount-row");
    if (discount > 0) {
      dRow.classList.remove("hidden");
      document.getElementById("co-discount").textContent = "-" + formatINR(discount);
    } else {
      dRow.classList.add("hidden");
    }
    document.getElementById("co-total").textContent = formatINR(total);
  }

  function initCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;
    renderCheckoutSummary();

    // Prefill user data if signed in
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(({ user }) => {
        if (!user) return;
        if (!document.getElementById("co-name").value) document.getElementById("co-name").value = user.name || "";
        if (!document.getElementById("co-email").value) document.getElementById("co-email").value = user.email || "";
        if (!document.getElementById("co-contact").value) document.getElementById("co-contact").value = user.contact || "";
        if (!document.getElementById("co-address").value) document.getElementById("co-address").value = user.address || "";
      })
      .catch(() => {});

    document.getElementById("co-apply-promo")?.addEventListener("click", () => {
      const code = (document.getElementById("co-promo")?.value || "").trim().toUpperCase();
      const msg = document.getElementById("co-promo-msg");
      if (code === "NATURE10" || code === "SHRAA10") {
        appliedPromo = code;
        msg.textContent = `✦ Code ${code} applied — 10% botanical discount!`;
        msg.className = "mt-1.5 text-xs text-forest font-medium";
      } else {
        appliedPromo = "";
        msg.textContent = "Invalid promo code. Try NATURE10.";
        msg.className = "mt-1.5 text-xs text-red-700";
      }
      renderCheckoutSummary();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("co-error");
      const btn = document.getElementById("co-submit-btn");
      errEl.classList.add("hidden");
      const cart = getCart();
      if (cart.length === 0) {
        errEl.textContent = "Your bag is empty.";
        errEl.classList.remove("hidden");
        return;
      }

      btn.disabled = true;
      btn.textContent = "Placing Order...";
      const fd = new FormData(form);
      const payload = Object.fromEntries(fd.entries());
      payload.promo_code = appliedPromo;
      payload.items = cart.map((i) => ({ id: i.id, quantity: i.quantity }));

      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Order failed");

        saveCart([]);
        form.classList.add("hidden");
        document.getElementById("co-order-num").textContent = data.order.order_number;
        document.getElementById("co-order-total").textContent = formatINR(data.order.total);
        document.getElementById("checkout-success").classList.remove("hidden");
        showToast("Order placed successfully!");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = "Place Order";
      }
    });
  }

  // ========== LOGIN ==========
  function initLogin() {
    const form = document.getElementById("login-form");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("login-error");
      errEl.classList.add("hidden");
      const fd = new FormData(form);
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Invalid credentials");
        showToast(`Welcome back, ${data.user.name.split(" ")[0]}`);
        window.location.href = data.user.role === "admin" ? "/admin" : "/account";
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove("hidden");
      }
    });
  }

  // ========== REGISTER ==========
  function initRegister() {
    const form = document.getElementById("register-form");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = document.getElementById("reg-error");
      errEl.classList.add("hidden");
      const fd = new FormData(form);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Registration failed");
        showToast("Welcome to SHRAA!");
        window.location.href = "/account";
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove("hidden");
      }
    });
  }

  // ========== ACCOUNT PAGE ==========
  async function initAccount() {
    const content = document.getElementById("account-content");
    const loading = document.getElementById("account-loading");
    if (!content) return;

    try {
      const res = await fetch("/api/auth/me");
      const { user } = await res.json();
      if (!user) {
        window.location.href = "/login";
        return;
      }

      loading.classList.add("hidden");
      content.classList.remove("hidden");
      document.getElementById("account-greeting").textContent = `Namaste, ${user.name.split(" ")[0]}`;
      if (user.role === "admin") {
        document.getElementById("account-admin-btn")?.classList.remove("hidden");
      }

      document.getElementById("prof-name").value = user.name || "";
      document.getElementById("prof-email").value = user.email || "";
      document.getElementById("prof-contact").value = user.contact || "";
      document.getElementById("prof-address").value = user.address || "";

      document.getElementById("profile-form")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const msg = document.getElementById("prof-msg");
        const r = await fetch("/api/auth/profile", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        });
        const d = await r.json();
        if (r.ok) {
          msg.textContent = "Profile updated successfully.";
          msg.className = "text-xs text-forest font-medium";
          showToast("Profile saved");
        } else {
          msg.textContent = d.error || "Update failed.";
          msg.className = "text-xs text-red-700";
        }
      });

      document.getElementById("logout-btn")?.addEventListener("click", async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "/";
      });

      const oRes = await fetch("/api/orders/my");
      const { orders = [] } = await oRes.json();
      const ordersBox = document.getElementById("account-orders");
      if (orders.length === 0) {
        ordersBox.innerHTML = `<div class="rounded-2xl border border-dashed border-forest/20 p-10 text-center text-sm text-moss">You haven't placed any orders yet. <a href="/shop" class="text-forest underline">Explore our botanicals</a>.</div>`;
      } else {
        ordersBox.innerHTML = orders
          .map(
            (o) => `
          <div class="rounded-2xl border border-forest/10 bg-ivory p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 pb-3">
              <div>
                <p class="font-semibold text-forest">${escapeText(o.order_number)}</p>
                <p class="text-xs text-moss">${escapeText((o.created_at || "").slice(0, 10))} • ${escapeText(o.payment_method)}</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="badge-organic">${escapeText(o.status)}</span>
                <span class="font-serif text-xl font-semibold text-forest">${formatINR(o.total)}</span>
              </div>
            </div>
            <ul class="mt-3 space-y-2 text-sm">
              ${(o.items || [])
                .map(
                  (it) => `<li class="flex justify-between text-charcoal/85">
                    <span>${escapeText(it.product_name)} × ${it.quantity}</span>
                    <span>${formatINR(it.line_total)}</span>
                  </li>`
                )
                .join("")}
            </ul>
          </div>`
          )
          .join("");
      }
    } catch {
      window.location.href = "/login";
    }
  }

  window.addEventListener("shraa:cart-updated", () => {
    renderCartPage();
    renderCheckoutSummary();
  });

  document.addEventListener("DOMContentLoaded", () => {
    renderCartPage();
    initCheckout();
    initLogin();
    initRegister();
    initAccount();
  });
})();
