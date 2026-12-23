const { escapeHtml } = require("./seo");

function formatINR(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function renderStars(rating = 5) {
  const full = Math.round(Number(rating));
  let out = "";
  for (let i = 1; i <= 5; i++) {
    out += `<span class="${i <= full ? "text-gold-deep" : "text-forest/20"}" aria-hidden="true">★</span>`;
  }
  return out;
}

function renderProductCard(p, delayClass = "") {
  const discount =
    p.compare_at_price && Number(p.compare_at_price) > Number(p.price)
      ? Math.round(((p.compare_at_price - p.price) / p.compare_at_price) * 100)
      : 0;

  return `
  <article class="reveal ${delayClass} group card-botanical gold-sweep flex flex-col overflow-hidden" data-product-card>
    <div class="relative aspect-[4/5] w-full overflow-hidden bg-ivory-cream">
      <a href="/product/${escapeHtml(p.slug)}" class="block h-full w-full">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} — ${escapeHtml(p.category_name || "SHRAA Organic Skincare")}"
          loading="lazy"
          class="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105">
      </a>

      <!-- Badges -->
      <div class="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
        ${p.badge ? `<span class="rounded-full bg-forest/90 px-3 py-1 text-[10px] font-medium uppercase tracking-editorial text-ivory backdrop-blur-sm">${escapeHtml(p.badge)}</span>` : ""}
        ${discount > 0 ? `<span class="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest-950">-${discount}%</span>` : ""}
      </div>

      <!-- Hover Quick Actions -->
      <div class="absolute inset-x-3 bottom-3 flex translate-y-3 items-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <button type="button" data-add-to-cart="${p.id}" data-product='${escapeHtml(JSON.stringify({ id: p.id, name: p.name, slug: p.slug, price: p.price, image: p.image, volume: p.volume || "" }))}'
          class="flex-1 rounded-full bg-forest px-4 py-2.5 text-[11px] font-medium uppercase tracking-editorial text-ivory shadow-lg transition hover:bg-forest-900">
          Add to Bag
        </button>
        <button type="button" data-quick-view="${escapeHtml(p.slug)}" aria-label="Quick view ${escapeHtml(p.name)}"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory-pure/95 text-forest shadow-lg transition hover:bg-gold hover:text-forest-950">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-center justify-between gap-2 text-[10px] uppercase tracking-editorial text-gold-deep">
        <span>${escapeHtml(p.category_name || "Botanical Care")}</span>
        <span class="flex items-center gap-1 text-[11px] text-charcoal/80">
          <span class="text-gold-deep">★</span> ${Number(p.rating || 4.8).toFixed(1)}
        </span>
      </div>

      <h3 class="mt-2 font-serif text-[22px] font-semibold leading-snug text-forest group-hover:text-forest-600 transition-colors">
        <a href="/product/${escapeHtml(p.slug)}">${escapeHtml(p.name)}</a>
      </h3>

      <p class="mt-1.5 line-clamp-2 text-xs leading-relaxed text-moss flex-1">
        ${escapeHtml(p.short_description || "")}
      </p>

      <div class="mt-4 flex items-end justify-between border-t border-forest/10 pt-3.5">
        <div>
          <span class="font-serif text-xl font-semibold text-forest">${formatINR(p.price)}</span>
          ${p.compare_at_price ? `<span class="ml-1.5 text-xs text-moss line-through">${formatINR(p.compare_at_price)}</span>` : ""}
        </div>
        <span class="text-[11px] text-moss">${escapeHtml(p.volume || "")}</span>
      </div>
    </div>
  </article>`;
}

function renderHomePage({ categories, featuredProducts, bestsellers, blogs }) {
  const marqueeItems = [
    "100% Certified Organic Botanicals",
    "Cold-Pressed in Small Batches",
    "Rooted in Ayurvedic Wisdom",
    "Zero Sulfates • Parabens • Silicones",
    "Cruelty-Free & Sustainable Glass",
    "Handcrafted with Integrity in India"
  ];
  const marqueeHtml = [...marqueeItems, ...marqueeItems]
    .map(
      (txt) =>
        `<span class="inline-flex items-center gap-6 px-6 text-[11px] font-medium uppercase tracking-luxe text-gold-light whitespace-nowrap">
          <span>${txt}</span><span class="text-gold">✦</span>
        </span>`
    )
    .join("");

  const categoryCards = categories
    .map(
      (c, i) => `
      <a href="/category/${escapeHtml(c.slug)}" class="reveal delay-${Math.min((i % 4) * 100, 300)} group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-forest/10 bg-forest-900 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
        <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)} — Organic Skincare Category" loading="lazy"
          class="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 opacity-90">
        <div class="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent transition-opacity duration-500 group-hover:opacity-95"></div>
        <div class="relative z-10 p-5 sm:p-6">
          <span class="inline-block h-[1px] w-7 bg-gold transition-all duration-500 group-hover:w-12"></span>
          <h3 class="mt-2.5 font-serif text-2xl font-semibold text-ivory">${escapeHtml(c.name)}</h3>
          <p class="mt-1 text-xs text-ivory-cream/75 line-clamp-2">${escapeHtml(c.description)}</p>
          <span class="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-editorial text-gold-light">
            Explore <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </a>`
    )
    .join("");

  const featuredHtml = featuredProducts
    .slice(0, 8)
    .map((p, i) => renderProductCard(p, `delay-${(i % 4) * 100}`))
    .join("");

  const blogCards = blogs
    .slice(0, 3)
    .map(
      (b, i) => `
      <article class="reveal delay-${i * 100} group card-botanical gold-sweep overflow-hidden flex flex-col">
        <a href="/blog/${escapeHtml(b.slug)}" class="block aspect-[16/10] overflow-hidden bg-ivory-cream">
          <img src="${escapeHtml(b.image)}" alt="${escapeHtml(b.image_alt || b.title)}" loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">
        </a>
        <div class="flex flex-1 flex-col p-6">
          <div class="flex items-center gap-3 text-[11px] uppercase tracking-editorial text-gold-deep">
            <span>${escapeHtml(b.category)}</span>
            <span class="text-forest/25">•</span>
            <span class="text-moss">${escapeHtml(b.read_time)}</span>
          </div>
          <h3 class="mt-3 font-serif text-2xl font-semibold leading-snug text-forest group-hover:text-forest-600 transition-colors">
            <a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a>
          </h3>
          <p class="mt-2.5 flex-1 text-sm leading-relaxed text-moss line-clamp-3">${escapeHtml(b.excerpt)}</p>
          <a href="/blog/${escapeHtml(b.slug)}" class="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-editorial text-forest hover:text-gold-deep transition">
            Read Journal <span class="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </article>`
    )
    .join("");

  const skinTypes = [
    { name: "Oily & Acne-Prone", desc: "Purifying neem, tulsi & mineral clay balance", filter: "Oily", icon: "🌿" },
    { name: "Dry & Dehydrated", desc: "Rich saffron, almond & kokum barrier care", filter: "Dry", icon: "✨" },
    { name: "Sensitive & Calm", desc: "Gentle damask rose, oat & soothing aloe", filter: "Sensitive", icon: "🌸" },
    { name: "Mature & Radiant", desc: "Plant bakuchiol, ashwagandha & Kumkumadi", filter: "Mature", icon: "🪷" }
  ];

  const testimonials = [
    {
      name: "Kavya Nair",
      city: "Kochi",
      quote: "The Kumkumadi Saffron Elixir transformed my evening routine into ten minutes of calm. My skin looks rested, soft, and genuinely luminous."
    },
    {
      name: "Aisha Verma",
      city: "New Delhi",
      quote: "Finally a sulfate-free neem face wash that clears congestion without leaving my cheeks tight. Everything about SHRAA feels deeply honest."
    },
    {
      name: "Rohan & Neha Deshpande",
      city: "Pune",
      quote: "We ordered the Sacred Radiance Gift Box for an anniversary gift and fell in love with the forest green linen packaging and pure botanical aromas."
    }
  ];

  return `
  <!-- 1. EDITORIAL HERO SECTION -->
  <section class="relative overflow-hidden bg-forest-950 text-ivory min-h-[82vh] flex items-center">
    <img src="/assets/images/hero-botanical.jpg" alt="SHRAA organic and botanical skincare glass bottles surrounded by fresh green leaves and warm ivory textures"
      class="animate-hero-zoom absolute inset-0 h-full w-full object-cover object-center opacity-55">
    <div class="absolute inset-0 bg-gradient-to-r from-forest-950/92 via-forest-950/72 to-forest-950/25"></div>
    <div class="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-forest-950/30"></div>

    <!-- Subtle Floating Botanical Accent SVGs -->
    <svg class="animate-float-slow pointer-events-none absolute right-10 top-16 hidden h-44 w-44 text-gold/20 lg:block" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" stroke="currentColor" stroke-width="0.6" stroke-dasharray="6 8"/>
      <path d="M60 18C48 36 47 58 60 80C73 58 72 36 60 18Z" stroke="currentColor" stroke-width="0.9"/>
      <path d="M60 80C40 75 28 60 28 42C42 47 52 60 60 80Z" stroke="currentColor" stroke-width="0.8"/>
      <path d="M60 80C80 75 92 60 92 42C78 47 68 60 60 80Z" stroke="currentColor" stroke-width="0.8"/>
    </svg>

    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <div class="animate-hero-1 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-forest-900/50 px-4 py-1.5 backdrop-blur-sm">
          <span class="font-devanagari text-sm text-gold-light">श्रा</span>
          <span class="h-3 w-px bg-gold/40"></span>
          <span class="text-[11px] font-medium uppercase tracking-luxe text-gold-light">Organic &amp; Botanical Skincare</span>
        </div>

        <h1 class="animate-hero-2 mt-6 font-serif text-5xl font-medium leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[74px]">
          Rooted in Nature.<br>
          <span class="italic font-normal text-gold-light">Crafted for Quiet Radiance.</span>
        </h1>

        <p class="animate-hero-3 mt-6 max-w-xl text-base leading-relaxed text-ivory-cream/85 sm:text-lg">
          Timeless Ayurvedic wisdom meets modern botanical science. Discover small-batch natural face washes, Kumkumadi saffron elixirs, organic moisturisers, and artisan soaps — free from harsh synthetics.
        </p>

        <div class="animate-hero-4 mt-9 flex flex-wrap items-center gap-4">
          <a href="/shop" class="btn-gold">Explore the Collection →</a>
          <a href="/about" class="btn-outline-light">Our Botanical Philosophy</a>
        </div>

        <div class="animate-hero-4 mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-ivory/15 pt-6">
          <div>
            <p class="font-serif text-2xl font-semibold text-gold-light sm:text-3xl">100%</p>
            <p class="mt-0.5 text-[11px] uppercase tracking-editorial text-ivory-cream/70">Botanical Origin</p>
          </div>
          <div>
            <p class="font-serif text-2xl font-semibold text-gold-light sm:text-3xl">21 Days</p>
            <p class="mt-0.5 text-[11px] uppercase tracking-editorial text-ivory-cream/70">Slow Infusions</p>
          </div>
          <div>
            <p class="font-serif text-2xl font-semibold text-gold-light sm:text-3xl">4.9 ★</p>
            <p class="mt-0.5 text-[11px] uppercase tracking-editorial text-ivory-cream/70">Loved by 1,800+</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. BOTANICAL PROMISE MARQUEE -->
  <div class="overflow-hidden border-y border-gold/25 bg-forest-900 py-3.5" aria-hidden="true">
    <div class="animate-marquee">${marqueeHtml}</div>
  </div>

  <!-- 3. SHOP BY CATEGORY -->
  <section class="texture-ivory py-20 lg:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span class="eyebrow"><span class="h-px w-6 bg-gold"></span> Pure Apothecary</span>
          <h2 class="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">Shop by Ritual &amp; Category</h2>
        </div>
        <a href="/shop" class="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-editorial text-forest hover:text-gold-deep transition">
          View All Formulations <span>→</span>
        </a>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        ${categoryCards}
      </div>
    </div>
  </section>

  <!-- 4. FEATURED FORMULATIONS -->
  <section class="border-t border-forest/10 bg-ivory-light py-20 lg:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="reveal mx-auto max-w-2xl text-center">
        <span class="eyebrow"><span class="h-px w-5 bg-gold"></span> Small-Batch Icons <span class="h-px w-5 bg-gold"></span></span>
        <h2 class="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">Beloved Botanical Creations</h2>
        <p class="mt-3 text-sm leading-relaxed text-moss sm:text-base">
          Each formulation is slow-crafted using certified organic herbs, cold-pressed nut &amp; seed oils, and copper-distilled floral waters.
        </p>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        ${featuredHtml}
      </div>

      <div class="mt-14 text-center">
        <a href="/shop" class="btn-primary">Discover All 18 Formulations</a>
      </div>
    </div>
  </section>

  <!-- 5. SPLIT BRAND STORY & AYURVEDIC HERITAGE -->
  <section class="relative overflow-hidden bg-forest py-20 text-ivory lg:py-28">
    <div class="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl animate-pulse-glow"></div>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="reveal-left relative lg:col-span-6">
          <div class="relative overflow-hidden rounded-[2rem] border border-gold/30 shadow-2xl">
            <img src="/assets/images/blog-ingredients.jpg" alt="Hand-selected organic Ayurvedic skincare herbs including saffron, turmeric, neem and damask rose petals"
              loading="lazy" class="aspect-[4/3] w-full object-cover">
          </div>
          <div class="animate-float-reverse absolute -bottom-6 -right-4 hidden rounded-2xl border border-gold/40 bg-ivory px-6 py-4 text-forest shadow-elevated sm:block">
            <p class="font-devanagari text-2xl text-gold-deep">श्रा</p>
            <p class="text-[10px] font-medium uppercase tracking-luxe text-moss">Sanskrit Inspired</p>
            <p class="font-serif text-lg font-semibold">Purity &amp; Grace</p>
          </div>
        </div>

        <div class="reveal lg:col-span-6">
          <span class="eyebrow !text-gold-light"><span class="h-px w-6 bg-gold"></span> The SHRAA Philosophy</span>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            Where Ancient Indian Botanicals Meet Quiet Luxury
          </h2>
          <p class="mt-6 text-base leading-relaxed text-ivory-cream/80">
            Born from a deep reverence for slow living and honest soil, <strong class="text-gold-light font-medium">SHRAA</strong> crafts organic skincare that respects your skin's innate intelligence. We never rush extraction or disguise fillers behind synthetic perfume.
          </p>
          <div class="mt-8 grid gap-5 sm:grid-cols-2">
            <div class="rounded-2xl border border-ivory/15 bg-forest-800/50 p-5">
              <p class="font-serif text-xl font-semibold text-gold-light">Cold-Pressed Purity</p>
              <p class="mt-1.5 text-xs leading-relaxed text-ivory-cream/75">Extracted below 35°C to safeguard delicate omegas, polyphenols, and vitamins.</p>
            </div>
            <div class="rounded-2xl border border-ivory/15 bg-forest-800/50 p-5">
              <p class="font-serif text-xl font-semibold text-gold-light">Direct Farm Harvests</p>
              <p class="mt-1.5 text-xs leading-relaxed text-ivory-cream/75">Saffron from Pampore, damask rose from Kannauj, and kokum from the Western Ghats.</p>
            </div>
          </div>
          <div class="mt-8 flex flex-wrap gap-4">
            <a href="/ingredients" class="btn-gold">Explore Ingredient Glossary</a>
            <a href="/about" class="btn-outline-light">Read Our Story</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. FIND BY SKIN TYPE -->
  <section class="py-20 lg:py-24 bg-ivory-cream/70">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="reveal mx-auto max-w-xl text-center">
        <span class="eyebrow">Tailored Botanical Care</span>
        <h2 class="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">Choose by Your Skin Type</h2>
      </div>
      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        ${skinTypes
          .map(
            (st, i) => `
          <a href="/shop?skinType=${encodeURIComponent(st.filter)}" class="reveal delay-${i * 100} group card-botanical p-7 text-center hover:-translate-y-1">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-ivory-cream text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:bg-forest group-hover:text-ivory">
              <span aria-hidden="true">${st.icon}</span>
            </div>
            <h3 class="mt-5 font-serif text-2xl font-semibold text-forest">${escapeHtml(st.name)}</h3>
            <p class="mt-2 text-xs leading-relaxed text-moss">${escapeHtml(st.desc)}</p>
            <span class="mt-4 inline-block text-[11px] font-medium uppercase tracking-editorial text-gold-deep group-hover:text-forest">Shop Edit →</span>
          </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 7. CUSTOMER VOICES -->
  <section class="texture-ivory py-20 lg:py-24 border-t border-forest/10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="reveal text-center">
        <span class="eyebrow">Voices of Calm Radiance</span>
        <h2 class="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">Loved Across India</h2>
      </div>
      <div class="mt-12 grid gap-6 md:grid-cols-3">
        ${testimonials
          .map(
            (t, i) => `
          <figure class="reveal delay-${i * 100} card-botanical p-8 flex flex-col justify-between">
            <div>
              <div class="text-gold-deep text-sm tracking-widest" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote class="mt-4 font-serif text-xl italic leading-relaxed text-forest">
                “${escapeHtml(t.quote)}”
              </blockquote>
            </div>
            <figcaption class="mt-6 border-t border-forest/10 pt-4 text-xs">
              <p class="font-semibold uppercase tracking-editorial text-forest">${escapeHtml(t.name)}</p>
              <p class="text-moss mt-0.5">${escapeHtml(t.city)} • Verified Customer</p>
            </figcaption>
          </figure>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 8. SEO BOTANICAL JOURNAL PREVIEW -->
  <section class="border-t border-forest/10 bg-ivory-light py-20 lg:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span class="eyebrow"><span class="h-px w-6 bg-gold"></span> The Botanical Journal</span>
          <h2 class="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">Wisdom for Conscious Skin</h2>
        </div>
        <a href="/blog" class="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-editorial text-forest hover:text-gold-deep transition">
          Read All 5 Guides <span>→</span>
        </a>
      </div>

      <div class="mt-12 grid gap-7 md:grid-cols-3">
        ${blogCards}
      </div>
    </div>
  </section>`;
}

function renderShopPage({ categories, products, activeCategory = null, filters = {} }) {
  const heading = activeCategory ? activeCategory.name : "All Organic & Botanical Formulations";
  const subtext = activeCategory
    ? activeCategory.description
    : "Explore cold-pressed facial oils, sulfate-free herbal cleansers, whipped organic moisturisers, artisan cold-process soaps, and luxury botanical gift sets.";

  const categoryPills = [
    `<a href="/shop" class="whitespace-nowrap rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-editorial transition ${
      !activeCategory
        ? "border-forest bg-forest text-ivory"
        : "border-forest/20 bg-ivory-pure text-forest hover:border-gold"
    }">All (${products.length > 0 && !activeCategory ? products.length : "Shop"})</a>`,
    ...categories.map(
      (c) =>
        `<a href="/category/${escapeHtml(c.slug)}" class="whitespace-nowrap rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-editorial transition ${
          activeCategory && activeCategory.slug === c.slug
            ? "border-forest bg-forest text-ivory"
            : "border-forest/20 bg-ivory-pure text-forest hover:border-gold"
        }">${escapeHtml(c.name)}</a>`
    )
  ].join("");

  return `
  <section class="relative overflow-hidden border-b border-forest/10 bg-forest-900 py-14 text-ivory lg:py-20">
    <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"></div>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-4 text-xs text-ivory-cream/65">
        <a href="/" class="hover:text-gold">Home</a> <span class="mx-2">/</span>
        <a href="/shop" class="hover:text-gold">Shop</a>
        ${activeCategory ? `<span class="mx-2">/</span><span class="text-gold-light">${escapeHtml(activeCategory.name)}</span>` : ""}
      </nav>
      <h1 class="font-serif text-4xl font-semibold sm:text-5xl lg:text-6xl">${escapeHtml(heading)}</h1>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-cream/80 sm:text-base">${escapeHtml(subtext)}</p>
    </div>
  </section>

  <section class="py-12 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Category Pills -->
      <div class="flex gap-2.5 overflow-x-auto pb-4">${categoryPills}</div>

      <!-- Filter & Search Controls -->
      <form id="shop-filter-form" class="mt-4 grid gap-3 rounded-2xl border border-forest/10 bg-ivory-pure p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-12">
        <input type="hidden" name="category" value="${escapeHtml(activeCategory ? activeCategory.slug : filters.category || "")}">
        <div class="lg:col-span-4">
          <label for="filter-q" class="sr-only">Search products</label>
          <input id="filter-q" name="q" type="search" value="${escapeHtml(filters.q || "")}" placeholder="Search products, ingredients (e.g. saffron, neem)..." class="input-field !py-2.5">
        </div>
        <div class="lg:col-span-3">
          <label for="filter-skin" class="sr-only">Skin Type</label>
          <select id="filter-skin" name="skinType" class="input-field !py-2.5">
            <option value="">All Skin Types</option>
            ${["Oily", "Dry", "Combination", "Sensitive", "Mature", "Dull", "Normal"]
              .map((st) => `<option value="${st}" ${filters.skinType === st ? "selected" : ""}>${st} Skin</option>`)
              .join("")}
          </select>
        </div>
        <div class="lg:col-span-2">
          <label for="filter-max" class="sr-only">Max Price</label>
          <select id="filter-max" name="maxPrice" class="input-field !py-2.5">
            <option value="">Any Price</option>
            <option value="500" ${filters.maxPrice == "500" ? "selected" : ""}>Under ₹500</option>
            <option value="1000" ${filters.maxPrice == "1000" ? "selected" : ""}>Under ₹1,000</option>
            <option value="1500" ${filters.maxPrice == "1500" ? "selected" : ""}>Under ₹1,500</option>
            <option value="2500" ${filters.maxPrice == "2500" ? "selected" : ""}>Under ₹2,500</option>
          </select>
        </div>
        <div class="lg:col-span-2">
          <label for="filter-sort" class="sr-only">Sort by</label>
          <select id="filter-sort" name="sort" class="input-field !py-2.5">
            <option value="featured" ${filters.sort === "featured" ? "selected" : ""}>Featured</option>
            <option value="price-asc" ${filters.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
            <option value="price-desc" ${filters.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
            <option value="rating" ${filters.sort === "rating" ? "selected" : ""}>Top Rated</option>
            <option value="newest" ${filters.sort === "newest" ? "selected" : ""}>Newest</option>
          </select>
        </div>
        <div class="lg:col-span-1 flex">
          <button type="submit" class="btn-primary !w-full !px-3 !py-2.5">Go</button>
        </div>
      </form>

      <div class="mt-6 flex items-center justify-between text-xs text-moss">
        <p id="shop-result-count">Showing <strong class="text-forest">${products.length}</strong> botanical creations</p>
        ${filters.q || filters.skinType || filters.maxPrice ? `<a href="${activeCategory ? `/category/${escapeHtml(activeCategory.slug)}` : "/shop"}" class="text-gold-deep underline underline-offset-4 hover:text-forest">Clear filters</a>` : ""}
      </div>

      <!-- Product Grid -->
      <div id="shop-product-grid" class="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        ${
          products.length > 0
            ? products.map((p, i) => renderProductCard(p, `delay-${(i % 4) * 100}`)).join("")
            : `<div class="col-span-full rounded-3xl border border-dashed border-forest/20 bg-ivory-pure py-16 text-center">
                 <p class="font-serif text-3xl text-forest">No botanical creations matched your search.</p>
                 <p class="mt-2 text-sm text-moss">Try exploring a broader ingredient or view our full collection.</p>
                 <a href="/shop" class="btn-primary mt-6">View All Products</a>
               </div>`
        }
      </div>
    </div>
  </section>`;
}

function renderProductDetailPage({ product, relatedProducts, reviews }) {
  const benefits = (product.benefits || "")
    .split("|")
    .map((b) => b.trim())
    .filter(Boolean);
  const skinTags = (product.skin_types || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const discount =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
      : 0;

  return `
  <section class="border-b border-forest/10 bg-ivory-light py-10 lg:py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-8 text-xs text-moss">
        <a href="/" class="hover:text-forest">Home</a> <span class="mx-2">/</span>
        <a href="/shop" class="hover:text-forest">Shop</a> <span class="mx-2">/</span>
        <a href="/category/${escapeHtml(product.category_slug)}" class="hover:text-forest">${escapeHtml(product.category_name)}</a>
        <span class="mx-2">/</span><span class="text-forest font-medium">${escapeHtml(product.name)}</span>
      </nav>

      <div class="grid gap-12 lg:grid-cols-12">
        <!-- Product Image -->
        <div class="lg:col-span-6">
          <div class="sticky top-24 overflow-hidden rounded-[2rem] border border-forest/10 bg-ivory-cream shadow-soft group">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.category_name)} by SHRAA"
              class="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105">
          </div>
        </div>

        <!-- Product Details -->
        <div class="lg:col-span-6 flex flex-col">
          <div class="flex flex-wrap items-center gap-2">
            <a href="/category/${escapeHtml(product.category_slug)}" class="badge-organic">${escapeHtml(product.category_name)}</a>
            ${product.badge ? `<span class="rounded-full bg-forest px-3 py-1 text-[10px] font-medium uppercase tracking-editorial text-ivory">${escapeHtml(product.badge)}</span>` : ""}
            <span class="rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-wider ${product.stock > 0 ? "bg-forest-100 text-forest-800" : "bg-red-100 text-red-700"}">
              ${product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </span>
          </div>

          <h1 class="mt-4 font-serif text-4xl font-semibold leading-tight text-forest sm:text-5xl">${escapeHtml(product.name)}</h1>

          <div class="mt-3 flex items-center gap-3 text-sm">
            <span class="tracking-widest">${renderStars(product.rating)}</span>
            <span class="font-medium text-forest">${Number(product.rating || 4.8).toFixed(1)}</span>
            <a href="#reviews" class="text-moss underline underline-offset-4 hover:text-forest">${product.review_count || reviews.length} reviews</a>
          </div>

          <div class="mt-6 flex items-baseline gap-3">
            <span class="font-serif text-4xl font-semibold text-forest">${formatINR(product.price)}</span>
            ${product.compare_at_price ? `<span class="text-lg text-moss line-through">${formatINR(product.compare_at_price)}</span>` : ""}
            ${discount > 0 ? `<span class="rounded-full bg-gold/25 px-3 py-0.5 text-xs font-semibold text-gold-dark">Save ${discount}%</span>` : ""}
          </div>
          <p class="mt-1 text-xs text-moss">Inclusive of all taxes • Net Vol: <strong class="text-forest">${escapeHtml(product.volume || "Standard")}</strong></p>

          <p class="mt-6 text-base leading-relaxed text-charcoal/90">${escapeHtml(product.description)}</p>

          <!-- Skin Types -->
          <div class="mt-6">
            <p class="label-editorial">Ideal For</p>
            <div class="flex flex-wrap gap-2">
              ${skinTags.map((t) => `<span class="rounded-full border border-forest/15 bg-ivory-pure px-3.5 py-1 text-xs text-forest">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>

          <!-- Quantity & Add to Bag -->
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <div class="inline-flex items-center rounded-full border border-forest/20 bg-ivory-pure">
              <button type="button" id="qty-dec" aria-label="Decrease quantity" class="h-12 w-12 text-lg text-forest hover:text-gold-deep">−</button>
              <input id="detail-qty" type="number" min="1" max="${Math.max(1, product.stock)}" value="1" aria-label="Quantity"
                class="w-12 bg-transparent text-center text-sm font-semibold text-forest focus:outline-none">
              <button type="button" id="qty-inc" aria-label="Increase quantity" class="h-12 w-12 text-lg text-forest hover:text-gold-deep">+</button>
            </div>
            <button type="button" id="detail-add-cart"
              data-product='${escapeHtml(JSON.stringify({ id: product.id, name: product.name, slug: product.slug, price: product.price, image: product.image, volume: product.volume || "" }))}'
              ${product.stock <= 0 ? "disabled" : ""}
              class="btn-primary flex-1 !py-4">
              ${product.stock > 0 ? "Add to Botanical Bag" : "Currently Sold Out"}
            </button>
          </div>

          <!-- Trust Icons -->
          <div class="mt-7 grid grid-cols-3 gap-3 rounded-2xl border border-forest/10 bg-ivory-cream p-4 text-center text-[11px] text-forest">
            <div><span class="block text-base">🌿</span>100% Organic Herbs</div>
            <div><span class="block text-base">🐰</span>Cruelty-Free</div>
            <div><span class="block text-base">♻️</span>Recyclable Glass</div>
          </div>

          <!-- Accordion Tabs: Benefits, Ingredients, How to Use -->
          <div class="mt-8 divide-y divide-forest/10 border-y border-forest/10">
            <details open class="group py-4">
              <summary class="flex cursor-pointer items-center justify-between font-serif text-xl font-semibold text-forest list-none">
                Key Botanical Benefits
                <span class="text-gold-deep transition-transform group-open:rotate-45 text-xl">+</span>
              </summary>
              <ul class="mt-3 space-y-2 text-sm text-charcoal/85">
                ${benefits.map((b) => `<li class="flex items-start gap-2.5"><span class="text-gold-deep mt-0.5">✦</span><span>${escapeHtml(b)}</span></li>`).join("")}
              </ul>
            </details>

            <details class="group py-4">
              <summary class="flex cursor-pointer items-center justify-between font-serif text-xl font-semibold text-forest list-none">
                Full Ingredients List
                <span class="text-gold-deep transition-transform group-open:rotate-45 text-xl">+</span>
              </summary>
              <p class="mt-3 text-sm leading-relaxed text-moss">${escapeHtml(product.ingredients)}</p>
            </details>

            <details class="group py-4">
              <summary class="flex cursor-pointer items-center justify-between font-serif text-xl font-semibold text-forest list-none">
                How to Use Ritual
                <span class="text-gold-deep transition-transform group-open:rotate-45 text-xl">+</span>
              </summary>
              <p class="mt-3 text-sm leading-relaxed text-charcoal/85">${escapeHtml(product.how_to_use)}</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Customer Reviews Section -->
  <section id="reviews" class="py-16 lg:py-20 bg-ivory">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <span class="eyebrow">Community Voices</span>
          <h2 class="mt-2 font-serif text-4xl font-semibold text-forest">Share Your Experience</h2>
          <p class="mt-2 text-sm text-moss">Used ${escapeHtml(product.name)}? Help fellow skincare seekers with an honest reflection.</p>

          <form id="review-form" data-slug="${escapeHtml(product.slug)}" class="mt-6 space-y-4 rounded-2xl border border-forest/10 bg-ivory-pure p-6 shadow-soft">
            <div>
              <label for="rev-name" class="label-editorial">Your Name</label>
              <input id="rev-name" name="author_name" required class="input-field" placeholder="e.g. Meera Sharma">
            </div>
            <div>
              <label for="rev-rating" class="label-editorial">Rating</label>
              <select id="rev-rating" name="rating" class="input-field">
                <option value="5">★★★★★ — Exceptional (5/5)</option>
                <option value="4">★★★★☆ — Very Good (4/5)</option>
                <option value="3">★★★☆☆ — Good (3/5)</option>
                <option value="2">★★☆☆☆ — Fair (2/5)</option>
                <option value="1">★☆☆☆☆ — Needs Care (1/5)</option>
              </select>
            </div>
            <div>
              <label for="rev-title" class="label-editorial">Headline</label>
              <input id="rev-title" name="title" class="input-field" placeholder="Brief summary of your experience">
            </div>
            <div>
              <label for="rev-comment" class="label-editorial">Your Review</label>
              <textarea id="rev-comment" name="comment" rows="3" required class="input-field" placeholder="Tell us about texture, aroma, and how your skin felt..."></textarea>
            </div>
            <button type="submit" class="btn-primary w-full">Submit Review</button>
            <p id="review-msg" class="hidden text-xs"></p>
          </form>
        </div>

        <div class="lg:col-span-7 space-y-4" id="reviews-list">
          ${
            reviews.length > 0
              ? reviews
                  .map(
                    (r) => `
              <article class="rounded-2xl border border-forest/10 bg-ivory-pure p-6">
                <div class="flex items-center justify-between">
                  <span class="tracking-widest text-sm">${renderStars(r.rating)}</span>
                  <span class="text-[11px] text-moss">${escapeHtml((r.created_at || "").slice(0, 10))}</span>
                </div>
                ${r.title ? `<h3 class="mt-2 font-serif text-xl font-semibold text-forest">${escapeHtml(r.title)}</h3>` : ""}
                <p class="mt-2 text-sm leading-relaxed text-charcoal/85">${escapeHtml(r.comment)}</p>
                <p class="mt-3 text-xs font-medium text-forest">${escapeHtml(r.author_name)} <span class="text-gold-deep">• Verified</span></p>
              </article>`
                  )
                  .join("")
              : `<div class="rounded-2xl border border-dashed border-forest/20 bg-ivory-pure p-10 text-center text-sm text-moss">Be the first to share a reflection on this botanical creation.</div>`
          }
        </div>
      </div>
    </div>
  </section>

  <!-- Related Products -->
  ${
    relatedProducts.length > 0
      ? `<section class="border-t border-forest/10 bg-ivory-cream/60 py-16 lg:py-20">
           <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
             <h2 class="font-serif text-3xl font-semibold text-forest sm:text-4xl">Complete Your Ritual</h2>
             <div class="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
               ${relatedProducts.map((rp, i) => renderProductCard(rp, `delay-${i * 100}`)).join("")}
             </div>
           </div>
         </section>`
      : ""
  }`;
}

function renderBlogListPage({ blogs }) {
  const [hero, ...rest] = blogs;
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-16 text-ivory lg:py-22">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-4 text-xs text-ivory-cream/65">
        <a href="/" class="hover:text-gold">Home</a> <span class="mx-2">/</span><span class="text-gold-light">Botanical Journal</span>
      </nav>
      <span class="eyebrow !text-gold-light">SEO-Optimised Editorial Guides</span>
      <h1 class="mt-2 font-serif text-4xl font-semibold sm:text-6xl">The SHRAA Botanical Journal</h1>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-cream/80 sm:text-base">
        Deep, honest articles on natural skincare ingredients, organic AM/PM routines, Ayurvedic herbs, skin-type pairing, and conscious clean beauty.
      </p>
    </div>
  </section>

  <section class="py-16 lg:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      ${
        hero
          ? `<article class="reveal group mb-14 grid overflow-hidden rounded-[2rem] border border-forest/10 bg-ivory-pure shadow-soft lg:grid-cols-12">
               <a href="/blog/${escapeHtml(hero.slug)}" class="block overflow-hidden lg:col-span-7">
                 <img src="${escapeHtml(hero.image)}" alt="${escapeHtml(hero.image_alt || hero.title)}"
                   class="h-full min-h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105">
               </a>
               <div class="flex flex-col justify-center p-8 lg:col-span-5 lg:p-12">
                 <span class="badge-organic self-start">${escapeHtml(hero.category)}</span>
                 <h2 class="mt-4 font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl">
                   <a href="/blog/${escapeHtml(hero.slug)}" class="hover:text-gold-deep transition">${escapeHtml(hero.title)}</a>
                 </h2>
                 <p class="mt-4 text-sm leading-relaxed text-moss">${escapeHtml(hero.excerpt)}</p>
                 <p class="mt-5 text-xs text-moss">${escapeHtml(hero.author)} • ${escapeHtml(hero.read_time)} • ${escapeHtml(hero.published_at)}</p>
                 <a href="/blog/${escapeHtml(hero.slug)}" class="btn-primary mt-7 self-start">Read Full Guide →</a>
               </div>
             </article>`
          : ""
      }

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        ${rest
          .map(
            (b, i) => `
          <article class="reveal delay-${(i % 2) * 100} group card-botanical gold-sweep overflow-hidden flex flex-col">
            <a href="/blog/${escapeHtml(b.slug)}" class="block aspect-[16/10] overflow-hidden bg-ivory-cream">
              <img src="${escapeHtml(b.image)}" alt="${escapeHtml(b.image_alt || b.title)}" loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">
            </a>
            <div class="flex flex-1 flex-col p-7">
              <div class="flex items-center gap-3 text-[11px] uppercase tracking-editorial text-gold-deep">
                <span>${escapeHtml(b.category)}</span><span class="text-forest/25">•</span><span class="text-moss">${escapeHtml(b.read_time)}</span>
              </div>
              <h2 class="mt-3 font-serif text-3xl font-semibold leading-snug text-forest group-hover:text-forest-600 transition">
                <a href="/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a>
              </h2>
              <p class="mt-3 flex-1 text-sm leading-relaxed text-moss">${escapeHtml(b.excerpt)}</p>
              <div class="mt-6 flex items-center justify-between border-t border-forest/10 pt-4">
                <span class="text-xs text-moss">${escapeHtml(b.author)} • ${escapeHtml(b.published_at)}</span>
                <a href="/blog/${escapeHtml(b.slug)}" class="text-xs font-medium uppercase tracking-editorial text-forest hover:text-gold-deep">Read →</a>
              </div>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderBlogDetailPage({ blog, otherBlogs, featuredProducts }) {
  let faqs = [];
  try {
    faqs = JSON.parse(blog.faqs || "[]");
  } catch (e) {
    faqs = [];
  }

  return `
  <article class="py-12 lg:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-6 text-xs text-moss">
        <a href="/" class="hover:text-forest">Home</a> <span class="mx-2">/</span>
        <a href="/blog" class="hover:text-forest">Journal</a> <span class="mx-2">/</span>
        <span class="text-forest">${escapeHtml(blog.category)}</span>
      </nav>

      <header class="text-center">
        <span class="badge-organic">${escapeHtml(blog.category)}</span>
        <h1 class="mt-4 font-serif text-4xl font-semibold leading-tight text-forest sm:text-5xl lg:text-6xl">${escapeHtml(blog.title)}</h1>
        <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-moss sm:text-lg">${escapeHtml(blog.excerpt)}</p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-moss">
          <span class="font-medium text-forest">${escapeHtml(blog.author)}</span>
          <span>— ${escapeHtml(blog.author_role)}</span>
          <span>•</span>
          <time datetime="${escapeHtml(blog.published_at)}">${escapeHtml(blog.published_at)}</time>
          <span>•</span>
          <span>${escapeHtml(blog.read_time)}</span>
        </div>
      </header>

      <figure class="my-10 overflow-hidden rounded-[2rem] border border-forest/10 shadow-soft">
        <img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.image_alt || blog.title)}" class="aspect-[16/10] w-full object-cover">
      </figure>

      <div class="editorial-prose mx-auto max-w-3xl">
        ${blog.content}
      </div>

      ${
        faqs.length > 0
          ? `<section class="mx-auto mt-14 max-w-3xl rounded-3xl border border-gold/30 bg-ivory-cream p-7 sm:p-9">
               <h2 class="font-serif text-3xl font-semibold text-forest">Frequently Asked Questions</h2>
               <div class="mt-5 divide-y divide-forest/10">
                 ${faqs
                   .map(
                     (f) => `
                   <details class="py-4 group">
                     <summary class="flex cursor-pointer items-center justify-between font-medium text-forest list-none">
                       <span>${escapeHtml(f.q)}</span>
                       <span class="text-gold-deep text-xl transition-transform group-open:rotate-45">+</span>
                     </summary>
                     <p class="mt-2.5 text-sm leading-relaxed text-moss">${escapeHtml(f.a)}</p>
                   </details>`
                   )
                   .join("")}
               </div>
             </section>`
          : ""
      }

      <!-- Tags -->
      ${
        blog.tags
          ? `<div class="mx-auto mt-10 flex max-w-3xl flex-wrap gap-2 border-t border-forest/10 pt-6">
               ${blog.tags
                 .split(",")
                 .map((t) => `<span class="badge-organic">#${escapeHtml(t.trim())}</span>`)
                 .join("")}
             </div>`
          : ""
      }
    </div>
  </article>

  <!-- Shop Featured Strip -->
  <section class="border-t border-forest/10 bg-ivory-light py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="font-serif text-3xl font-semibold text-forest sm:text-4xl">Featured in This Guide</h2>
      <div class="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        ${featuredProducts.slice(0, 4).map((p, i) => renderProductCard(p, `delay-${i * 100}`)).join("")}
      </div>
    </div>
  </section>

  <!-- More Journal Articles -->
  <section class="border-t border-forest/10 bg-ivory-cream/60 py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="font-serif text-3xl font-semibold text-forest sm:text-4xl">Continue Reading</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-3">
        ${otherBlogs
          .slice(0, 3)
          .map(
            (b) => `
          <a href="/blog/${escapeHtml(b.slug)}" class="card-botanical p-6 group block">
            <span class="text-[10px] uppercase tracking-editorial text-gold-deep">${escapeHtml(b.category)}</span>
            <h3 class="mt-2 font-serif text-2xl font-semibold text-forest group-hover:text-gold-deep transition">${escapeHtml(b.title)}</h3>
            <p class="mt-2 text-xs text-moss line-clamp-2">${escapeHtml(b.excerpt)}</p>
          </a>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderAboutPage() {
  return `
  <section class="relative overflow-hidden bg-forest-900 py-20 text-ivory lg:py-28">
    <img src="/assets/images/blog-routine.jpg" alt="SHRAA organic botanical skincare sanctuary" class="absolute inset-0 h-full w-full object-cover opacity-25">
    <div class="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
      <p class="font-devanagari text-4xl text-gold-light">श्रा</p>
      <span class="eyebrow !text-gold-light mt-2">Our Heritage &amp; Purpose</span>
      <h1 class="mt-4 font-serif text-5xl font-semibold leading-tight sm:text-6xl">Rooted in Nature.<br>Guided by Quiet Purity.</h1>
      <p class="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory-cream/80">
        Inspired by the Sanskrit cadence of radiance and abundance, SHRAA was founded to revive unhurried, honest Indian botanical skincare — crafted without compromise for modern skin.
      </p>
    </div>
  </section>

  <section class="py-20 lg:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <div class="reveal">
          <img src="/assets/images/blog-ingredients.jpg" alt="Pure saffron, herbs, rose petals and cold-pressed botanical oils" class="rounded-[2rem] shadow-elevated">
        </div>
        <div class="reveal space-y-5">
          <span class="eyebrow">Small-Batch Integrity</span>
          <h2 class="font-serif text-4xl font-semibold text-forest sm:text-5xl">Honest Soil. Zero Shortcuts.</h2>
          <p class="text-base leading-relaxed text-charcoal/85">
            Every bottle in our Pune apothecary begins at partner organic farms across India — crimson saffron stigmas plucked at dawn in Pampore, damask roses distilled over copper in Kannauj, cooling vetiver roots from southern riverbanks, and unrefined kokum butter pressed in the Western Ghats.
          </p>
          <p class="text-base leading-relaxed text-charcoal/85">
            We strictly avoid sulfates (SLS/SLES), parabens, silicones, mineral oils, PEGs, synthetic dyes, and phthalate fragrances. Instead, we honour slow methods: 21-day Taila Paka decoctions, six-week cedar-cured soaps, and UV-protective recyclable glass bottles.
          </p>
          <div class="pt-4 grid grid-cols-3 gap-4 border-t border-forest/10 text-center">
            <div><p class="font-serif text-3xl font-semibold text-forest">100%</p><p class="text-xs text-moss">Vegetarian &amp; Ethical</p></div>
            <div><p class="font-serif text-3xl font-semibold text-forest">0%</p><p class="text-xs text-moss">Harsh Synthetics</p></div>
            <div><p class="font-serif text-3xl font-semibold text-forest">7</p><p class="text-xs text-moss">Botanical Rituals</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderIngredientsPage() {
  const glossary = [
    { name: "Kashmiri Saffron", sanskrit: "कुंकुम (Kumkuma)", origin: "Pampore, Kashmir", benefit: "Brightens uneven skin tone, boosts luminosity, and defends against UV oxidative stress.", link: "/product/kumkumadi-saffron-radiance-elixir" },
    { name: "Bakuchiol", sanskrit: "बाकुची (Bakuchi)", origin: "Central India", benefit: "Clinically respected plant-based retinol alternative that smooths fine lines gently with zero irritation.", link: "/product/bakuchiol-botanical-renewal-serum" },
    { name: "Neem Leaf", sanskrit: "निम्ब (Nimba)", origin: "Maharashtra", benefit: "Balances excess sebum, clarifies congested pores, and calms blemish-prone complexions naturally.", link: "/product/neem-tulsi-purifying-gel-wash" },
    { name: "Damask Rose", sanskrit: "शतपत्री (Shatapatri)", origin: "Kannauj, UP", benefit: "Copper-distilled floral hydrosol that balances skin pH, cools redness, and deepens serum absorption.", link: "/product/rose-vetiver-hydrosol-face-mist" },
    { name: "Ashwagandha", sanskrit: "अश्वगंधा (Ashwagandha)", origin: "Madhya Pradesh", benefit: "Adaptogenic root rich in withanolides that comforts stressed, dry skin overnight.", link: "/product/ashwagandha-shea-night-balm" },
    { name: "Vetiver Root", sanskrit: "उशीर (Ushira / Khus)", origin: "Southern India", benefit: "Grounding aromatic root known as the oil of tranquility; cools heat and softens body texture.", link: "/product/vetiver-jasmine-sacred-body-oil" },
    { name: "Kasturi Turmeric", sanskrit: "कस्तूरी मंजल", origin: "Kerala", benefit: "Non-staining wild aromatic turmeric that restores golden clarity without yellowing the skin.", link: "/product/sandalwood-turmeric-artisan-soap" },
    { name: "Kokum Butter", sanskrit: "वृक्षाम्ल (Vrikshamla)", origin: "Western Ghats", benefit: "Rich, non-comedogenic botanical butter that restores elasticity to very dry hands and elbows.", link: "/product/whipped-shea-kokum-body-butter" }
  ];

  return `
  <section class="border-b border-forest/10 bg-forest-900 py-16 text-ivory lg:py-22">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <span class="eyebrow !text-gold-light">Farm to Formulation</span>
      <h1 class="mt-2 font-serif text-4xl font-semibold sm:text-6xl">Botanical Ingredients Glossary</h1>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-cream/80 sm:text-base">
        Transparency is luxury. Explore the sacred Indian herbs, cold-pressed oils, and floral distillates at the heart of SHRAA formulations.
      </p>
    </div>
  </section>

  <section class="py-16 lg:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        ${glossary
          .map(
            (g, i) => `
          <article class="reveal delay-${(i % 4) * 100} card-botanical gold-sweep p-6 flex flex-col justify-between">
            <div>
              <p class="font-devanagari text-lg text-gold-deep">${escapeHtml(g.sanskrit)}</p>
              <h2 class="mt-1 font-serif text-2xl font-semibold text-forest">${escapeHtml(g.name)}</h2>
              <p class="mt-1 text-[11px] uppercase tracking-editorial text-moss">Origin: ${escapeHtml(g.origin)}</p>
              <p class="mt-3 text-sm leading-relaxed text-charcoal/85">${escapeHtml(g.benefit)}</p>
            </div>
            <a href="${g.link}" class="mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-editorial text-forest hover:text-gold-deep">
              Shop Formulations <span>→</span>
            </a>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function renderContactPage() {
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-16 text-ivory">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <span class="eyebrow !text-gold-light">Concierge &amp; Care</span>
      <h1 class="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Connect With SHRAA</h1>
      <p class="mt-2 max-w-xl text-sm text-ivory-cream/80">Questions about your skin type, order status, or corporate botanical gifting? Our team replies within 24 hours.</p>
    </div>
  </section>

  <section class="py-16 lg:py-24">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div class="lg:col-span-5 space-y-6">
        <div class="card-botanical p-7">
          <h2 class="font-serif text-2xl font-semibold text-forest">Botanical Studio</h2>
          <p class="mt-2 text-sm text-moss leading-relaxed">SHRAA Botanical House<br>Lane 6, Koregaon Park, Pune<br>Maharashtra 411001, India</p>
        </div>
        <div class="card-botanical p-7">
          <h2 class="font-serif text-2xl font-semibold text-forest">Direct Contact</h2>
          <p class="mt-2 text-sm text-moss">Email: <a href="mailto:care@shraa.in" class="text-forest underline decoration-gold underline-offset-4">care@shraa.in</a></p>
          <p class="mt-1 text-sm text-moss">Phone / WhatsApp: +91 98200 12345</p>
          <p class="mt-1 text-sm text-moss">Hours: Mon – Sat, 10:00 AM – 6:30 PM IST</p>
        </div>
      </div>

      <div class="lg:col-span-7">
        <form id="contact-form" class="card-botanical p-7 sm:p-10 space-y-5">
          <h2 class="font-serif text-3xl font-semibold text-forest">Send Us a Note</h2>
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label for="c-name" class="label-editorial">Full Name</label>
              <input id="c-name" name="name" required class="input-field" placeholder="Your name">
            </div>
            <div>
              <label for="c-email" class="label-editorial">Email Address</label>
              <input id="c-email" name="email" type="email" required class="input-field" placeholder="you@example.com">
            </div>
          </div>
          <div>
            <label for="c-subject" class="label-editorial">Subject</label>
            <input id="c-subject" name="subject" class="input-field" placeholder="Skin consultation, order inquiry, gifting...">
          </div>
          <div>
            <label for="c-message" class="label-editorial">Message</label>
            <textarea id="c-message" name="message" rows="5" required class="input-field" placeholder="How can we help you today?"></textarea>
          </div>
          <button type="submit" class="btn-primary">Send Message →</button>
          <p id="contact-msg" class="hidden text-sm"></p>
        </form>
      </div>
    </div>
  </section>`;
}

function renderLegalPage({ title, subtitle, updatedAt, contentHtml }) {
  return `
  <section class="border-b border-forest/10 bg-forest-900 py-14 text-ivory">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="mb-4 text-xs text-ivory-cream/65">
        <a href="/" class="hover:text-gold">Home</a> <span class="mx-2">/</span><span class="text-gold-light">${escapeHtml(title)}</span>
      </nav>
      <h1 class="font-serif text-4xl font-semibold sm:text-5xl">${escapeHtml(title)}</h1>
      <p class="mt-2 text-sm text-ivory-cream/80">${escapeHtml(subtitle)}</p>
      <p class="mt-3 text-[11px] uppercase tracking-editorial text-gold-light">Last Updated: ${escapeHtml(updatedAt)}</p>
    </div>
  </section>
  <section class="py-14 lg:py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="editorial-prose rounded-3xl border border-forest/10 bg-ivory-pure p-7 shadow-soft sm:p-12">
        ${contentHtml}
      </div>
    </div>
  </section>`;
}

module.exports = {
  formatINR,
  renderProductCard,
  renderHomePage,
  renderShopPage,
  renderProductDetailPage,
  renderBlogListPage,
  renderBlogDetailPage,
  renderAboutPage,
  renderIngredientsPage,
  renderContactPage,
  renderLegalPage
};
