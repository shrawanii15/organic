function renderCartPage() {
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-14 text-ivory">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-3 text-xs text-ivory-cream/65">
        <a href="/" class="hover:text-gold">Home</a> <span class="mx-2">/</span><span class="text-gold-light">Shopping Bag</span>
      </nav>
      <h1 class="font-serif text-4xl font-semibold sm:text-5xl">Your Botanical Bag</h1>
    </div>
  </section>

  <section class="py-14 lg:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div id="cart-page-container" class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-8" id="cart-page-items"></div>
        <aside class="lg:col-span-4">
          <div class="sticky top-24 rounded-3xl border border-forest/10 bg-ivory-pure p-7 shadow-soft">
            <h2 class="font-serif text-2xl font-semibold text-forest">Order Summary</h2>
            <div class="mt-5 space-y-3 text-sm border-b border-forest/10 pb-5">
              <div class="flex justify-between"><span class="text-moss">Subtotal</span><span id="cp-subtotal" class="font-medium text-forest">₹0</span></div>
              <div class="flex justify-between"><span class="text-moss">Organic Shipping</span><span id="cp-shipping" class="font-medium text-forest">Calculated</span></div>
              <div class="flex justify-between hidden" id="cp-discount-row"><span class="text-gold-deep">Promo Discount</span><span id="cp-discount" class="font-medium text-gold-deep">-₹0</span></div>
            </div>
            <div class="mt-4 flex justify-between items-baseline">
              <span class="text-sm font-medium text-forest">Estimated Total</span>
              <span id="cp-total" class="font-serif text-3xl font-semibold text-forest">₹0</span>
            </div>
            <p class="mt-2 text-xs text-moss">Tip: Use code <strong class="text-gold-deep">NATURE10</strong> at checkout for 10% off.</p>
            <a href="/checkout" id="cp-checkout-btn" class="btn-primary mt-6 w-full">Proceed to Checkout →</a>
            <a href="/shop" class="mt-3 block text-center text-xs uppercase tracking-editorial text-moss hover:text-forest">Continue Shopping</a>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

function renderCheckoutPage() {
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-14 text-ivory">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-3 text-xs text-ivory-cream/65">
        <a href="/" class="hover:text-gold">Home</a> <span class="mx-2">/</span><a href="/cart" class="hover:text-gold">Bag</a> <span class="mx-2">/</span><span class="text-gold-light">Checkout</span>
      </nav>
      <h1 class="font-serif text-4xl font-semibold sm:text-5xl">Mindful Checkout</h1>
    </div>
  </section>

  <section class="py-14 lg:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div id="checkout-success" class="hidden mx-auto max-w-2xl rounded-3xl border border-gold/40 bg-ivory-pure p-10 text-center shadow-elevated">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-gold text-2xl">✓</div>
        <h2 class="mt-5 font-serif text-4xl font-semibold text-forest">Thank You for Your Order</h2>
        <p class="mt-2 text-sm text-moss">Your botanical ritual is being freshly packed in our Pune apothecary.</p>
        <div class="mt-6 rounded-2xl bg-ivory-cream p-5 text-left text-sm space-y-1.5">
          <p><span class="text-moss">Order Number:</span> <strong id="co-order-num" class="text-forest"></strong></p>
          <p><span class="text-moss">Total Paid / Due:</span> <strong id="co-order-total" class="text-forest"></strong></p>
          <p><span class="text-moss">Status:</span> <span class="badge-organic">Pending Confirmation</span></p>
        </div>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/account" class="btn-primary">Track in My Account</a>
          <a href="/shop" class="btn-outline">Continue Shopping</a>
        </div>
      </div>

      <form id="checkout-form" class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7 space-y-6">
          <div class="rounded-3xl border border-forest/10 bg-ivory-pure p-7 sm:p-9 shadow-soft space-y-5">
            <h2 class="font-serif text-3xl font-semibold text-forest">Shipping Details</h2>
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label for="co-name" class="label-editorial">Full Name *</label>
                <input id="co-name" name="customer_name" required class="input-field" placeholder="Priya Kulkarni">
              </div>
              <div>
                <label for="co-email" class="label-editorial">Email Address *</label>
                <input id="co-email" name="customer_email" type="email" required class="input-field" placeholder="you@example.com">
              </div>
            </div>
            <div>
              <label for="co-contact" class="label-editorial">Phone Number *</label>
              <input id="co-contact" name="customer_contact" required class="input-field" placeholder="+91 98765 43210">
            </div>
            <div>
              <label for="co-address" class="label-editorial">Street Address *</label>
              <textarea id="co-address" name="shipping_address" rows="2" required class="input-field" placeholder="Apartment, street, landmark"></textarea>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              <div>
                <label for="co-city" class="label-editorial">City *</label>
                <input id="co-city" name="city" required class="input-field" placeholder="Mumbai">
              </div>
              <div>
                <label for="co-state" class="label-editorial">State *</label>
                <input id="co-state" name="state" required class="input-field" placeholder="Maharashtra">
              </div>
              <div>
                <label for="co-pin" class="label-editorial">PIN / Postal Code *</label>
                <input id="co-pin" name="postal_code" required class="input-field" placeholder="400050">
              </div>
            </div>
            <div>
              <label for="co-notes" class="label-editorial">Gift Note or Delivery Instructions (Optional)</label>
              <textarea id="co-notes" name="notes" rows="2" class="input-field" placeholder="Add a complimentary botanical gift note..."></textarea>
            </div>
          </div>

          <div class="rounded-3xl border border-forest/10 bg-ivory-pure p-7 sm:p-9 shadow-soft space-y-4">
            <h2 class="font-serif text-3xl font-semibold text-forest">Payment Method</h2>
            <p class="text-xs text-moss">Demo store checkout — choose your preferred payment method below.</p>
            <div class="grid gap-3 sm:grid-cols-3">
              <label class="cursor-pointer rounded-2xl border border-forest/20 bg-ivory-light p-4 flex items-center gap-3 has-[:checked]:border-forest has-[:checked]:bg-forest-50">
                <input type="radio" name="payment_method" value="COD" checked class="accent-forest">
                <span class="text-sm font-medium text-forest">Cash on Delivery</span>
              </label>
              <label class="cursor-pointer rounded-2xl border border-forest/20 bg-ivory-light p-4 flex items-center gap-3 has-[:checked]:border-forest has-[:checked]:bg-forest-50">
                <input type="radio" name="payment_method" value="UPI" class="accent-forest">
                <span class="text-sm font-medium text-forest">UPI / QR</span>
              </label>
              <label class="cursor-pointer rounded-2xl border border-forest/20 bg-ivory-light p-4 flex items-center gap-3 has-[:checked]:border-forest has-[:checked]:bg-forest-50">
                <input type="radio" name="payment_method" value="Card" class="accent-forest">
                <span class="text-sm font-medium text-forest">Debit / Credit Card</span>
              </label>
            </div>
          </div>
        </div>

        <aside class="lg:col-span-5">
          <div class="sticky top-24 rounded-3xl border border-forest/10 bg-ivory-pure p-7 shadow-soft">
            <h2 class="font-serif text-2xl font-semibold text-forest">Your Order</h2>
            <div id="co-items-summary" class="mt-4 max-h-64 overflow-y-auto divide-y divide-forest/10 pr-1"></div>

            <div class="mt-5 flex gap-2">
              <input id="co-promo" name="promo_code" type="text" placeholder="Promo code (e.g. NATURE10)" class="input-field !py-2.5 uppercase">
              <button type="button" id="co-apply-promo" class="btn-outline !px-4 !py-2.5">Apply</button>
            </div>
            <p id="co-promo-msg" class="mt-1.5 text-xs hidden"></p>

            <div class="mt-5 space-y-2.5 border-t border-forest/10 pt-4 text-sm">
              <div class="flex justify-between"><span class="text-moss">Subtotal</span><span id="co-subtotal" class="text-forest">₹0</span></div>
              <div class="flex justify-between"><span class="text-moss">Shipping</span><span id="co-shipping" class="text-forest">₹0</span></div>
              <div class="flex justify-between hidden" id="co-discount-row"><span class="text-gold-deep">Discount</span><span id="co-discount" class="text-gold-deep">-₹0</span></div>
              <div class="flex justify-between border-t border-forest/10 pt-3 items-baseline">
                <span class="font-medium text-forest">Grand Total</span>
                <span id="co-total" class="font-serif text-3xl font-semibold text-forest">₹0</span>
              </div>
            </div>

            <button type="submit" id="co-submit-btn" class="btn-primary mt-6 w-full !py-4">Place Order</button>
            <p id="co-error" class="mt-3 hidden text-xs text-red-700"></p>
            <p class="mt-3 text-center text-[11px] text-moss">By placing your order you agree to our <a href="/terms-and-conditions" class="underline">Terms</a> &amp; <a href="/privacy-policy" class="underline">Privacy Policy</a>.</p>
          </div>
        </aside>
      </form>
    </div>
  </section>`;
}

function renderLoginPage() {
  return `
  <section class="texture-ivory py-16 lg:py-24">
    <div class="mx-auto max-w-md px-4">
      <div class="rounded-3xl border border-forest/10 bg-ivory-pure p-8 shadow-elevated sm:p-10">
        <div class="text-center">
          <img src="/assets/shraa-logo.svg" alt="SHRAA" class="mx-auto h-12 w-auto">
          <h1 class="mt-5 font-serif text-4xl font-semibold text-forest">Welcome Back</h1>
          <p class="mt-1 text-sm text-moss">Sign in to access your orders and botanical profile.</p>
        </div>

        <form id="login-form" class="mt-8 space-y-5">
          <div>
            <label for="login-email" class="label-editorial">Email Address</label>
            <input id="login-email" name="email" type="email" required autocomplete="email" class="input-field" placeholder="you@example.com">
          </div>
          <div>
            <label for="login-password" class="label-editorial">Password</label>
            <div class="relative">
              <input id="login-password" name="password" type="password" required autocomplete="current-password" class="input-field pr-12" placeholder="••••••••">
              <button type="button" data-toggle-pw="login-password" aria-label="Toggle password visibility" class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-moss hover:text-forest">Show</button>
            </div>
          </div>
          <p id="login-error" class="hidden rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700 border border-red-200"></p>
          <button type="submit" class="btn-primary w-full !py-3.5">Sign In</button>
        </form>

        <div class="mt-6 rounded-2xl border border-gold/30 bg-ivory-cream p-4 text-xs text-moss space-y-1">
          <p class="font-semibold text-forest">Demo Credentials:</p>
          <p>Admin: <code class="text-forest">admin@gmail.com</code> / <code class="text-forest">admin@123</code></p>
          <p>Customer: <code class="text-forest">priya@shraa.in</code> / <code class="text-forest">Nature@123</code></p>
        </div>

        <p class="mt-6 text-center text-sm text-moss">
          New to SHRAA? <a href="/register" class="font-medium text-forest underline decoration-gold underline-offset-4 hover:text-gold-deep">Create an Account</a>
        </p>
      </div>
    </div>
  </section>`;
}

function renderRegisterPage() {
  return `
  <section class="texture-ivory py-16 lg:py-24">
    <div class="mx-auto max-w-lg px-4">
      <div class="rounded-3xl border border-forest/10 bg-ivory-pure p-8 shadow-elevated sm:p-10">
        <div class="text-center">
          <img src="/assets/shraa-logo.svg" alt="SHRAA" class="mx-auto h-12 w-auto">
          <h1 class="mt-5 font-serif text-4xl font-semibold text-forest">Begin Your Ritual</h1>
          <p class="mt-1 text-sm text-moss">Create your account for faster checkout and order tracking.</p>
        </div>

        <form id="register-form" class="mt-8 space-y-4">
          <div>
            <label for="reg-name" class="label-editorial">Full Name *</label>
            <input id="reg-name" name="name" required class="input-field" placeholder="Your full name">
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label for="reg-email" class="label-editorial">Email Address *</label>
              <input id="reg-email" name="email" type="email" required autocomplete="email" class="input-field" placeholder="you@example.com">
            </div>
            <div>
              <label for="reg-contact" class="label-editorial">Contact Number *</label>
              <input id="reg-contact" name="contact" required class="input-field" placeholder="+91 98765 43210">
            </div>
          </div>
          <div>
            <label for="reg-address" class="label-editorial">Delivery Address</label>
            <textarea id="reg-address" name="address" rows="2" class="input-field" placeholder="Street, area, city, state, PIN"></textarea>
          </div>
          <div>
            <label for="reg-password" class="label-editorial">Password * (min 6 characters)</label>
            <input id="reg-password" name="password" type="password" required minlength="6" autocomplete="new-password" class="input-field" placeholder="Create a secure password">
          </div>
          <label class="flex items-start gap-2.5 text-xs text-moss">
            <input type="checkbox" required class="mt-0.5 accent-forest">
            <span>I agree to the <a href="/terms-and-conditions" class="text-forest underline">Terms &amp; Conditions</a> and <a href="/privacy-policy" class="text-forest underline">Privacy Policy</a>.</span>
          </label>
          <p id="reg-error" class="hidden rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700 border border-red-200"></p>
          <button type="submit" class="btn-primary w-full !py-3.5">Create Account</button>
        </form>

        <p class="mt-6 text-center text-sm text-moss">
          Already have an account? <a href="/login" class="font-medium text-forest underline decoration-gold underline-offset-4 hover:text-gold-deep">Sign In</a>
        </p>
      </div>
    </div>
  </section>`;
}

function renderAccountPage() {
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-14 text-ivory">
    <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <div>
        <span class="eyebrow !text-gold-light">My Botanical Space</span>
        <h1 id="account-greeting" class="mt-1 font-serif text-4xl font-semibold sm:text-5xl">My Account</h1>
      </div>
      <div class="flex items-center gap-3">
        <a id="account-admin-btn" href="/admin" class="hidden btn-gold !py-2.5 !px-5">Admin Panel</a>
        <button id="logout-btn" type="button" class="btn-outline-light !py-2.5 !px-5">Sign Out</button>
      </div>
    </div>
  </section>

  <section class="py-14 lg:py-20">
    <div id="account-loading" class="mx-auto max-w-7xl px-4 text-center text-sm text-moss">Loading your account...</div>
    <div id="account-content" class="hidden mx-auto max-w-7xl grid gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div class="lg:col-span-4">
        <form id="profile-form" class="card-botanical p-7 space-y-4">
          <h2 class="font-serif text-2xl font-semibold text-forest">Profile Details</h2>
          <div>
            <label class="label-editorial" for="prof-name">Full Name</label>
            <input id="prof-name" name="name" required class="input-field">
          </div>
          <div>
            <label class="label-editorial" for="prof-email">Email</label>
            <input id="prof-email" disabled class="input-field opacity-70 cursor-not-allowed">
          </div>
          <div>
            <label class="label-editorial" for="prof-contact">Contact</label>
            <input id="prof-contact" name="contact" class="input-field">
          </div>
          <div>
            <label class="label-editorial" for="prof-address">Default Address</label>
            <textarea id="prof-address" name="address" rows="3" class="input-field"></textarea>
          </div>
          <button type="submit" class="btn-primary w-full">Save Profile</button>
          <p id="prof-msg" class="hidden text-xs"></p>
        </form>
      </div>

      <div class="lg:col-span-8">
        <div class="card-botanical p-7">
          <h2 class="font-serif text-3xl font-semibold text-forest">Order History</h2>
          <div id="account-orders" class="mt-6 space-y-4"></div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderAdminPage() {
  return `
  <section class="border-b border-forest/10 bg-forest-950 py-10 text-ivory">
    <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <div>
        <span class="eyebrow !text-gold-light">SHRAA Operations</span>
        <h1 class="mt-1 font-serif text-4xl font-semibold">Admin Dashboard</h1>
      </div>
      <div class="flex items-center gap-3">
        <a href="/shop" class="btn-outline-light !py-2 !px-4 !text-[11px]">View Storefront</a>
        <button id="admin-logout-btn" type="button" class="btn-gold !py-2 !px-4 !text-[11px]">Sign Out</button>
      </div>
    </div>
  </section>

  <section class="py-10 bg-ivory-light min-h-[70vh]">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div id="admin-denied" class="hidden rounded-3xl border border-red-200 bg-red-50 p-10 text-center">
        <h2 class="font-serif text-3xl text-red-900">Administrator Access Required</h2>
        <p class="mt-2 text-sm text-red-700">Please sign in with your administrator credentials (<code class="font-semibold">admin@gmail.com</code>).</p>
        <a href="/login" class="btn-primary mt-6">Go to Login</a>
      </div>

      <div id="admin-app" class="hidden space-y-8">
        <!-- KPI Cards -->
        <div id="admin-stats" class="grid grid-cols-2 gap-4 lg:grid-cols-5"></div>

        <!-- Tabs -->
        <div class="flex gap-2 overflow-x-auto border-b border-forest/10 pb-2" role="tablist">
          ${[
            { id: "orders", label: "Orders" },
            { id: "products", label: "Products" },
            { id: "blogs", label: "SEO Blogs" },
            { id: "users", label: "Customers" },
            { id: "messages", label: "Messages" }
          ]
            .map(
              (t, idx) =>
                `<button type="button" data-admin-tab="${t.id}" class="admin-tab whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium uppercase tracking-editorial transition ${
                  idx === 0 ? "bg-forest text-ivory" : "text-forest hover:bg-forest/5"
                }">${t.label}</button>`
            )
            .join("")}
        </div>

        <!-- Tab Panels -->
        <div id="admin-panel-orders" class="admin-panel"></div>
        <div id="admin-panel-products" class="admin-panel hidden"></div>
        <div id="admin-panel-blogs" class="admin-panel hidden"></div>
        <div id="admin-panel-users" class="admin-panel hidden"></div>
        <div id="admin-panel-messages" class="admin-panel hidden"></div>
      </div>
    </div>
  </section>

  <!-- Admin Edit Modal -->
  <div id="admin-modal" class="fixed inset-0 z-[80] hidden items-center justify-center bg-forest-950/65 p-4 backdrop-blur-sm">
    <div id="admin-modal-body" class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/30 bg-ivory p-6 shadow-2xl sm:p-8"></div>
  </div>`;
}

module.exports = {
  renderCartPage,
  renderCheckoutPage,
  renderLoginPage,
  renderRegisterPage,
  renderAccountPage,
  renderAdminPage
};
