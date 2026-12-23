require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const compression = require("compression");
const bcrypt = require("bcryptjs");

const db = require("./db");
const { seedDatabase } = require("./seed");
const { requireAuth, requireAdmin, sanitizeUser } = require("./auth");
const {
  escapeHtml,
  getBaseUrl,
  buildSeoHead,
  buildBreadcrumbSchema,
  buildProductSchema,
  buildBlogSchema,
  buildFaqSchema,
  DEFAULT_KEYWORDS
} = require("./seo");
const { renderDocument } = require("./views-layout");
const {
  renderHomePage,
  renderShopPage,
  renderProductDetailPage,
  renderBlogListPage,
  renderBlogDetailPage,
  renderAboutPage,
  renderIngredientsPage,
  renderContactPage,
  renderLegalPage
} = require("./views-pages");
const {
  renderCartPage,
  renderCheckoutPage,
  renderLoginPage,
  renderRegisterPage,
  renderAccountPage,
  renderAdminPage
} = require("./views-commerce");
const { LEGAL_PAGES } = require("./views-legal");

const app = express();
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

app.set("trust proxy", 1);

app.use(compression());
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: null
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    name: "shraa.sid",
    secret: process.env.SESSION_SECRET || "shraa-rooted-in-nature-dev-secret-change-in-prod",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PROD && Boolean(process.env.SITE_URL && process.env.SITE_URL.startsWith("https")),
      maxAge: 7 * 24 * 60 * 60 * 1000
    }
  })
);

// Serve static files with caching headers for Core Web Vitals
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    maxAge: IS_PROD ? "7d" : 0,
    etag: true
  })
);

// Helpers
function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function queryProducts({ q, category, skinType, maxPrice, minPrice, sort, featured, bestseller, limit } = {}) {
  const clauses = ["1=1"];
  const params = [];

  if (category) {
    clauses.push("c.slug = ?");
    params.push(category);
  }
  if (q && q.trim()) {
    const like = `%${q.trim()}%`;
    clauses.push(
      "(p.name LIKE ? OR p.short_description LIKE ? OR p.description LIKE ? OR p.ingredients LIKE ? OR c.name LIKE ?)"
    );
    params.push(like, like, like, like, like);
  }
  if (skinType && skinType.trim()) {
    clauses.push("(p.skin_types LIKE ? OR p.skin_types LIKE '%All Skin Types%')");
    params.push(`%${skinType.trim()}%`);
  }
  if (minPrice !== undefined && minPrice !== "" && !isNaN(Number(minPrice))) {
    clauses.push("p.price >= ?");
    params.push(Number(minPrice));
  }
  if (maxPrice !== undefined && maxPrice !== "" && !isNaN(Number(maxPrice))) {
    clauses.push("p.price <= ?");
    params.push(Number(maxPrice));
  }
  if (featured) {
    clauses.push("p.is_featured = 1");
  }
  if (bestseller) {
    clauses.push("p.is_bestseller = 1");
  }

  let orderBy = "p.is_featured DESC, p.is_bestseller DESC, p.id ASC";
  switch (sort) {
    case "price-asc":
      orderBy = "p.price ASC";
      break;
    case "price-desc":
      orderBy = "p.price DESC";
      break;
    case "rating":
      orderBy = "p.rating DESC, p.review_count DESC";
      break;
    case "newest":
      orderBy = "p.id DESC";
      break;
    default:
      break;
  }

  let sql = `
    SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM products p
    JOIN categories c ON c.id = p.category_id
    WHERE ${clauses.join(" AND ")}
    ORDER BY ${orderBy}
  `;
  if (limit && !isNaN(Number(limit))) {
    sql += ` LIMIT ${Math.max(1, Math.min(100, Number(limit)))}`;
  }
  return db.all(sql, params);
}

// Health Check (Render)
app.get("/health", (req, res) => {
  res.json({ status: "ok", brand: "SHRAA", timestamp: new Date().toISOString() });
});

