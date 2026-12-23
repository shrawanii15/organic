(() => {
  const { formatINR, showToast, escapeText } = window.SHRAA;
  let adminCategories = [];

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...opts
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function openModal(html) {
    const modal = document.getElementById("admin-modal");
    const body = document.getElementById("admin-modal-body");
    body.innerHTML = html;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeModal() {
    const modal = document.getElementById("admin-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  async function loadStats() {
    const s = await api("/api/admin/stats");
    const cards = [
      { label: "Total Revenue", val: formatINR(s.totalRevenue) },
      { label: "Orders", val: s.totalOrders },
      { label: "Products", val: s.totalProducts },
      { label: "Customers", val: s.totalUsers },
      { label: "SEO Blogs", val: s.totalBlogs }
    ];
    document.getElementById("admin-stats").innerHTML = cards
      .map(
        (c) => `
      <div class="rounded-2xl border border-forest/10 bg-ivory-pure p-5 shadow-soft">
        <p class="text-[10px] font-medium uppercase tracking-editorial text-moss">${c.label}</p>
        <p class="mt-1 font-serif text-3xl font-semibold text-forest">${c.val}</p>
      </div>`
      )
      .join("");
  }

  async function loadOrders() {
    const { orders } = await api("/api/admin/orders");
    const el = document.getElementById("admin-panel-orders");
    if (!orders.length) {
      el.innerHTML = `<div class="rounded-2xl bg-ivory-pure p-10 text-center text-sm text-moss">No orders yet.</div>`;
      return;
    }
    const statuses = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];
    el.innerHTML = `
      <div class="overflow-x-auto rounded-2xl border border-forest/10 bg-ivory-pure shadow-soft">
        <table class="w-full text-left text-sm">
          <thead class="bg-forest text-ivory text-xs uppercase tracking-wider">
            <tr>
              <th class="px-4 py-3.5">Order</th>
              <th class="px-4 py-3.5">Customer</th>
              <th class="px-4 py-3.5">Items</th>
              <th class="px-4 py-3.5">Total</th>
              <th class="px-4 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-forest/10">
            ${orders
              .map(
                (o) => `
              <tr>
                <td class="px-4 py-3.5 font-medium text-forest whitespace-nowrap">${escapeText(o.order_number)}<br><span class="text-[11px] font-normal text-moss">${escapeText((o.created_at || "").slice(0, 10))}</span></td>
                <td class="px-4 py-3.5">${escapeText(o.customer_name)}<br><span class="text-xs text-moss">${escapeText(o.city)}, ${escapeText(o.state)}</span></td>
                <td class="px-4 py-3.5 text-xs text-moss">${(o.items || []).map((i) => `${escapeText(i.product_name)} (×${i.quantity})`).join("<br>")}</td>
                <td class="px-4 py-3.5 font-serif text-lg font-semibold text-forest whitespace-nowrap">${formatINR(o.total)}<br><span class="font-sans text-[11px] font-normal text-moss">${escapeText(o.payment_method)}</span></td>
                <td class="px-4 py-3.5">
                  <select data-order-status="${o.id}" class="input-field !py-1.5 !text-xs !w-36">
                    ${statuses.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                  </select>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
    el.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        try {
          await api(`/api/admin/orders/${sel.dataset.orderStatus}/status`, {
            method: "PUT",
            body: JSON.stringify({ status: sel.value })
          });
          showToast(`Order marked as ${sel.value}`);
          loadStats();
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  }

  async function loadProducts() {
    const { products, categories } = await api("/api/admin/products");
    adminCategories = categories;
    const el = document.getElementById("admin-panel-products");
    el.innerHTML = `
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-forest">Manage Products (${products.length})</h2>
        <button id="add-product-btn" type="button" class="btn-primary !py-2.5 !px-5">+ Add Product</button>
      </div>
      <div class="overflow-x-auto rounded-2xl border border-forest/10 bg-ivory-pure shadow-soft">
        <table class="w-full text-left text-sm">
          <thead class="bg-forest text-ivory text-xs uppercase tracking-wider">
            <tr>
              <th class="px-4 py-3.5">Product</th>
              <th class="px-4 py-3.5">Category</th>
              <th class="px-4 py-3.5">Price</th>
              <th class="px-4 py-3.5">Stock</th>
              <th class="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-forest/10">
            ${products
              .map(
                (p) => `
              <tr>
                <td class="px-4 py-3 flex items-center gap-3">
                  <img src="${escapeText(p.image)}" alt="" class="h-11 w-10 rounded-lg object-cover shrink-0">
                  <div>
                    <p class="font-medium text-forest">${escapeText(p.name)}</p>
                    <p class="text-[11px] text-moss">${escapeText(p.volume)}</p>
                  </div>
                </td>
                <td class="px-4 py-3 text-xs text-moss">${escapeText(p.category_name)}</td>
                <td class="px-4 py-3 font-serif text-base font-semibold text-forest">${formatINR(p.price)}</td>
                <td class="px-4 py-3 text-xs ${p.stock < 10 ? "text-red-700 font-semibold" : "text-moss"}">${p.stock}</td>
                <td class="px-4 py-3 text-right whitespace-nowrap space-x-2">
                  <button type="button" data-edit-product='${escapeText(JSON.stringify(p))}' class="text-xs font-medium text-forest underline hover:text-gold-deep">Edit</button>
                  <button type="button" data-del-product="${p.id}" class="text-xs font-medium text-red-700 underline">Delete</button>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

    document.getElementById("add-product-btn")?.addEventListener("click", () => showProductModal(null));
    el.querySelectorAll("[data-edit-product]").forEach((btn) =>
      btn.addEventListener("click", () => showProductModal(JSON.parse(btn.dataset.editProduct)))
    );
    el.querySelectorAll("[data-del-product]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this product permanently?")) return;
        await api(`/api/admin/products/${btn.dataset.delProduct}`, { method: "DELETE" });
        showToast("Product deleted");
        loadProducts();
        loadStats();
      })
    );
  }

  function showProductModal(prod) {
    const isEdit = Boolean(prod);
    openModal(`
      <div class="flex items-center justify-between mb-5">
        <h2 class="font-serif text-3xl font-semibold text-forest">${isEdit ? "Edit Product" : "Add Organic Product"}</h2>
        <button type="button" id="am-close" class="text-moss hover:text-forest text-lg">✕</button>
      </div>
      <form id="admin-product-form" class="space-y-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <div>
            <label class="label-editorial">Name *</label>
            <input name="name" required value="${escapeText(prod?.name || "")}" class="input-field">
          </div>
          <div>
            <label class="label-editorial">Category *</label>
            <select name="category_id" required class="input-field">
              ${adminCategories.map((c) => `<option value="${c.id}" ${prod?.category_id === c.id ? "selected" : ""}>${escapeText(c.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="grid sm:grid-cols-3 gap-4">
          <div><label class="label-editorial">Price (₹) *</label><input name="price" type="number" required value="${prod?.price || ""}" class="input-field"></div>
          <div><label class="label-editorial">Compare Price (₹)</label><input name="compare_at_price" type="number" value="${prod?.compare_at_price || ""}" class="input-field"></div>
          <div><label class="label-editorial">Stock *</label><input name="stock" type="number" required value="${prod?.stock ?? 25}" class="input-field"></div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="label-editorial">Volume</label><input name="volume" value="${escapeText(prod?.volume || "50 ml")}" class="input-field"></div>
          <div><label class="label-editorial">Badge (Optional)</label><input name="badge" value="${escapeText(prod?.badge || "")}" placeholder="New, Bestseller..." class="input-field"></div>
        </div>
        <div><label class="label-editorial">Image Path or URL</label><input name="image" value="${escapeText(prod?.image || "/assets/images/prod-serum-1.jpg")}" class="input-field"></div>
        <div><label class="label-editorial">Short Description</label><input name="short_description" value="${escapeText(prod?.short_description || "")}" class="input-field"></div>
        <div><label class="label-editorial">Full Description</label><textarea name="description" rows="3" class="input-field">${escapeText(prod?.description || "")}</textarea></div>
        <div><label class="label-editorial">Ingredients</label><textarea name="ingredients" rows="2" class="input-field">${escapeText(prod?.ingredients || "")}</textarea></div>
        <div><label class="label-editorial">Skin Types</label><input name="skin_types" value="${escapeText(prod?.skin_types || "All Skin Types")}" class="input-field"></div>
        <div class="flex gap-6 text-xs text-forest">
          <label class="flex items-center gap-2"><input type="checkbox" name="is_featured" ${prod?.is_featured ? "checked" : ""} class="accent-forest"> Featured on Home</label>
          <label class="flex items-center gap-2"><input type="checkbox" name="is_bestseller" ${prod?.is_bestseller ? "checked" : ""} class="accent-forest"> Bestseller</label>
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" id="am-cancel" class="btn-outline !py-2.5 !px-5">Cancel</button>
          <button type="submit" class="btn-primary !py-2.5 !px-6">${isEdit ? "Save Changes" : "Create Product"}</button>
        </div>
      </form>
    `);
    document.getElementById("am-close").onclick = closeModal;
    document.getElementById("am-cancel").onclick = closeModal;
    document.getElementById("admin-product-form").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = Object.fromEntries(fd.entries());
      body.is_featured = fd.get("is_featured") === "on";
      body.is_bestseller = fd.get("is_bestseller") === "on";
      try {
        await api(isEdit ? `/api/admin/products/${prod.id}` : "/api/admin/products", {
          method: isEdit ? "PUT" : "POST",
          body: JSON.stringify(body)
        });
        showToast(isEdit ? "Product updated" : "Product created");
        closeModal();
        loadProducts();
        loadStats();
      } catch (err) {
        showToast(err.message, "error");
      }
    };
  }

  async function loadBlogs() {
    const { blogs } = await api("/api/admin/blogs");
    const el = document.getElementById("admin-panel-blogs");
    el.innerHTML = `
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-serif text-2xl font-semibold text-forest">SEO Journal Articles (${blogs.length})</h2>
        <button id="add-blog-btn" type="button" class="btn-primary !py-2.5 !px-5">+ New Blog</button>
      </div>
      <div class="space-y-3">
        ${blogs
          .map(
            (b) => `
          <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-forest/10 bg-ivory-pure p-5 shadow-soft">
            <div class="max-w-2xl">
              <span class="badge-organic">${escapeText(b.category)}</span>
              <h3 class="mt-2 font-serif text-2xl font-semibold text-forest"><a href="/blog/${escapeText(b.slug)}" target="_blank" class="hover:text-gold-deep">${escapeText(b.title)}</a></h3>
              <p class="mt-1 text-xs text-moss">${escapeText(b.published_at)} • ${escapeText(b.read_time)} • /blog/${escapeText(b.slug)}</p>
            </div>
            <button type="button" data-del-blog="${b.id}" class="text-xs text-red-700 underline">Delete</button>
          </div>`
          )
          .join("")}
      </div>`;
    document.getElementById("add-blog-btn")?.addEventListener("click", showBlogModal);
    el.querySelectorAll("[data-del-blog]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this blog post?")) return;
        await api(`/api/admin/blogs/${btn.dataset.delBlog}`, { method: "DELETE" });
        showToast("Blog deleted");
        loadBlogs();
        loadStats();
      })
    );
  }

  function showBlogModal() {
    openModal(`
      <div class="flex items-center justify-between mb-5">
        <h2 class="font-serif text-3xl font-semibold text-forest">Publish SEO Blog Post</h2>
        <button type="button" id="am-close" class="text-moss hover:text-forest text-lg">✕</button>
      </div>
      <form id="admin-blog-form" class="space-y-4">
        <div><label class="label-editorial">Title *</label><input name="title" required class="input-field"></div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="label-editorial">Category</label><input name="category" value="Botanical Journal" class="input-field"></div>
          <div><label class="label-editorial">Read Time</label><input name="read_time" value="6 min read" class="input-field"></div>
        </div>
        <div><label class="label-editorial">Excerpt *</label><textarea name="excerpt" rows="2" required class="input-field"></textarea></div>
        <div><label class="label-editorial">SEO Meta Keywords</label><input name="meta_keywords" value="organic skincare, natural skincare, botanical skincare" class="input-field"></div>
        <div><label class="label-editorial">Article HTML Content *</label><textarea name="content" rows="7" required class="input-field" placeholder="<p>Write your article...</p><h2>Subheading</h2>"></textarea></div>
        <div class="flex justify-end gap-3">
          <button type="button" id="am-cancel" class="btn-outline !py-2.5 !px-5">Cancel</button>
          <button type="submit" class="btn-primary !py-2.5 !px-6">Publish Article</button>
        </div>
      </form>
    `);
    document.getElementById("am-close").onclick = closeModal;
    document.getElementById("am-cancel").onclick = closeModal;
    document.getElementById("admin-blog-form").onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      try {
        await api("/api/admin/blogs", { method: "POST", body: JSON.stringify(body) });
        showToast("Blog published & added to sitemap.xml");
        closeModal();
        loadBlogs();
        loadStats();
      } catch (err) {
        showToast(err.message, "error");
      }
    };
  }

  async function loadUsers() {
    const { users } = await api("/api/admin/users");
    document.getElementById("admin-panel-users").innerHTML = `
      <div class="overflow-x-auto rounded-2xl border border-forest/10 bg-ivory-pure shadow-soft">
        <table class="w-full text-left text-sm">
          <thead class="bg-forest text-ivory text-xs uppercase tracking-wider">
            <tr><th class="px-4 py-3.5">Name</th><th class="px-4 py-3.5">Email</th><th class="px-4 py-3.5">Contact</th><th class="px-4 py-3.5">Role</th><th class="px-4 py-3.5">Joined</th></tr>
          </thead>
          <tbody class="divide-y divide-forest/10">
            ${users
              .map(
                (u) => `<tr>
                <td class="px-4 py-3 font-medium text-forest">${escapeText(u.name)}</td>
                <td class="px-4 py-3 text-moss">${escapeText(u.email)}</td>
                <td class="px-4 py-3 text-moss">${escapeText(u.contact || "—")}</td>
                <td class="px-4 py-3"><span class="badge-organic">${escapeText(u.role)}</span></td>
                <td class="px-4 py-3 text-xs text-moss">${escapeText((u.created_at || "").slice(0, 10))}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  async function loadMessages() {
    const { messages, subscribers } = await api("/api/admin/messages");
    document.getElementById("admin-panel-messages").innerHTML = `
      <div class="grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-8 space-y-3">
          <h2 class="font-serif text-2xl font-semibold text-forest">Contact Messages (${messages.length})</h2>
          ${messages.length === 0 ? `<div class="rounded-2xl bg-ivory-pure p-8 text-sm text-moss">No contact messages yet.</div>` : messages.map((m) => `
            <div class="rounded-2xl border border-forest/10 bg-ivory-pure p-5">
              <div class="flex justify-between text-xs text-moss">
                <strong class="text-forest">${escapeText(m.name)} (${escapeText(m.email)})</strong>
                <span>${escapeText((m.created_at || "").slice(0, 10))}</span>
              </div>
              <p class="mt-1 font-medium text-forest">${escapeText(m.subject)}</p>
              <p class="mt-1.5 text-sm text-charcoal/85">${escapeText(m.message)}</p>
            </div>`).join("")}
        </div>
        <div class="lg:col-span-4">
          <h2 class="font-serif text-2xl font-semibold text-forest mb-3">Newsletter (${subscribers.length})</h2>
          <div class="rounded-2xl border border-forest/10 bg-ivory-pure p-5 space-y-2 text-sm">
            ${subscribers.length === 0 ? `<p class="text-moss text-xs">No subscribers yet.</p>` : subscribers.map((s) => `<p class="text-forest truncate">${escapeText(s.email)}</p>`).join("")}
          </div>
        </div>
      </div>`;
  }

  document.addEventListener("DOMContentLoaded", async () => {
    try {
      const { user } = await api("/api/auth/me");
      if (!user || user.role !== "admin") {
        document.getElementById("admin-denied")?.classList.remove("hidden");
        return;
      }
      document.getElementById("admin-app")?.classList.remove("hidden");
      document.getElementById("admin-logout-btn")?.addEventListener("click", async () => {
        await api("/api/auth/logout", { method: "POST" });
        window.location.href = "/login";
      });

      document.querySelectorAll(".admin-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          document.querySelectorAll(".admin-tab").forEach((t) => {
            t.classList.remove("bg-forest", "text-ivory");
            t.classList.add("text-forest");
          });
          tab.classList.add("bg-forest", "text-ivory");
          tab.classList.remove("text-forest");
          document.querySelectorAll(".admin-panel").forEach((p) => p.classList.add("hidden"));
          document.getElementById(`admin-panel-${tab.dataset.adminTab}`)?.classList.remove("hidden");
        });
      });

      await Promise.all([loadStats(), loadOrders(), loadProducts(), loadBlogs(), loadUsers(), loadMessages()]);
    } catch {
      document.getElementById("admin-denied")?.classList.remove("hidden");
    }
  });
})();
