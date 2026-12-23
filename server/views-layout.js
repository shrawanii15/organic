const { escapeHtml } = require("./seo");

function renderHeader(activePath = "/") {
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/ingredients", label: "Ingredients" },
    { href: "/blog", label: "Journal" },
    { href: "/about", label: "Our Story" },
    { href: "/contact", label: "Contact" }
  ];

  const desktopLinks = navLinks
    .map((l) => {
      const isActive =
        l.href === "/" ? activePath === "/" : activePath.startsWith(l.href);
      return `<a href="${l.href}" class="relative py-2 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
        isActive ? "text-forest" : "text-moss hover:text-forest"
      }">
        ${escapeHtml(l.label)}
        <span class="absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
          isActive ? "w-full" : "w-0 group-hover:w-full"
        }"></span>
      </a>`;
    })
    .join("");

  const mobileLinks = navLinks
    .map(
      (l) =>
        `<a href="${l.href}" class="flex items-center justify-between border-b border-forest/10 py-4 font-serif text-2xl text-forest transition-colors hover:text-gold-deep">
          <span>${escapeHtml(l.label)}</span>
          <span class="text-gold text-lg">→</span>
        </a>`
    )
    .join("");

  return `
  <div id="scroll-progress" aria-hidden="true"></div>
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-ivory">Skip to main content</a>

  <!-- Top Announcement Strip -->
  <div class="bg-forest-900 text-ivory-cream">
    <div class="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-2 text-center text-[11px] tracking-[0.16em] uppercase">
      <span class="hidden sm:inline text-gold">✦</span>
      <span>Complimentary Organic Shipping on Orders Above ₹1,499 &nbsp;•&nbsp; Use Code <strong class="text-gold font-semibold">NATURE10</strong> for 10% Off</span>
      <span class="hidden sm:inline text-gold">✦</span>
    </div>
  </div>

  <!-- Main Sticky Navigation Header -->
  <header id="site-header" class="site-header sticky top-0 z-50 border-b border-forest/10 bg-ivory/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
      <!-- Mobile Menu Toggle -->
      <div class="flex items-center lg:hidden">
        <button id="mobile-menu-open" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-forest/5">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h12"/>
          </svg>
        </button>
      </div>

      <!-- Brand Logo (Relative Path) -->
      <a href="/" class="flex items-center focus:outline-none" aria-label="SHRAA — Rooted in Nature Home">
        <img src="/assets/shraa-logo.svg" alt="SHRAA — Rooted in Nature Organic &amp; Botanical Skincare Logo" class="h-11 w-auto sm:h-12 md:h-[52px]" width="184" height="52">
      </a>

      <!-- Desktop Navigation -->
      <nav aria-label="Primary Navigation" class="hidden items-center gap-7 lg:flex">
        ${desktopLinks}
      </nav>

      <!-- Header Actions -->
      <div class="flex items-center gap-1 sm:gap-2">
        <button id="search-open-btn" type="button" aria-label="Search organic skincare products"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-forest/5 hover:text-gold-deep">
          <svg class="h-[19px] w-[19px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7"/>
            <path stroke-linecap="round" d="m20 20-3.5-3.5"/>
          </svg>
        </button>

        <a id="header-account-link" href="/login" aria-label="Account or Sign In"
          class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-forest transition hover:bg-forest/5 hover:text-gold-deep">
          <svg class="h-[19px] w-[19px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 20a8 8 0 0 1 16 0"/>
          </svg>
          <span id="header-user-label" class="hidden text-[11px] font-medium uppercase tracking-wider xl:inline">Sign In</span>
        </a>

        <button id="cart-open-btn" type="button" aria-label="Open shopping cart"
          class="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-forest/5 hover:text-gold-deep">
          <svg class="h-[19px] w-[19px]" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5.5 8h13l-1.1 11.2a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8Z"/>
            <path stroke-linecap="round" d="M9 8V6a3 3 0 1 1 6 0v2"/>
          </svg>
          <span id="cart-count-badge" class="hidden absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest-950 shadow-sm">0</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div id="mobile-drawer" class="fixed inset-0 z-[60] pointer-events-none" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
    <div id="mobile-backdrop" class="drawer-backdrop absolute inset-0 bg-forest-950/50 backdrop-blur-sm"></div>
    <aside class="absolute left-0 top-0 flex h-full w-[86%] max-w-sm -translate-x-full flex-col bg-ivory p-6 shadow-2xl transition-transform duration-300 ease-out" id="mobile-panel">
      <div class="flex items-center justify-between border-b border-forest/10 pb-4">
        <img src="/assets/shraa-logo.svg" alt="SHRAA Logo" class="h-10 w-auto">
        <button id="mobile-menu-close" type="button" aria-label="Close navigation menu" class="rounded-full p-2 text-forest hover:bg-forest/5">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>
          </svg>
        </button>
      </div>
      <nav class="mt-4 flex flex-1 flex-col overflow-y-auto" aria-label="Mobile links">
        ${mobileLinks}
        <a href="/account" class="mt-6 flex items-center gap-2 text-sm font-medium text-forest hover:text-gold-deep">
          <span>My Account & Orders</span>
        </a>
        <a href="/admin" id="mobile-admin-link" class="hidden mt-3 flex items-center gap-2 text-sm font-medium text-gold-deep">
          <span>Admin Dashboard →</span>
        </a>
      </nav>
      <div class="border-t border-forest/10 pt-4 text-xs text-moss">
        <p class="font-serif italic text-forest text-base">Rooted in Nature.</p>
        <p class="mt-1">100% Organic • Cold-Pressed • Cruelty-Free</p>
      </div>
    </aside>
  </div>

  <!-- Live Search Modal Overlay -->
  <div id="search-modal" class="fixed inset-0 z-[65] hidden items-start justify-center bg-forest-950/55 px-4 pt-20 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Search Products and Journal">
    <div class="w-full max-w-2xl overflow-hidden rounded-3xl border border-gold/30 bg-ivory-pure shadow-2xl">
      <form id="global-search-form" action="/shop" method="GET" class="flex items-center gap-3 border-b border-forest/10 px-6 py-4">
        <svg class="h-5 w-5 text-gold-deep shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-3.5-3.5"/>
        </svg>
        <input id="global-search-input" name="q" type="search" autocomplete="off"
          placeholder="Search saffron serum, neem face wash, natural soaps, gift sets..."
          class="w-full bg-transparent text-base text-charcoal placeholder:text-moss/60 focus:outline-none">
        <button id="search-close-btn" type="button" aria-label="Close search" class="rounded-full p-1.5 text-moss hover:bg-forest/5 hover:text-forest">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>
          </svg>
        </button>
      </form>
      <div id="search-suggestions" class="max-h-[60vh] overflow-y-auto p-5">
        <p class="mb-3 text-[11px] font-medium uppercase tracking-editorial text-moss">Popular Botanical Searches</p>
        <div class="flex flex-wrap gap-2">
          <a href="/shop?q=saffron" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Kumkumadi Saffron</a>
          <a href="/category/natural-face-wash" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Natural Face Wash</a>
          <a href="/category/organic-moisturisers" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Organic Moisturisers</a>
          <a href="/shop?q=bakuchiol" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Bakuchiol</a>
          <a href="/category/natural-soaps" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Natural Soaps</a>
          <a href="/category/skincare-gift-sets" class="badge-organic hover:border-forest hover:bg-forest hover:text-ivory transition">Gift Sets</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Slide-Over Shopping Cart Drawer -->
  <div id="cart-drawer" class="fixed inset-0 z-[65] pointer-events-none" role="dialog" aria-modal="true" aria-label="Shopping Cart">
    <div id="cart-backdrop" class="drawer-backdrop absolute inset-0 bg-forest-950/50 backdrop-blur-sm"></div>
    <aside class="drawer-panel pointer-events-auto absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
      <div class="flex items-center justify-between border-b border-forest/10 px-6 py-5">
        <div>
          <h2 class="font-serif text-2xl font-semibold text-forest">Your Botanical Bag</h2>
          <p id="cart-drawer-subtitle" class="text-xs text-moss">Rooted in Nature.</p>
        </div>
        <button id="cart-close-btn" type="button" aria-label="Close shopping cart" class="rounded-full p-2 text-forest transition hover:bg-forest/5">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>
          </svg>
        </button>
      </div>

      <!-- Free Shipping Progress -->
      <div id="cart-shipping-bar" class="border-b border-forest/10 bg-ivory-cream px-6 py-3">
        <p id="cart-shipping-text" class="text-xs text-forest">Add ₹1,499 for complimentary shipping</p>
        <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-forest/10">
          <div id="cart-shipping-fill" class="h-full rounded-full bg-gradient-to-r from-forest to-gold transition-all duration-500" style="width: 0%"></div>
        </div>
      </div>

      <!-- Cart Items -->
      <div id="cart-drawer-items" class="flex-1 overflow-y-auto px-6 py-4 space-y-4"></div>

      <!-- Cart Footer -->
      <div id="cart-drawer-footer" class="border-t border-forest/10 bg-ivory-pure px-6 py-5">
        <div class="flex items-center justify-between text-sm">
          <span class="text-moss">Subtotal</span>
          <span id="cart-drawer-subtotal" class="font-serif text-2xl font-semibold text-forest">₹0</span>
        </div>
        <p class="mt-1 text-[11px] text-moss">Taxes included. Shipping & promo code calculated at checkout.</p>
        <div class="mt-4 grid grid-cols-2 gap-3">
          <a href="/cart" class="btn-outline !px-4 !py-3 text-center">View Bag</a>
          <a href="/checkout" class="btn-primary !px-4 !py-3 text-center">Checkout</a>
        </div>
      </div>
    </aside>
  </div>`;
}