// =========================================================
// SEO: Dynamic robots.txt & sitemap.xml
// =========================================================
app.get("/robots.txt", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const robots = [
    "# SHRAA — Rooted in Nature. Robots Configuration",
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "Disallow: /account",
    "Disallow: /checkout",
    "",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`
  ].join("\n");
  res.type("text/plain").send(robots);
});

app.get("/sitemap.xml", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const today = new Date().toISOString().slice(0, 10);

  const staticPages = [
    { path: "/", freq: "weekly", priority: "1.0" },
    { path: "/shop", freq: "daily", priority: "0.95" },
    { path: "/blog", freq: "weekly", priority: "0.9" },
    { path: "/ingredients", freq: "monthly", priority: "0.8" },
    { path: "/about", freq: "monthly", priority: "0.75" },
    { path: "/contact", freq: "monthly", priority: "0.7" },
    { path: "/terms-and-conditions", freq: "yearly", priority: "0.3" },
    { path: "/privacy-policy", freq: "yearly", priority: "0.3" },
    { path: "/cookie-policy", freq: "yearly", priority: "0.3" },
    { path: "/gdpr-compliance", freq: "yearly", priority: "0.3" }
  ];

  const categories = db.all("SELECT slug, created_at FROM categories ORDER BY display_order ASC");
  const products = db.all("SELECT slug, created_at FROM products ORDER BY id ASC");
  const blogs = db.all("SELECT slug, published_at FROM blogs ORDER BY published_at DESC");

  const urls = [
    ...staticPages.map((p) => ({
      loc: `${baseUrl}${p.path}`,
      lastmod: today,
      changefreq: p.freq,
      priority: p.priority
    })),
    ...categories.map((c) => ({
      loc: `${baseUrl}/category/${c.slug}`,
      lastmod: (c.created_at || today).slice(0, 10),
      changefreq: "weekly",
      priority: "0.85"
    })),
    ...products.map((p) => ({
      loc: `${baseUrl}/product/${p.slug}`,
      lastmod: (p.created_at || today).slice(0, 10),
      changefreq: "weekly",
      priority: "0.85"
    })),
    ...blogs.map((b) => ({
      loc: `${baseUrl}/blog/${b.slug}`,
      lastmod: (b.published_at || today).slice(0, 10),
      changefreq: "monthly",
      priority: "0.8"
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.type("application/xml").send(xml);
});

// =========================================================
// PUBLIC SSR HTML ROUTES (SEO-Friendly Clean URLs)
// =========================================================
app.get("/", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const categories = db.all("SELECT * FROM categories ORDER BY display_order ASC");
  const featuredProducts = queryProducts({ featured: true, limit: 8 });
  const bestsellers = queryProducts({ bestseller: true, limit: 4 });
  const blogs = db.all("SELECT * FROM blogs ORDER BY published_at DESC LIMIT 3");

  const seoHead = buildSeoHead({
    title: "SHRAA — Rooted in Nature | Organic & Botanical Skincare",
    description:
      "Shop luxury organic skincare, natural face washes, Kumkumadi saffron serums, herbal soaps, organic moisturisers, and botanical gift sets crafted with Ayurvedic wisdom.",
    keywords: DEFAULT_KEYWORDS,
    canonicalPath: "/",
    ogImage: "/assets/images/hero-botanical.jpg",
    baseUrl
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderHomePage({ categories, featuredProducts, bestsellers, blogs }),
      activePath: "/"
    })
  );
});

app.get("/shop", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const categories = db.all("SELECT * FROM categories ORDER BY display_order ASC");
  const filters = {
    q: req.query.q || "",
    category: req.query.category || "",
    skinType: req.query.skinType || "",
    maxPrice: req.query.maxPrice || "",
    sort: req.query.sort || "featured"
  };
  const activeCategory = filters.category
    ? categories.find((c) => c.slug === filters.category) || null
    : null;
  const products = queryProducts(filters);

  const seoHead = buildSeoHead({
    title: activeCategory
      ? `${activeCategory.name} — Organic & Natural Skincare | SHRAA`
      : "Shop Organic & Botanical Skincare | Natural Beauty Products — SHRAA",
    description: activeCategory
      ? activeCategory.description
      : "Browse SHRAA's full collection of organic skincare products including natural face wash, organic moisturisers, face serums, herbal soaps, body care & gift sets.",
    keywords: DEFAULT_KEYWORDS,
    canonicalPath: activeCategory ? `/category/${activeCategory.slug}` : "/shop",
    baseUrl,
    structuredData: [
      buildBreadcrumbSchema(
        [
          { name: "Home", url: "/" },
          { name: "Shop", url: "/shop" }
        ],
        baseUrl
      )
    ]
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderShopPage({ categories, products, activeCategory, filters }),
      activePath: "/shop"
    })
  );
});

app.get("/category/:slug", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const categories = db.all("SELECT * FROM categories ORDER BY display_order ASC");
  const activeCategory = categories.find((c) => c.slug === req.params.slug);
  if (!activeCategory) {
    return res.status(404).send(render404(baseUrl));
  }
  const filters = {
    category: activeCategory.slug,
    q: req.query.q || "",
    skinType: req.query.skinType || "",
    maxPrice: req.query.maxPrice || "",
    sort: req.query.sort || "featured"
  };
  const products = queryProducts(filters);

  const seoHead = buildSeoHead({
    title: `${activeCategory.name} — Organic Skincare | SHRAA`,
    description: activeCategory.description,
    keywords: `${activeCategory.name.toLowerCase()}, ${DEFAULT_KEYWORDS}`,
    canonicalPath: `/category/${activeCategory.slug}`,
    ogImage: activeCategory.image,
    baseUrl,
    structuredData: [
      buildBreadcrumbSchema(
        [
          { name: "Home", url: "/" },
          { name: "Shop", url: "/shop" },
          { name: activeCategory.name, url: `/category/${activeCategory.slug}` }
        ],
        baseUrl
      )
    ]
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderShopPage({ categories, products, activeCategory, filters }),
      activePath: "/shop"
    })
  );
});

app.get("/product/:slug", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const product = db.get(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.slug = ?`,
    [req.params.slug]
  );
  if (!product) {
    return res.status(404).send(render404(baseUrl));
  }

  const reviews = db.all(
    "SELECT * FROM reviews WHERE product_id = ? ORDER BY id DESC",
    [product.id]
  );
  const relatedProducts = db.all(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.id != ? ORDER BY (p.category_id = ?) DESC, p.is_featured DESC LIMIT 4`,
    [product.id, product.category_id]
  );

  const seoHead = buildSeoHead({
    title: product.meta_title || `${product.name} | SHRAA Organic Skincare`,
    description: product.meta_description || product.short_description,
    keywords: product.meta_keywords || DEFAULT_KEYWORDS,
    canonicalPath: `/product/${product.slug}`,
    ogImage: product.image,
    ogType: "product",
    baseUrl,
    structuredData: [
      buildProductSchema(product, baseUrl),
      buildBreadcrumbSchema(
        [
          { name: "Home", url: "/" },
          { name: "Shop", url: "/shop" },
          { name: product.category_name, url: `/category/${product.category_slug}` },
          { name: product.name, url: `/product/${product.slug}` }
        ],
        baseUrl
      )
    ]
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderProductDetailPage({ product, relatedProducts, reviews }),
      activePath: "/shop"
    })
  );
});

app.get("/blog", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blogs = db.all("SELECT * FROM blogs ORDER BY published_at DESC");

  const seoHead = buildSeoHead({
    title: "Botanical Journal — Organic & Natural Skincare Blogs | SHRAA",
    description:
      "Read expert SEO-optimised guides on natural skincare ingredients, organic skincare routines, Ayurvedic botanicals, skin types, and natural vs organic beauty.",
    keywords:
      "organic skincare blog, natural skincare guide, botanical ingredients blog, skincare routines, natural vs organic skincare, herbal skincare",
    canonicalPath: "/blog",
    baseUrl,
    structuredData: [
      buildBreadcrumbSchema(
        [
          { name: "Home", url: "/" },
          { name: "Botanical Journal", url: "/blog" }
        ],
        baseUrl
      )
    ]
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderBlogListPage({ blogs }),
      activePath: "/blog"
    })
  );
});

app.get("/blog/:slug", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const blog = db.get("SELECT * FROM blogs WHERE slug = ?", [req.params.slug]);
  if (!blog) {
    return res.status(404).send(render404(baseUrl));
  }
  const otherBlogs = db.all("SELECT * FROM blogs WHERE id != ? ORDER BY published_at DESC LIMIT 3", [blog.id]);
  const featuredProducts = queryProducts({ featured: true, limit: 4 });

  let faqs = [];
  try {
    faqs = JSON.parse(blog.faqs || "[]");
  } catch (e) {
    faqs = [];
  }

  const seoHead = buildSeoHead({
    title: blog.meta_title || `${blog.title} | SHRAA Botanical Journal`,
    description: blog.meta_description || blog.excerpt,
    keywords: blog.meta_keywords || blog.tags || DEFAULT_KEYWORDS,
    canonicalPath: `/blog/${blog.slug}`,
    ogImage: blog.image,
    ogType: "article",
    baseUrl,
    structuredData: [
      buildBlogSchema(blog, baseUrl),
      buildFaqSchema(faqs),
      buildBreadcrumbSchema(
        [
          { name: "Home", url: "/" },
          { name: "Journal", url: "/blog" },
          { name: blog.title, url: `/blog/${blog.slug}` }
        ],
        baseUrl
      )
    ].filter(Boolean)
  });

  res.send(
    renderDocument({
      seoHead,
      bodyContent: renderBlogDetailPage({ blog, otherBlogs, featuredProducts }),
      activePath: "/blog"
    })
  );
});

app.get("/about", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Our Story — Rooted in Nature | SHRAA Organic Skincare",
    description:
      "Learn how SHRAA crafts pure, ethical, small-batch organic and botanical skincare inspired by Sanskrit radiance and Ayurvedic herbal wisdom.",
    canonicalPath: "/about",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderAboutPage(), activePath: "/about" }));
});

app.get("/ingredients", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Botanical Ingredients Glossary | Organic & Herbal Actives — SHRAA",
    description:
      "Explore every pure botanical inside SHRAA skincare — Kashmiri saffron, bakuchiol, neem, damask rose, ashwagandha, vetiver, turmeric, and kokum butter.",
    canonicalPath: "/ingredients",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderIngredientsPage(), activePath: "/ingredients" }));
});

app.get("/contact", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Contact SHRAA | Organic Skincare Support & Gifting",
    description: "Connect with SHRAA Botanical Skincare for personalised skincare guidance, order support, or bespoke gift sets.",
    canonicalPath: "/contact",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderContactPage(), activePath: "/contact" }));
});

// Commerce & Auth Views
app.get("/cart", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Shopping Bag | SHRAA Organic Skincare",
    canonicalPath: "/cart",
    robots: "noindex, follow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderCartPage(), activePath: "/cart", pageScript: "/js/commerce.js" }));
});

app.get("/checkout", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Checkout | SHRAA Organic Skincare",
    canonicalPath: "/checkout",
    robots: "noindex, nofollow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderCheckoutPage(), activePath: "/checkout", pageScript: "/js/commerce.js" }));
});

app.get("/login", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Sign In | SHRAA Organic Skincare",
    canonicalPath: "/login",
    robots: "noindex, follow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderLoginPage(), activePath: "/login", pageScript: "/js/commerce.js" }));
});

app.get("/register", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Create Account | SHRAA Organic Skincare",
    canonicalPath: "/register",
    robots: "noindex, follow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderRegisterPage(), activePath: "/register", pageScript: "/js/commerce.js" }));
});

app.get("/account", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "My Account & Orders | SHRAA",
    canonicalPath: "/account",
    robots: "noindex, nofollow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderAccountPage(), activePath: "/account", pageScript: "/js/commerce.js" }));
});

app.get("/admin", (req, res) => {
  const baseUrl = getBaseUrl(req);
  const seoHead = buildSeoHead({
    title: "Admin Dashboard | SHRAA",
    canonicalPath: "/admin",
    robots: "noindex, nofollow",
    baseUrl
  });
  res.send(renderDocument({ seoHead, bodyContent: renderAdminPage(), activePath: "/admin", pageScript: "/js/admin.js" }));
});

// Legal & GDPR Routes
Object.entries(LEGAL_PAGES).forEach(([slug, page]) => {
  app.get(`/${slug}`, (req, res) => {
    const baseUrl = getBaseUrl(req);
    const seoHead = buildSeoHead({
      title: page.metaTitle,
      description: page.metaDescription,
      canonicalPath: `/${slug}`,
      baseUrl
    });
    res.send(
      renderDocument({
        seoHead,
        bodyContent: renderLegalPage(page),
        activePath: `/${slug}`
      })
    );
  });
});

// =========================================================
// REST API ROUTES
// =========================================================

// Auth API
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, contact = "", address = "", password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long." });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const existing = db.get("SELECT id FROM users WHERE email = ?", [cleanEmail]);
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    const passwordHash = await bcrypt.hash(String(password), 10);
    const result = db.run(
      `INSERT INTO users (name, email, contact, address, password_hash, role)
       VALUES (?, ?, ?, ?, ?, 'customer')`,
      [String(name).trim(), cleanEmail, String(contact).trim(), String(address).trim(), passwordHash]
    );
    const user = db.get("SELECT * FROM users WHERE id = ?", [result.lastInsertRowid]);
    req.session.user = sanitizeUser(user);
    res.status(201).json({ user: req.session.user });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Could not create account. Please try again." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: "Please enter both email and password." });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const user = db.get("SELECT * FROM users WHERE email = ?", [cleanEmail]);
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    const match = await bcrypt.compare(String(password), user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    req.session.user = sanitizeUser(user);
    res.json({ user: req.session.user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Sign in failed. Please try again." });
  }
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("shraa.sid");
    res.json({ ok: true });
  });
});

app.get("/api/auth/me", (req, res) => {
  if (!req.session || !req.session.user) {
    return res.json({ user: null });
  }
  const fresh = db.get("SELECT * FROM users WHERE id = ?", [req.session.user.id]);
  if (!fresh) {
    req.session.user = null;
    return res.json({ user: null });
  }
  req.session.user = sanitizeUser(fresh);
  res.json({ user: req.session.user });
});

app.put("/api/auth/profile", requireAuth, (req, res) => {
  const { name, contact = "", address = "" } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: "Name cannot be empty." });
  }
  db.run("UPDATE users SET name = ?, contact = ?, address = ? WHERE id = ?", [
    String(name).trim(),
    String(contact).trim(),
    String(address).trim(),
    req.session.user.id
  ]);
  const updated = db.get("SELECT * FROM users WHERE id = ?", [req.session.user.id]);
  req.session.user = sanitizeUser(updated);
  res.json({ user: req.session.user });
});

// Public Catalog API
app.get("/api/categories", (req, res) => {
  const categories = db.all(
    `SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS product_count
     FROM categories c ORDER BY c.display_order ASC`
  );
  res.json({ categories });
});

app.get("/api/products", (req, res) => {
  const products = queryProducts({
    q: req.query.q,
    category: req.query.category,
    skinType: req.query.skinType,
    minPrice: req.query.minPrice,
    maxPrice: req.query.maxPrice,
    sort: req.query.sort,
    featured: req.query.featured === "1" || req.query.featured === "true",
    bestseller: req.query.bestseller === "1" || req.query.bestseller === "true",
    limit: req.query.limit
  });
  res.json({ products });
});

app.get("/api/products/:slug", (req, res) => {
  const product = db.get(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.slug = ?`,
    [req.params.slug]
  );
  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }
  const reviews = db.all("SELECT * FROM reviews WHERE product_id = ? ORDER BY id DESC", [product.id]);
  res.json({ product, reviews });
});

