const LEGAL_PAGES = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    subtitle: "Transparent guidelines governing your use of the SHRAA organic skincare storefront.",
    metaTitle: "Terms & Conditions | SHRAA Organic & Botanical Skincare",
    metaDescription: "Read SHRAA's Terms and Conditions covering orders, pricing, organic product usage, shipping, returns, and intellectual property.",
    updatedAt: "December 2026",
    contentHtml: `
      <h2>1. Introduction &amp; Acceptance</h2>
      <p>Welcome to <strong>SHRAA</strong> (“Rooted in Nature.”). By accessing or placing an order on this website, you agree to be bound by these Terms &amp; Conditions, along with our <a href="/privacy-policy">Privacy Policy</a> and <a href="/cookie-policy">Cookie Policy</a>.</p>

      <h2>2. Botanical Product Information</h2>
      <p>Our formulations are handcrafted in small batches using natural and certified organic botanicals. Slight variations in colour, texture, or aroma between harvests are natural hallmarks of pure plant ingredients and do not affect efficacy. Because every skin profile is unique, we recommend performing a 24-hour patch test prior to full use.</p>

      <h2>3. Accounts, Orders &amp; Pricing</h2>
      <ul>
        <li>All prices are listed in Indian Rupees (INR) inclusive of applicable taxes.</li>
        <li>Orders placed through our checkout are subject to stock availability and verification.</li>
        <li>You are responsible for maintaining the confidentiality of your account password, which we store securely using bcrypt hashing.</li>
      </ul>

      <h2>4. Shipping &amp; Returns</h2>
      <p>Complimentary shipping applies to qualifying orders above ₹1,499. Unopened, unused products in original glass packaging may be requested for return within 7 days of delivery by contacting <a href="mailto:care@shraa.in">care@shraa.in</a>.</p>

      <h2>5. Intellectual Property</h2>
      <p>The SHRAA Sanskrit-inspired wordmark, botanical emblem, product descriptions, photography, and original editorial journal articles are the intellectual property of SHRAA Botanical Skincare and may not be reproduced without written permission.</p>

      <h2>6. Limitation of Liability</h2>
      <p>SHRAA products are cosmetic skincare preparations intended for external use and are not meant to diagnose, treat, cure, or prevent medical conditions. Consult a qualified dermatologist if you have severe allergies or skin conditions.</p>

      <h2>7. Governing Law</h2>
      <p>These terms are governed by the laws of India, with jurisdiction vested in the courts of Pune, Maharashtra.</p>
    `
  },
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "How SHRAA collects, safeguards, and respects your personal information.",
    metaTitle: "Privacy Policy | SHRAA Organic & Botanical Skincare",
    metaDescription: "Learn how SHRAA collects, protects, hashes, and processes your personal data in compliance with GDPR and privacy best practices.",
    updatedAt: "December 2026",
    contentHtml: `
      <h2>1. Our Commitment to Your Privacy</h2>
      <p>At <strong>SHRAA</strong>, transparency extends from our botanical ingredient labels to the way we handle your data. This Privacy Policy explains what information we collect, why we collect it, and how you control it.</p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>Account Details:</strong> Full name, email address, contact number, delivery address, and a securely bcrypt-hashed password (we never store plaintext passwords).</li>
        <li><strong>Order Information:</strong> Shipping address, ordered items, payment method preference, order totals, and optional gift notes.</li>
        <li><strong>Communication Data:</strong> Messages submitted via our contact form or newsletter email subscription.</li>
        <li><strong>Consent Logs:</strong> Cookie preference choices recorded strictly to demonstrate compliance.</li>
      </ul>

      <h2>3. How We Use Your Data</h2>
      <p>We use your personal information solely to fulfil and deliver orders, provide skincare support, maintain your order history, send seasonal newsletters (only with your opt-in), and safeguard the platform against misuse.</p>

      <h2>4. Security Measures</h2>
      <p>All user passwords are protected with industry-standard <strong>bcrypt</strong> adaptive hashing. Session cookies use HTTP-only and SameSite protections, and database access is strictly parameterised to prevent injection attacks.</p>

      <h2>5. Data Sharing</h2>
      <p>We never sell, rent, or trade your personal information. Data is shared only with essential service partners (such as courier logistics) required to complete your order.</p>

      <h2>6. Your Rights &amp; Contact</h2>
      <p>You may request access, correction, portability, or deletion of your personal data at any time by writing to our Data Protection Officer at <a href="mailto:privacy@shraa.in">privacy@shraa.in</a>. See our <a href="/gdpr-compliance">GDPR Compliance page</a> for full details.</p>
    `
  },
  "cookie-policy": {
    title: "Cookie Policy",
    subtitle: "Clear details on the essential and optional cookies used on SHRAA.",
    metaTitle: "Cookie Policy | SHRAA Organic & Botanical Skincare",
    metaDescription: "Understand how SHRAA uses necessary, analytics, and personalisation cookies and how to manage your consent preferences anytime.",
    updatedAt: "December 2026",
    contentHtml: `
      <h2>1. What Are Cookies?</h2>
      <p>Cookies are tiny text files stored in your browser when you visit a website. They help keep your shopping bag intact, maintain secure login sessions, and remember your privacy choices.</p>

      <h2>2. Types of Cookies We Use</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Purpose</th><th>Duration</th><th>Control</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Strictly Necessary</strong></td><td>Session authentication, shopping cart storage (localStorage), CSRF &amp; cookie consent state.</td><td>Session / 12 months</td><td>Always Active</td></tr>
          <tr><td><strong>Analytics &amp; Performance</strong></td><td>Anonymised insights into popular botanical categories and journal reads.</td><td>Up to 12 months</td><td>Opt-in</td></tr>
          <tr><td><strong>Personalisation &amp; Marketing</strong></td><td>Tailored seasonal offers and skin-type recommendations.</td><td>Up to 12 months</td><td>Opt-in</td></tr>
        </tbody>
      </table>

      <h2>3. Managing Your Cookie Preferences</h2>
      <p>You can accept all cookies, restrict usage to strictly necessary cookies, or customise individual categories anytime via the <strong>“Manage Cookie Preferences”</strong> button in our website footer or inside your browser settings.</p>
    `
  },
  "gdpr-compliance": {
    title: "GDPR Compliance Information",
    subtitle: "Your rights under the General Data Protection Regulation (EU/UK GDPR) and global privacy standards.",
    metaTitle: "GDPR Compliance | SHRAA Organic & Botanical Skincare",
    metaDescription: "Read SHRAA's GDPR compliance commitments including lawful bases, data minimisation, consent logs, and data subject rights.",
    updatedAt: "December 2026",
    contentHtml: `
      <h2>1. Lawful Basis for Processing</h2>
      <p>SHRAA processes personal data strictly under lawful bases outlined in Article 6 of the GDPR: <strong>Contractual Necessity</strong> (fulfilling your orders), <strong>Consent</strong> (optional cookies and newsletters), <strong>Legitimate Interests</strong> (site security and fraud prevention), and <strong>Legal Obligations</strong> (accounting/tax records).</p>

      <h2>2. Your Eight GDPR Data Rights</h2>
      <ol>
        <li><strong>Right to Be Informed:</strong> Clear disclosures on how we collect and process data.</li>
        <li><strong>Right of Access:</strong> Request a copy of the personal data we hold about you.</li>
        <li><strong>Right to Rectification:</strong> Update inaccurate contact or address details directly in <a href="/account">My Account</a>.</li>
        <li><strong>Right to Erasure (“Right to be Forgotten”):</strong> Request permanent deletion of your account and non-statutory records.</li>
        <li><strong>Right to Restrict Processing:</strong> Pause certain processing activities upon request.</li>
        <li><strong>Right to Data Portability:</strong> Receive your account and order history in a structured machine-readable format.</li>
        <li><strong>Right to Object:</strong> Withdraw from direct marketing or analytics at any time.</li>
        <li><strong>Rights Related to Automated Decisions:</strong> SHRAA does not make legally binding automated decisions about customers.</li>
      </ol>

      <h2>3. Consent Audit Logging &amp; Retention</h2>
      <p>When you save preferences via our Cookie Consent Banner, SHRAA stores a minimal, non-identifying consent receipt (timestamp, category flags, and anonymised consent ID) in our SQLite database to demonstrate compliance while minimising personal data collection.</p>

      <h2>4. Exercising Your Rights</h2>
      <p>Email our Data Protection Officer at <a href="mailto:privacy@shraa.in">privacy@shraa.in</a> with the subject line “GDPR Request.” We respond promptly and within 30 calendar days.</p>
    `
  }
};

module.exports = { LEGAL_PAGES };
