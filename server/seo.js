const SITE_NAME = "SHRAA";
const SITE_TAGLINE = "Rooted in Nature.";
const DEFAULT_KEYWORDS =
  "organic skincare, natural skincare, botanical skincare, herbal skincare, organic beauty products, ayurvedic skincare, cruelty free skincare, sustainable skincare, SHRAA skincare, clean beauty India";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getBaseUrl(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, "");
  }
  const proto = (req.headers["x-forwarded-proto"] || req.protocol || "http").split(",")[0].trim();
  const host = req.headers["x-forwarded-host"] || req.get("host") || "localhost:3000";
  return `${proto}://${host}`;
}

function buildSeoHead({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = "/",
  ogImage = "/assets/images/hero-botanical.jpg",
  ogType = "website",
  robots = "index, follow",
  structuredData = [],
  baseUrl
}) {
  const fullTitle = title
    ? (title.includes("SHRAA") ? title : `${title} | SHRAA — Organic & Botanical Skincare`)
    : "SHRAA — Rooted in Nature | Organic & Botanical Skincare";
  const cleanDesc =
    description ||
    "Discover SHRAA — luxury organic, natural, and botanical skincare rooted in Ayurvedic wisdom. Shop sulfate-free face washes, Kumkumadi saffron serums, herbal soaps, moisturisers & gift sets.";
  const canonicalUrl = `${baseUrl}${canonicalPath.startsWith("/") ? canonicalPath : "/" + canonicalPath}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SHRAA",
    alternateName: "SHRAA Organic & Botanical Skincare",
    slogan: SITE_TAGLINE,
    url: baseUrl,
    logo: `${baseUrl}/assets/shraa-logo.svg`,
    description:
      "Premium organic, natural, and botanical skincare crafted with ethically sourced Ayurvedic herbs, cold-pressed oils, and sustainable glass packaging.",
    sameAs: [
      "https://www.instagram.com/shraa.botanicals",
      "https://www.pinterest.com/shraabotanicals"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-98200-12345",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: baseUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const schemas = [orgSchema, websiteSchema, ...(Array.isArray(structuredData) ? structuredData : [structuredData])];
  const jsonLdTags = schemas
    .filter(Boolean)
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`
    )
    .join("\n  ");

  return `
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(cleanDesc)}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="author" content="SHRAA Botanical Skincare">
  <meta name="robots" content="${escapeHtml(robots)}">
  <meta name="googlebot" content="${escapeHtml(robots)}">
  <meta name="bingbot" content="${escapeHtml(robots)}">
  <meta name="theme-color" content="#1B3B2B">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:site_name" content="SHRAA — Rooted in Nature">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(cleanDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(fullOgImage)}">
  <meta property="og:locale" content="en_IN">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(cleanDesc)}">
  <meta name="twitter:image" content="${escapeHtml(fullOgImage)}">

  ${jsonLdTags}
`;
}

function buildBreadcrumbSchema(items, baseUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`
    }))
  };
}

function buildProductSchema(product, baseUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.short_description || product.description,
    image: [product.image.startsWith("http") ? product.image : `${baseUrl}${product.image}`],
    sku: `SHR-${String(product.id).padStart(4, "0")}`,
    brand: {
      "@type": "Brand",
      name: "SHRAA"
    },
    category: product.category_name || "Organic Skincare",
    offers: {
      "@type": "Offer",
      url: `${baseUrl}/product/${product.slug}`,
      priceCurrency: "INR",
      price: Number(product.price).toFixed(2),
      availability:
        Number(product.stock) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "SHRAA"
      }
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(product.rating || 4.8),
      reviewCount: String(Math.max(1, product.review_count || 1))
    }
  };
}

function buildBlogSchema(blog, baseUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image.startsWith("http") ? blog.image : `${baseUrl}${blog.image}`,
    author: {
      "@type": "Person",
      name: blog.author || "Dr. Meera Kulkarni"
    },
    publisher: {
      "@type": "Organization",
      name: "SHRAA",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/assets/shraa-logo.svg`
      }
    },
    datePublished: blog.published_at,
    dateModified: blog.published_at,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${blog.slug}`
    },
    keywords: blog.meta_keywords || blog.tags
  };
}

function buildFaqSchema(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  };
}

module.exports = {
  escapeHtml,
  getBaseUrl,
  buildSeoHead,
  buildBreadcrumbSchema,
  buildProductSchema,
  buildBlogSchema,
  buildFaqSchema,
  DEFAULT_KEYWORDS
};