app.post("/api/products/:slug/reviews", (req, res) => {
  const product = db.get("SELECT id FROM products WHERE slug = ?", [req.params.slug]);
  if (!product) return res.status(404).json({ error: "Product not found." });

  const { author_name, rating, title = "", comment } = req.body || {};
  const numRating = Math.max(1, Math.min(5, Number(rating) || 5));
  if (!author_name || !comment) {
    return res.status(400).json({ error: "Name and review comment are required." });
  }

  const userId = req.session && req.session.user ? req.session.user.id : null;
  db.run(
    `INSERT INTO reviews (product_id, user_id, author_name, rating, title, comment, verified)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [product.id, userId, String(author_name).trim(), numRating, String(title).trim(), String(comment).trim(), userId ? 1 : 0]
  );

  // Recalculate product rating summary
  const stats = db.get(
    "SELECT AVG(rating) AS avg_rating, COUNT(*) AS cnt FROM reviews WHERE product_id = ?",
    [product.id]
  );
  db.run("UPDATE products SET rating = ?, review_count = ? WHERE id = ?", [
    Number((stats.avg_rating || 4.8).toFixed(1)),
    stats.cnt || 1,
    product.id
  ]);

  res.status(201).json({ ok: true });
});

// Public Blogs API
app.get("/api/blogs", (req, res) => {
  const blogs = db.all("SELECT id, title, slug, excerpt, category, author, image, image_alt, read_time, published_at FROM blogs ORDER BY published_at DESC");
  res.json({ blogs });
});

app.get("/api/blogs/:slug", (req, res) => {
  const blog = db.get("SELECT * FROM blogs WHERE slug = ?", [req.params.slug]);
  if (!blog) return res.status(404).json({ error: "Blog not found." });
  res.json({ blog });
});

// Orders API
app.post("/api/orders", (req, res) => {
  try {
    const {
      customer_name,
      customer_email,
      customer_contact,
      shipping_address,
      city,
      state,
      postal_code,
      payment_method = "COD",
      promo_code = "",
      notes = "",
      items = []
    } = req.body || {};

    if (!customer_name || !customer_email || !customer_contact || !shipping_address || !city || !state || !postal_code) {
      return res.status(400).json({ error: "Please complete all required shipping fields." });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Your shopping bag is empty." });
    }

    // Recompute totals securely from DB prices
    let subtotal = 0;
    const validatedItems = [];
    for (const item of items) {
      const qty = Math.max(1, Math.min(20, parseInt(item.quantity, 10) || 1));
      const prod = db.get("SELECT * FROM products WHERE id = ?", [Number(item.id)]);
      if (!prod) continue;
      if (prod.stock < qty) {
        return res.status(400).json({ error: `Insufficient stock for ${prod.name}. Available: ${prod.stock}.` });
      }
      const lineTotal = prod.price * qty;
      subtotal += lineTotal;
      validatedItems.push({ prod, qty, lineTotal });
    }

    if (validatedItems.length === 0) {
      return res.status(400).json({ error: "No valid products found in your bag." });
    }

    const cleanPromo = String(promo_code || "").trim().toUpperCase();
    const discount = cleanPromo === "NATURE10" || cleanPromo === "SHRAA10" ? Math.round(subtotal * 0.1) : 0;
    const shippingFee = subtotal >= 1499 ? 0 : 99;
    const total = Math.max(0, subtotal - discount + shippingFee);
    const orderNumber = `SHR-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const userId = req.session && req.session.user ? req.session.user.id : null;

    const orderRes = db.run(
      `INSERT INTO orders (
        order_number, user_id, customer_name, customer_email, customer_contact,
        shipping_address, city, state, postal_code, payment_method, promo_code,
        subtotal, shipping_fee, discount, total, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)`,
      [
        orderNumber,
        userId,
        String(customer_name).trim(),
        String(customer_email).trim().toLowerCase(),
        String(customer_contact).trim(),
        String(shipping_address).trim(),
        String(city).trim(),
        String(state).trim(),
        String(postal_code).trim(),
        String(payment_method).trim(),
        discount > 0 ? cleanPromo : "",
        subtotal,
        shippingFee,
        discount,
        total,
        String(notes).trim()
      ]
    );

    for (const vi of validatedItems) {
      db.runNoSave(
        `INSERT INTO order_items (order_id, product_id, product_name, product_slug, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [orderRes.lastInsertRowid, vi.prod.id, vi.prod.name, vi.prod.slug, vi.prod.image, vi.prod.price, vi.qty, vi.lineTotal]
      );
      db.runNoSave("UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?", [vi.qty, vi.prod.id]);
    }
    db.saveDb();

    res.status(201).json({
      order: {
        order_number: orderNumber,
        subtotal,
        shipping_fee: shippingFee,
        discount,
        total,
        status: "Pending"
      }
    });
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ error: "Could not place order. Please try again." });
  }
});

app.get("/api/orders/my", requireAuth, (req, res) => {
  const orders = db.all(
    "SELECT * FROM orders WHERE user_id = ? OR LOWER(customer_email) = LOWER(?) ORDER BY id DESC",
    [req.session.user.id, req.session.user.email]
  );
  const enriched = orders.map((o) => ({
    ...o,
    items: db.all("SELECT * FROM order_items WHERE order_id = ?", [o.id])
  }));
  res.json({ orders: enriched });
});

// Newsletter, Contact & GDPR Cookie Consent
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body || {};
  if (!email || !String(email).includes("@")) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }
  try {
    db.run("INSERT INTO newsletter_subscribers (email) VALUES (?)", [String(email).trim().toLowerCase()]);
    res.status(201).json({ message: "Welcome to the SHRAA Botanical Letter! Enjoy 10% off with code NATURE10." });
  } catch (e) {
    res.json({ message: "You're already subscribed! Use code NATURE10 for 10% off." });
  }
});

app.post("/api/contact", (req, res) => {
  const { name, email, subject = "General Inquiry", message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }
  db.run(
    "INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
    [String(name).trim(), String(email).trim(), String(subject).trim(), String(message).trim()]
  );
  res.status(201).json({ message: "Thank you for reaching out. Our botanical care team will reply within 24 hours." });
});

app.post("/api/consent", (req, res) => {
  const { consent_id = "anon", analytics = false, marketing = false } = req.body || {};
  db.run(
    "INSERT INTO cookie_consents (consent_id, necessary, analytics, marketing, user_agent) VALUES (?, 1, ?, ?, ?)",
    [String(consent_id).slice(0, 64), analytics ? 1 : 0, marketing ? 1 : 0, String(req.headers["user-agent"] || "").slice(0, 200)]
  );
  res.json({ ok: true });
});

// =========================================================
// ADMIN API (Protected by requireAdmin)
// =========================================================
app.get("/api/admin/stats", requireAdmin, (req, res) => {
  const totalRevenue = db.get("SELECT COALESCE(SUM(total), 0) AS val FROM orders WHERE status != 'Cancelled'").val;
  const totalOrders = db.get("SELECT COUNT(*) AS val FROM orders").val;
  const totalProducts = db.get("SELECT COUNT(*) AS val FROM products").val;
  const totalUsers = db.get("SELECT COUNT(*) AS val FROM users WHERE role = 'customer'").val;
  const totalBlogs = db.get("SELECT COUNT(*) AS val FROM blogs").val;
  res.json({ totalRevenue, totalOrders, totalProducts, totalUsers, totalBlogs });
});

app.get("/api/admin/orders", requireAdmin, (req, res) => {
  const orders = db.all("SELECT * FROM orders ORDER BY id DESC");
  const enriched = orders.map((o) => ({
    ...o,
    items: db.all("SELECT * FROM order_items WHERE order_id = ?", [o.id])
  }));
  res.json({ orders: enriched });
});

app.put("/api/admin/orders/:id/status", requireAdmin, (req, res) => {
  const allowed = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];
  const { status } = req.body || {};
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Invalid order status." });
  }
  db.run("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?", [status, Number(req.params.id)]);
  res.json({ ok: true });
});

app.get("/api/admin/products", requireAdmin, (req, res) => {
  const products = queryProducts({ sort: "newest" });
  const categories = db.all("SELECT * FROM categories ORDER BY display_order ASC");
  res.json({ products, categories });
});

app.post("/api/admin/products", requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.name || !b.price || !b.category_id) {
    return res.status(400).json({ error: "Name, category, and price are required." });
  }
  const slug = slugify(b.slug || b.name) + "-" + Math.floor(Math.random() * 90 + 10);
  const finalSlug = db.get("SELECT id FROM products WHERE slug = ?", [slugify(b.slug || b.name)])
    ? slug
    : slugify(b.slug || b.name);

  const result = db.run(
    `INSERT INTO products (
      category_id, name, slug, short_description, description, ingredients, benefits,
      how_to_use, skin_types, volume, price, compare_at_price, stock, image, badge,
      is_featured, is_bestseller, meta_title, meta_description, meta_keywords
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      Number(b.category_id),
      String(b.name).trim(),
      finalSlug,
      String(b.short_description || "").trim(),
      String(b.description || b.short_description || b.name).trim(),
      String(b.ingredients || "").trim(),
      String(b.benefits || "").trim(),
      String(b.how_to_use || "").trim(),
      String(b.skin_types || "All Skin Types").trim(),
      String(b.volume || "50 ml").trim(),
      Number(b.price),
      b.compare_at_price ? Number(b.compare_at_price) : null,
      Number(b.stock || 20),
      String(b.image || "/assets/images/prod-serum-1.jpg").trim(),
      String(b.badge || "").trim(),
      b.is_featured ? 1 : 0,
      b.is_bestseller ? 1 : 0,
      String(b.meta_title || `${b.name} | SHRAA Organic Skincare`).trim(),
      String(b.meta_description || b.short_description || "").trim(),
      String(b.meta_keywords || DEFAULT_KEYWORDS).trim()
    ]
  );
  res.status(201).json({ id: result.lastInsertRowid, slug: finalSlug });
});

app.put("/api/admin/products/:id", requireAdmin, (req, res) => {
  const b = req.body || {};
  const id = Number(req.params.id);
  const existing = db.get("SELECT * FROM products WHERE id = ?", [id]);
  if (!existing) return res.status(404).json({ error: "Product not found." });

  db.run(
    `UPDATE products SET
      category_id = ?, name = ?, short_description = ?, description = ?, ingredients = ?,
      skin_types = ?, volume = ?, price = ?, compare_at_price = ?, stock = ?, image = ?, badge = ?,
      is_featured = ?, is_bestseller = ?
     WHERE id = ?`,
    [
      Number(b.category_id || existing.category_id),
      String(b.name || existing.name).trim(),
      String(b.short_description ?? existing.short_description).trim(),
      String(b.description ?? existing.description).trim(),
      String(b.ingredients ?? existing.ingredients).trim(),
      String(b.skin_types ?? existing.skin_types).trim(),
      String(b.volume ?? existing.volume).trim(),
      Number(b.price ?? existing.price),
      b.compare_at_price !== undefined && b.compare_at_price !== "" ? Number(b.compare_at_price) : null,
      Number(b.stock ?? existing.stock),
      String(b.image || existing.image).trim(),
      String(b.badge ?? existing.badge).trim(),
      b.is_featured !== undefined ? (b.is_featured ? 1 : 0) : existing.is_featured,
      b.is_bestseller !== undefined ? (b.is_bestseller ? 1 : 0) : existing.is_bestseller,
      id
    ]
  );
  res.json({ ok: true });
});

app.delete("/api/admin/products/:id", requireAdmin, (req, res) => {
  db.run("DELETE FROM products WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

app.get("/api/admin/blogs", requireAdmin, (req, res) => {
  const blogs = db.all("SELECT * FROM blogs ORDER BY published_at DESC, id DESC");
  res.json({ blogs });
});

app.post("/api/admin/blogs", requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.excerpt || !b.content) {
    return res.status(400).json({ error: "Title, excerpt, and content are required." });
  }
  const baseSlug = slugify(b.slug || b.title);
  const slug = db.get("SELECT id FROM blogs WHERE slug = ?", [baseSlug]) ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
  const resIns = db.run(
    `INSERT INTO blogs (title, slug, excerpt, content, category, tags, author, image, image_alt, read_time, meta_title, meta_description, meta_keywords, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, date('now'))`,
    [
      String(b.title).trim(),
      slug,
      String(b.excerpt).trim(),
      String(b.content).trim(),
      String(b.category || "Botanical Journal").trim(),
      String(b.tags || "organic skincare,natural skincare").trim(),
      String(b.author || "Dr. Meera Kulkarni").trim(),
      String(b.image || "/assets/images/blog-ingredients.jpg").trim(),
      String(b.image_alt || b.title).trim(),
      String(b.read_time || "6 min read").trim(),
      String(b.meta_title || `${b.title} | SHRAA`).trim(),
      String(b.meta_description || b.excerpt).trim(),
      String(b.meta_keywords || "organic skincare, natural skincare").trim()
    ]
  );
  res.status(201).json({ id: resIns.lastInsertRowid, slug });
});

app.delete("/api/admin/blogs/:id", requireAdmin, (req, res) => {
  db.run("DELETE FROM blogs WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

app.get("/api/admin/users", requireAdmin, (req, res) => {
  const users = db.all("SELECT id, name, email, contact, address, role, created_at FROM users ORDER BY id DESC");
  res.json({ users });
});

app.get("/api/admin/messages", requireAdmin, (req, res) => {
  const messages = db.all("SELECT * FROM contact_messages ORDER BY id DESC");
  const subscribers = db.all("SELECT * FROM newsletter_subscribers ORDER BY id DESC");
  res.json({ messages, subscribers });
});

// 404 Handler
function render404(baseUrl) {
  const seoHead = buildSeoHead({
    title: "Page Not Found | SHRAA Organic Skincare",
    robots: "noindex, follow",
    canonicalPath: "/404",
    baseUrl
  });
  return renderDocument({
    seoHead,
    bodyContent: `
      <section class="texture-ivory py-24 text-center px-4">
        <p class="font-devanagari text-4xl text-gold-deep">श्रा</p>
        <h1 class="mt-3 font-serif text-7xl font-semibold text-forest">404</h1>
        <p class="mt-3 font-serif text-3xl text-forest">This botanical path could not be found.</p>
        <p class="mt-2 text-sm text-moss">Let us guide you gently back to our garden of organic formulations.</p>
        <div class="mt-8 flex justify-center gap-3">
          <a href="/" class="btn-primary">Return Home</a>
          <a href="/shop" class="btn-outline">Explore Shop</a>
        </div>
      </section>`,
    activePath: ""
  });
}

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "API route not found." });
  }
  res.status(404).send(render404(getBaseUrl(req)));
});

// Start Server
async function start() {
  await db.initDb();
  seedDatabase();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SHRAA Organic Skincare running at http://localhost:${PORT}`);
    console.log(`Database file: ${db.DB_PATH}`);
  });
}

start().catch((err) => {
  console.error("Failed to start SHRAA server:", err);
  process.exit(1);
});