function renderFooter() {
  return `
  <footer class="relative overflow-hidden bg-forest-900 text-ivory-cream">
    <!-- Decorative botanical hairline accent -->
    <div class="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent"></div>
    <div class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/5 blur-3xl"></div>
    <div class="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-forest-500/15 blur-3xl"></div>

    <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-12">
        <!-- Brand Column -->
        <div class="lg:col-span-4">
          <a href="/" class="inline-block" aria-label="SHRAA Home">
            <img src="/assets/shraa-logo-light.svg" alt="SHRAA — Rooted in Nature" class="h-14 w-auto" width="198" height="56">
          </a>
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-ivory-cream/75">
            Small-batch organic &amp; botanical skincare inspired by classical Ayurvedic rituals. Cold-pressed in India, housed in recyclable glass, and free from synthetic sulfates, parabens, and mineral oils.
          </p>
          <div class="mt-6 flex flex-wrap gap-2">
            <span class="rounded-full border border-gold/35 px-3 py-1 text-[10px] uppercase tracking-editorial text-gold-light">100% Vegetarian</span>
            <span class="rounded-full border border-gold/35 px-3 py-1 text-[10px] uppercase tracking-editorial text-gold-light">Cruelty-Free</span>
            <span class="rounded-full border border-gold/35 px-3 py-1 text-[10px] uppercase tracking-editorial text-gold-light">Recyclable Glass</span>
          </div>
        </div>

        <!-- Shop Column -->
        <div class="lg:col-span-2">
          <h3 class="font-serif text-xl font-medium text-gold-light">Shop</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-ivory-cream/75">
            <li><a href="/category/natural-face-wash" class="hover:text-gold transition">Natural Face Wash</a></li>
            <li><a href="/category/organic-moisturisers" class="hover:text-gold transition">Organic Moisturisers</a></li>
            <li><a href="/category/face-serums-and-oils" class="hover:text-gold transition">Face Serums &amp; Oils</a></li>
            <li><a href="/category/natural-soaps" class="hover:text-gold transition">Natural Soaps</a></li>
            <li><a href="/category/body-care-products" class="hover:text-gold transition">Body Care</a></li>
            <li><a href="/category/herbal-skincare-products" class="hover:text-gold transition">Herbal Skincare</a></li>
            <li><a href="/category/skincare-gift-sets" class="hover:text-gold transition">Gift Sets</a></li>
          </ul>
        </div>

        <!-- Explore Column -->
        <div class="lg:col-span-2">
          <h3 class="font-serif text-xl font-medium text-gold-light">Discover</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-ivory-cream/75">
            <li><a href="/about" class="hover:text-gold transition">Our Story</a></li>
            <li><a href="/ingredients" class="hover:text-gold transition">Botanical Glossary</a></li>
            <li><a href="/blog" class="hover:text-gold transition">Botanical Journal</a></li>
            <li><a href="/contact" class="hover:text-gold transition">Contact &amp; Help</a></li>
            <li><a href="/account" class="hover:text-gold transition">My Account &amp; Orders</a></li>
            <li><a href="/sitemap.xml" class="hover:text-gold transition">Sitemap</a></li>
          </ul>
        </div>

        <!-- Legal & Newsletter -->
        <div class="lg:col-span-4">
          <h3 class="font-serif text-xl font-medium text-gold-light">Join the Botanical Letter</h3>
          <p class="mt-3 text-sm text-ivory-cream/75">Seasonal harvest notes, skincare rituals, and 10% off your first order.</p>
          <form id="footer-newsletter-form" class="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <label for="footer-newsletter-email" class="sr-only">Email address</label>
            <input id="footer-newsletter-email" type="email" required placeholder="your@email.com"
              class="flex-1 rounded-full border border-ivory/20 bg-forest-800/80 px-5 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none">
            <button type="submit" class="btn-gold !py-3 !px-6 whitespace-nowrap">Subscribe</button>
          </form>
          <p id="footer-newsletter-msg" class="mt-2 text-xs text-gold-light hidden"></p>

          <div class="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-ivory/10 pt-5 text-xs text-ivory-cream/65">
            <a href="/terms-and-conditions" class="hover:text-gold transition">Terms &amp; Conditions</a>
            <a href="/privacy-policy" class="hover:text-gold transition">Privacy Policy</a>
            <a href="/cookie-policy" class="hover:text-gold transition">Cookie Policy</a>
            <a href="/gdpr-compliance" class="hover:text-gold transition">GDPR Compliance</a>
          </div>
          <button id="open-cookie-prefs-footer" type="button" class="mt-3 text-xs text-gold-light underline decoration-gold/40 underline-offset-4 hover:text-gold">
            Manage Cookie Preferences
          </button>
        </div>
      </div>

      <div class="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory-cream/55 sm:flex-row">
        <p>© ${new Date().getFullYear()} SHRAA Botanical Skincare. All rights reserved. Crafted with purity in India.</p>
        <p class="font-serif italic text-gold-light/90 text-sm">Rooted in Nature.</p>
      </div>
    </div>
  </footer>

  <!-- Toast Notification Container -->
  <div id="toast-container" class="fixed bottom-6 right-6 z-[80] flex flex-col gap-2.5 pointer-events-none" aria-live="polite"></div>

  <!-- Quick View Modal -->
  <div id="quick-view-modal" class="fixed inset-0 z-[70] hidden items-center justify-center bg-forest-950/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Product Quick View">
    <div id="quick-view-content" class="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-gold/30 bg-ivory shadow-2xl"></div>
  </div>

  <!-- GDPR Cookie Consent Banner -->
  <div id="cookie-banner" class="fixed bottom-4 left-4 right-4 z-[75] hidden mx-auto max-w-4xl rounded-2xl border border-gold/40 bg-forest-900/95 p-5 text-ivory shadow-2xl backdrop-blur-md md:bottom-6 md:p-6" role="dialog" aria-label="Cookie Consent Banner">
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div class="max-w-xl">
        <p class="font-serif text-xl font-medium text-gold-light">Your Privacy &amp; Cookie Choice</p>
        <p class="mt-1 text-xs leading-relaxed text-ivory-cream/80">
          We use essential cookies to keep your shopping bag and account secure, and optional cookies to understand how you explore our botanical rituals. Read our
          <a href="/cookie-policy" class="text-gold-light underline underline-offset-2">Cookie Policy</a>,
          <a href="/privacy-policy" class="text-gold-light underline underline-offset-2">Privacy Policy</a>, and
          <a href="/gdpr-compliance" class="text-gold-light underline underline-offset-2">GDPR Notice</a>.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2.5 shrink-0">
        <button id="cookie-customize-btn" type="button" class="rounded-full border border-ivory/30 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-ivory hover:border-gold hover:text-gold transition">Customise</button>
        <button id="cookie-reject-btn" type="button" class="rounded-full border border-ivory/30 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-ivory hover:border-gold hover:text-gold transition">Necessary Only</button>
        <button id="cookie-accept-btn" type="button" class="btn-gold !px-5 !py-2 !text-[11px]">Accept All</button>
      </div>
    </div>
  </div>

  <!-- Granular GDPR Cookie Preferences Modal -->
  <div id="cookie-modal" class="fixed inset-0 z-[85] hidden items-center justify-center bg-forest-950/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Cookie Preferences">
    <div class="w-full max-w-lg rounded-3xl border border-gold/30 bg-ivory p-6 shadow-2xl sm:p-8">
      <div class="flex items-start justify-between gap-4">
        <div>
          <span class="eyebrow">GDPR Privacy Controls</span>
          <h2 class="mt-1 font-serif text-3xl font-semibold text-forest">Cookie Preferences</h2>
        </div>
        <button id="cookie-modal-close" type="button" aria-label="Close cookie preferences" class="rounded-full p-2 text-moss hover:bg-forest/5 hover:text-forest">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>

      <div class="mt-6 space-y-4">
        <div class="flex items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-ivory-pure p-4">
          <div>
            <h3 class="font-serif text-lg font-semibold text-forest">Strictly Necessary Cookies</h3>
            <p class="mt-1 text-xs text-moss">Required for login sessions, shopping bag persistence, checkout security, and CSRF protection. Always active.</p>
          </div>
          <span class="rounded-full bg-forest/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest shrink-0">Always On</span>
        </div>

        <label class="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-ivory-pure p-4">
          <div>
            <h3 class="font-serif text-lg font-semibold text-forest">Analytics &amp; Performance</h3>
            <p class="mt-1 text-xs text-moss">Helps us understand which botanical formulations and journal guides visitors find most helpful (anonymised).</p>
          </div>
          <input id="pref-analytics" type="checkbox" class="mt-1 h-5 w-5 rounded border-forest/30 accent-forest">
        </label>

        <label class="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-ivory-pure p-4">
          <div>
            <h3 class="font-serif text-lg font-semibold text-forest">Personalisation &amp; Marketing</h3>
            <p class="mt-1 text-xs text-moss">Used to tailor seasonal gift edits and botanical recommendations aligned with your skin preferences.</p>
          </div>
          <input id="pref-marketing" type="checkbox" class="mt-1 h-5 w-5 rounded border-forest/30 accent-forest">
        </label>
      </div>

      <div class="mt-6 flex flex-wrap justify-end gap-3">
        <button id="cookie-save-prefs" type="button" class="btn-primary !py-2.5 !px-6">Save Preferences</button>
      </div>
    </div>
  </div>`;
}

function renderDocument({ seoHead, bodyContent, activePath = "/", pageScript = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="apple-touch-icon" href="/assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/styles.css">
  ${seoHead}
</head>
<body class="min-h-screen flex flex-col bg-ivory text-charcoal antialiased">
  ${renderHeader(activePath)}
  <main id="main-content" class="flex-1">
    ${bodyContent}
  </main>
  ${renderFooter()}
  <script src="/js/app.js" defer></script>
  ${pageScript ? `<script src="${pageScript}" defer></script>` : ""}
</body>
</html>`;
}

module.exports = { renderDocument, renderHeader, renderFooter };
