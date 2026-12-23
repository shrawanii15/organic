const bcrypt = require("bcryptjs");
const db = require("./db");
const { CATEGORIES, PRODUCTS, BLOGS, INITIAL_REVIEWS } = require("./seed-data");

function seedDatabase() {
  // 1. Seed default Admin account (admin@gmail.com / admin@123)
  const adminEmail = "admin@gmail.com";
  const existingAdmin = db.get("SELECT id FROM users WHERE email = ?", [adminEmail]);
  if (!existingAdmin) {
    const adminHash = bcrypt.hashSync("admin@123", 10);
    db.runNoSave(
      `INSERT INTO users (name, email, contact, address, password_hash, role)
       VALUES (?, ?, ?, ?, ?, 'admin')`,
      [
        "SHRAA Administrator",
        adminEmail,
        "+91 98200 12345",
        "SHRAA Botanical House, Koregaon Park, Pune, Maharashtra 411001",
        adminHash
      ]
    );
  }

  // 2. Seed a demo customer account for quick storefront testing
  const demoCustomerEmail = "priya@shraa.in";
  const existingCustomer = db.get("SELECT id FROM users WHERE email = ?", [demoCustomerEmail]);
  if (!existingCustomer) {
    const custHash = bcrypt.hashSync("Nature@123", 10);
    db.runNoSave(
      `INSERT INTO users (name, email, contact, address, password_hash, role)
       VALUES (?, ?, ?, ?, ?, 'customer')`,
      [
        "Priya Kulkarni",
        demoCustomerEmail,
        "+91 98765 43210",
        "14 Banyan Court, Bandra West, Mumbai, Maharashtra 400050",
        custHash
      ]
    );
  }

  // 3. Seed Categories (idempotent by slug)
  const categoryMap = {};
  for (const cat of CATEGORIES) {
    const existing = db.get("SELECT id FROM categories WHERE slug = ?", [cat.slug]);
    if (!existing) {
      const res = db.runNoSave(
        `INSERT INTO categories (name, slug, description, image, display_order)
         VALUES (?, ?, ?, ?, ?)`,
        [cat.name, cat.slug, cat.description, cat.image, cat.display_order]
      );
      categoryMap[cat.slug] = res.lastInsertRowid;
    } else {
      categoryMap[cat.slug] = existing.id;
    }
  }

  // 4. Seed Products (idempotent by slug)
  const productMap = {};
  for (const p of PRODUCTS) {
    const categoryId = categoryMap[p.categorySlug];
    if (!categoryId) continue;
    const existing = db.get("SELECT id FROM products WHERE slug = ?", [p.slug]);
    if (!existing) {
      const res = db.runNoSave(
        `INSERT INTO products (
          category_id, name, slug, short_description, description, ingredients,
          benefits, how_to_use, skin_types, volume, price, compare_at_price,
          stock, image, gallery, badge, is_featured, is_bestseller, rating,
          review_count, meta_title, meta_description, meta_keywords
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          categoryId,
          p.name,
          p.slug,
          p.short_description,
          p.description,
          p.ingredients,
          p.benefits,
          p.how_to_use,
          p.skin_types,
          p.volume,
          p.price,
          p.compare_at_price || null,
          p.stock,
          p.image,
          JSON.stringify([p.image]),
          p.badge || "",
          p.is_featured || 0,
          p.is_bestseller || 0,
          p.rating || 4.8,
          p.review_count || 0,
          p.meta_title || "",
          p.meta_description || "",
          p.meta_keywords || ""
        ]
      );
      productMap[p.slug] = res.lastInsertRowid;
    } else {
      productMap[p.slug] = existing.id;
    }
  }

  // 5. Seed Reviews only when reviews table is empty
  const reviewCount = db.get("SELECT COUNT(*) AS cnt FROM reviews");
  if (!reviewCount || reviewCount.cnt === 0) {
    for (const r of INITIAL_REVIEWS) {
      const prodId = productMap[r.productSlug];
      if (!prodId) continue;
      db.runNoSave(
        `INSERT INTO reviews (product_id, author_name, rating, title, comment, verified)
         VALUES (?, ?, ?, ?, ?, 1)`,
        [prodId, r.author_name, r.rating, r.title, r.comment]
      );
    }
  }

  // 6. Seed 5 SEO-optimized Blogs (idempotent by slug)
  for (const b of BLOGS) {
    const existing = db.get("SELECT id FROM blogs WHERE slug = ?", [b.slug]);
    if (!existing) {
      db.runNoSave(
        `INSERT INTO blogs (
          title, slug, excerpt, content, category, tags, author, author_role,
          image, image_alt, read_time, meta_title, meta_description, meta_keywords,
          faqs, published_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          b.title,
          b.slug,
          b.excerpt,
          b.content,
          b.category,
          b.tags,
          b.author,
          b.author_role,
          b.image,
          b.image_alt,
          b.read_time,
          b.meta_title,
          b.meta_description,
          b.meta_keywords,
          b.faqs || "[]",
          b.published_at
        ]
      );
    }
  }

  // 7. Seed one sample order so Admin Dashboard looks lively right away
  const orderCount = db.get("SELECT COUNT(*) AS cnt FROM orders");
  if (!orderCount || orderCount.cnt === 0) {
    const customer = db.get("SELECT id FROM users WHERE email = ?", [demoCustomerEmail]);
    const prod = db.get("SELECT id, name, slug, image, price FROM products WHERE slug = ?", [
      "kumkumadi-saffron-radiance-elixir"
    ]);
    const prod2 = db.get("SELECT id, name, slug, image, price FROM products WHERE slug = ?", [
      "rose-vetiver-hydrosol-face-mist"
    ]);
    if (customer && prod && prod2) {
      const subtotal = prod.price + prod2.price;
      const orderRes = db.runNoSave(
        `INSERT INTO orders (
          order_number, user_id, customer_name, customer_email, customer_contact,
          shipping_address, city, state, postal_code, payment_method, subtotal,
          shipping_fee, discount, total, status, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          "SHR-2026-1001",
          customer.id,
          "Priya Kulkarni",
          demoCustomerEmail,
          "+91 98765 43210",
          "14 Banyan Court, Bandra West",
          "Mumbai",
          "Maharashtra",
          "400050",
          "UPI",
          subtotal,
          0,
          0,
          subtotal,
          "Confirmed",
          "Please include a lavender gift note."
        ]
      );
      db.runNoSave(
        `INSERT INTO order_items (order_id, product_id, product_name, product_slug, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, 1, ?)`,
        [orderRes.lastInsertRowid, prod.id, prod.name, prod.slug, prod.image, prod.price, prod.price]
      );
      db.runNoSave(
        `INSERT INTO order_items (order_id, product_id, product_name, product_slug, product_image, unit_price, quantity, line_total)
         VALUES (?, ?, ?, ?, ?, ?, 1, ?)`,
        [orderRes.lastInsertRowid, prod2.id, prod2.name, prod2.slug, prod2.image, prod2.price, prod2.price]
      );
    }
  }

  db.saveDb();
}

module.exports = { seedDatabase };
