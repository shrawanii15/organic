const CATEGORIES = [
  {
    name: "Natural Face Wash",
    slug: "natural-face-wash",
    description:
      "Gentle sulfate-free botanical cleansers crafted with neem, tulsi, aloe vera, and rosewater to purify without stripping your skin barrier.",
    image: "/assets/images/cat-face-wash.jpg",
    display_order: 1
  },
  {
    name: "Organic Moisturisers",
    slug: "organic-moisturisers",
    description:
      "Cloud-soft organic creams and whipped botanical lotions enriched with cold-pressed shea, saffron, almond, and damask rose.",
    image: "/assets/images/cat-moisturiser.jpg",
    display_order: 2
  },
  {
    name: "Face Serums & Oils",
    slug: "face-serums-and-oils",
    description:
      "Potent cold-pressed facial elixirs and active botanical serums featuring Kumkumadi saffron, bakuchiol, and wild rosehip.",
    image: "/assets/images/cat-serum.jpg",
    display_order: 3
  },
  {
    name: "Natural Soaps",
    slug: "natural-soaps",
    description:
      "Hand-poured cold-process bathing bars cured for six weeks with raw clays, sandalwood, turmeric, goat-free plant milks, and essential oils.",
    image: "/assets/images/cat-soaps.jpg",
    display_order: 4
  },
  {
    name: "Body Care Products",
    slug: "body-care-products",
    description:
      "Restorative body oils, whipped butters, and botanical polishes designed to turn daily bathing into a serene grounding ritual.",
    image: "/assets/images/cat-body-care.jpg",
    display_order: 5
  },
  {
    name: "Herbal Skincare Products",
    slug: "herbal-skincare-products",
    description:
      "Time-honoured Ayurvedic ubtans, purifying clay masks, and hydrosol mists distilled from farm-grown Indian herbs and flowers.",
    image: "/assets/images/cat-herbal.jpg",
    display_order: 6
  },
  {
    name: "Skincare Gift Sets",
    slug: "skincare-gift-sets",
    description:
      "Thoughtfully curated luxury botanical gift boxes wrapped in forest green linen and muted gold ribbon for every mindful celebration.",
    image: "/assets/images/cat-gift-sets.jpg",
    display_order: 7
  }
];

const PRODUCTS = [
  // 1. Natural Face Wash
  {
    categorySlug: "natural-face-wash",
    name: "Neem & Tulsi Purifying Gel Wash",
    slug: "neem-tulsi-purifying-gel-wash",
    short_description: "A cooling, pH-balanced herbal cleanser that lifts impurities while calming blemishes and redness.",
    description:
      "Formulated without sulfates, parabens, or synthetic fragrance, our Neem & Tulsi Purifying Gel Wash blends cold-pressed neem leaf hydrosol with sacred tulsi (holy basil) and organic aloe vera juice. It dissolves daily grime, sunscreen, and excess sebum while preserving the skin's delicate acid mantle — leaving your complexion calm, fresh, and quietly luminous.",
    ingredients:
      "Aqua, Aloe Barbadensis (Aloe Vera) Leaf Juice*, Azadirachta Indica (Neem) Leaf Extract*, Ocimum Tenuiflorum (Tulsi) Extract*, Coco-Glucoside (Coconut Derived), Glycerin (Plant Derived), Melaleuca Alternifolia (Tea Tree) Oil*, Citrus Limon Peel Oil*, Sodium Gluconate, Citric Acid, Potassium Sorbate. (*Certified Organic)",
    benefits:
      "Gently clears congested pores without tightness|Helps calm active breakouts & excess oil|Restores balanced skin microbiome & pH 5.5|Zero SLS, SLES, parabens, or mineral oils",
    how_to_use:
      "Massage 1–2 pumps onto damp face and neck in gentle upward circles for 45 seconds. Rinse thoroughly with lukewarm water and pat dry with a soft cotton towel. Use morning and evening.",
    skin_types: "Oily, Combination, Acne-Prone",
    volume: "150 ml / 5.07 fl oz",
    price: 749,
    compare_at_price: 899,
    stock: 42,
    image: "/assets/images/prod-face-wash-1.jpg",
    badge: "Bestseller",
    is_featured: 1,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 148,
    meta_title: "Neem & Tulsi Purifying Natural Face Wash | SHRAA Organic Skincare",
    meta_description:
      "Shop SHRAA Neem & Tulsi Purifying Gel Wash — a sulfate-free natural face wash with organic aloe vera for oily, combination & acne-prone skin.",
    meta_keywords:
      "natural face wash, neem tulsi face wash, organic cleanser, sulfate free face wash, botanical skincare india"
  },
  {
    categorySlug: "natural-face-wash",
    name: "Rosewater & Honey Cream Cleanser",
    slug: "rosewater-honey-cream-cleanser",
    short_description: "A velvety non-foaming milk cleanser infused with Kannauj damask rose and raw wildflower humectants.",
    description:
      "Designed for dry, mature, and sensitive complexions, this silk-textured botanical cleanser sweeps away makeup and daily dust without disturbing vital lipids. Steam-distilled damask rose hydrosol soothes irritation while cold-pressed sweet almond oil and plant-derived oat amino acids leave skin supple, dewy, and deeply comforted.",
    ingredients:
      "Rosa Damascena (Damask Rose) Flower Water*, Prunus Amygdalus Dulcis (Sweet Almond) Oil*, Glycerin, Cetearyl Olivate, Sorbitan Olivate, Avena Sativa (Oat) Kernel Extract*, Glycyrrhiza Glabra (Licorice) Root Extract*, Tocopherol (Vitamin E), Benzyl Alcohol, Salicylic Acid (Botanical). (*Certified Organic)",
    benefits:
      "Leaves dry skin cushioned and never stripped|Calms visible redness and sensitivity|Removes mineral sunscreen effortlessly|Delicately scented with pure damask rose",
    how_to_use:
      "Warm a coin-sized amount between palms and massage onto dry or slightly damp skin. Emulsify with warm water and rinse clean, or wipe gently with a damp muslin cloth.",
    skin_types: "Dry, Sensitive, Normal",
    volume: "120 ml / 4.05 fl oz",
    price: 899,
    compare_at_price: 1050,
    stock: 30,
    image: "/assets/images/prod-face-wash-2.jpg",
    badge: "Gentle",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.8,
    review_count: 84,
    meta_title: "Rosewater & Oat Cream Cleanser | Organic Face Wash — SHRAA",
    meta_description:
      "A soothing non-stripping cream cleanser with organic damask rosewater and sweet almond oil for dry and sensitive skin.",
    meta_keywords:
      "organic cream cleanser, rosewater face wash, gentle natural cleanser, dry skin organic face wash"
  },
  {
    categorySlug: "natural-face-wash",
    name: "Vetiver & Saffron Radiance Cleanser",
    slug: "vetiver-saffron-radiance-cleanser",
    short_description: "An aromatic earthy gel wash that revives dull skin with cooling khus root and Kashmiri saffron.",
    description:
      "Inspired by dusk cooling rituals, our Vetiver & Saffron Radiance Cleanser pairs grounding steam-distilled vetiver (khus) root water with antioxidant-rich saffron infusion and papaya fruit enzymes. It gently polishes away dull surface cells to reveal a noticeably brighter, rested complexion.",
    ingredients:
      "Vetiveria Zizanioides (Vetiver) Root Water*, Crocus Sativus (Saffron) Stigma Extract*, Carica Papaya Fruit Extract, Aloe Barbadensis Leaf Juice*, Decyl Glucoside, Xanthan Gum, Santalum Album (Sandalwood) Oil, Citric Acid. (*Certified Organic)",
    benefits:
      "Brightens tired, uneven skin tone|Cooling earthy aroma calms the senses|Mild plant enzyme surface refinement|100% biodegradable plant surfactants",
    how_to_use:
      "Lather gently between wet hands, smooth across face and neck, leave for 15 seconds for enzymatic glow, then rinse with cool water.",
    skin_types: "All Skin Types, Dull Skin",
    volume: "150 ml / 5.07 fl oz",
    price: 949,
    compare_at_price: 1120,
    stock: 27,
    image: "/assets/images/prod-face-wash-3.jpg",
    badge: "New",
    is_featured: 1,
    is_bestseller: 0,
    rating: 4.9,
    review_count: 61,
    meta_title: "Vetiver & Saffron Radiance Face Wash | Herbal Skincare — SHRAA",
    meta_description:
      "Revive dull skin naturally with SHRAA Vetiver & Saffron Radiance Cleanser featuring cooling khus root and Kashmiri saffron.",
    meta_keywords:
      "saffron face wash, vetiver cleanser, herbal brightening wash, organic beauty products"
  },

  // 2. Organic Moisturisers
  {
    categorySlug: "organic-moisturisers",
    name: "Saffron & Almond Barrier Cream",
    slug: "saffron-almond-barrier-cream",
    short_description: "A richly whipped daily organic moisturiser that restores deep hydration and a soft golden glow.",
    description:
      "Our signature moisturiser marries raw cold-pressed Kashmiri sweet almond oil with slow-infused saffron strands, unrefined shea butter, and botanical squalane. Designed to melt effortlessly upon contact, it cushions parched skin, fortifies the moisture barrier, and lends a quiet, lit-from-within radiance that wears seamlessly beneath mineral sunscreen.",
    ingredients:
      "Aqua, Rosa Damascena Flower Water*, Prunus Amygdalus Dulcis (Sweet Almond) Oil*, Butyrospermum Parkii (Shea) Butter*, Olive Squalane, Crocus Sativus (Saffron) Extract*, Glyceryl Stearate, Centella Asiatica (Gotu Kola) Extract*, Tocopherol, Sodium Hyaluronate (Plant Fermented). (*Certified Organic)",
    benefits:
      "24-hour moisture lock without heaviness|Visibly softens fine dehydration lines|Supports collagen via Gotu Kola & Saffron|Clean, silicone-free satin finish",
    how_to_use:
      "Apply a pearl-sized amount over cleansed skin and serum morning and night. Press gently into cheeks, forehead, and neck.",
    skin_types: "Dry, Normal, Mature",
    volume: "50 g / 1.76 oz",
    price: 1499,
    compare_at_price: 1799,
    stock: 35,
    image: "/assets/images/prod-moisturiser-1.jpg",
    badge: "Bestseller",
    is_featured: 1,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 192,
    meta_title: "Saffron & Almond Organic Moisturiser Cream | SHRAA Skincare",
    meta_description:
      "Deeply nourish your skin with SHRAA Saffron & Almond Barrier Cream — a whipped organic moisturiser with squalane and gotu kola.",
    meta_keywords:
      "organic moisturiser, saffron cream, almond face cream, natural barrier cream, botanical moisturiser"
  },
  {
    categorySlug: "organic-moisturisers",
    name: "Aloe & Cucumber Hydra-Gel Cream",
    slug: "aloe-cucumber-hydra-gel-cream",
    short_description: "A feather-light cooling gel moisturiser for humid days, oily complexions, and thirsty skin.",
    description:
      "Quench dehydrated skin with zero shine. Powered by organic cold-pressed cucumber juice, soothing centella asiatica, wild aloe vera, and multi-weight vegan hyaluronic acid, this translucent gel-cream bursts into refreshing hydration on contact while keeping T-zones effortlessly matte.",
    ingredients:
      "Aloe Barbadensis Leaf Juice*, Cucumis Sativus (Cucumber) Fruit Extract*, Centella Asiatica Extract*, Camellia Sinensis (Green Tea) Leaf Extract*, Niacinamide (Botanical Grade), Sodium Hyaluronate, Jojoba Esters, Panthenol, Xanthan Gum. (*Certified Organic)",
    benefits:
      "Weightless oil-free bounce & hydration|Instantly cools sun-stressed skin|Balances shine without clogging pores|Ideal primer under daytime SPF",
    how_to_use:
      "Smooth generously across face and neck after cleansing and misting. Store in a cool place for an extra refreshing morning ritual.",
    skin_types: "Oily, Combination, Sensitive",
    volume: "50 g / 1.76 oz",
    price: 1099,
    compare_at_price: 1299,
    stock: 40,
    image: "/assets/images/prod-moisturiser-2.jpg",
    badge: "Oil-Free",
    is_featured: 0,
    is_bestseller: 1,
    rating: 4.8,
    review_count: 117,
    meta_title: "Aloe & Cucumber Hydra-Gel Organic Moisturiser | SHRAA",
    meta_description:
      "Lightweight organic gel moisturiser with aloe vera, cucumber and green tea for oily and combination skin.",
    meta_keywords:
      "organic gel moisturiser, aloe vera face cream, oily skin natural moisturizer, botanical hydration"
  },
  {
    categorySlug: "organic-moisturisers",
    name: "Ashwagandha & Shea Night Balm",
    slug: "ashwagandha-shea-night-balm",
    short_description: "A restorative overnight botanical cocoon rich in adaptogenic ashwagandha and wild mango butter.",
    description:
      "Formulated to work alongside your skin's nocturnal repair rhythm, this lush night balm combines stress-buffering ashwagandha root extract with mango seed butter, sea buckthorn oil, and calming blue chamomile. Wake to plumper, visibly rested, velvety-soft skin.",
    ingredients:
      "Mangifera Indica (Mango) Seed Butter*, Butyrospermum Parkii (Shea) Butter*, Withania Somnifera (Ashwagandha) Root Extract*, Hippophae Rhamnoides (Sea Buckthorn) Oil*, Simmondsia Chinensis (Jojoba) Seed Oil*, Matricaria Recutita (Chamomile) Oil*, Tocopherol. (*Certified Organic)",
    benefits:
      "Seals in overnight serums & hydration|Helps calm environmental stress markers|Rich in natural omega 3, 6, 7 & 9|Free from synthetic waxes & petrolatum",
    how_to_use:
      "Warm a pea-sized scoop between fingertips until translucent, then press softly over your evening facial oil as the final step before sleep.",
    skin_types: "Dry, Very Dry, Mature",
    volume: "45 g / 1.58 oz",
    price: 1649,
    compare_at_price: 1899,
    stock: 22,
    image: "/assets/images/prod-moisturiser-3.jpg",
    badge: "Night Ritual",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.9,
    review_count: 76,
    meta_title: "Ashwagandha & Shea Organic Night Balm | SHRAA Botanicals",
    meta_description:
      "Restore your skin overnight with SHRAA Ashwagandha & Shea Night Balm — adaptogenic herbal skincare for deep repair.",
    meta_keywords:
      "organic night cream, ashwagandha skincare, herbal night balm, natural anti aging cream"
  },

  // 3. Face Serums & Oils
  {
    categorySlug: "face-serums-and-oils",
    name: "Kumkumadi Saffron Radiance Elixir",
    slug: "kumkumadi-saffron-radiance-elixir",
    short_description: "Our crown-jewel classical Ayurvedic tailam infused with 16 precious botanicals and saffron.",
    description:
      "Crafted over 21 days via slow brass-vessel decoction (Taila Paka Vidhi), our Kumkumadi Saffron Radiance Elixir honours a classical Sanskrit recipe treasured for luminous, even-toned skin. Pure Pampore saffron, red sandalwood, manjistha, licorice, and lotus stamens suspend in silky cold-pressed sesame and almond oils.",
    ingredients:
      "Sesamum Indicum (Sesame) Seed Oil*, Prunus Amygdalus Dulcis Oil*, Crocus Sativus (Kashmiri Saffron)*, Pterocarpus Santalinus (Red Sandalwood), Rubia Cordifolia (Manjistha), Glycyrrhiza Glabra (Licorice), Nelumbo Nucifera (Lotus) Stamen, Vetiveria Zizanioides, Dashamoola Botanical Infusion, Tocopherol. (*Certified Organic)",
    benefits:
      "Promotes unmistakable natural radiance|Helps fade post-blemish marks & dullness|Smooths rough texture & boosts elasticity|Authentic 21-day slow herbal infusion",
    how_to_use:
      "Press 3–4 golden drops onto damp face and neck after misting in the evening. Gently sweep upward using fingertips or a jade gua sha tool.",
    skin_types: "All Skin Types, Dull, Mature",
    volume: "30 ml / 1.0 fl oz",
    price: 2199,
    compare_at_price: 2699,
    stock: 28,
    image: "/assets/images/prod-serum-1.jpg",
    badge: "Iconic",
    is_featured: 1,
    is_bestseller: 1,
    rating: 5.0,
    review_count: 264,
    meta_title: "Kumkumadi Saffron Radiance Elixir | Organic Face Oil — SHRAA",
    meta_description:
      "Experience SHRAA's authentic 21-day Kumkumadi Saffron Radiance Elixir with 16 Ayurvedic botanicals for luminous, even-toned skin.",
    meta_keywords:
      "kumkumadi oil, saffron face serum, organic face oil, ayurvedic skincare elixir, natural glow serum"
  },
  {
    categorySlug: "face-serums-and-oils",
    name: "Bakuchiol Botanical Renewal Serum",
    slug: "bakuchiol-botanical-renewal-serum",
    short_description: "A gentle plant-based retinol alternative extracted from sacred babchi seeds in squalane.",
    description:
      "Powered by 1.5% clinically studied pure Bakuchiol from the Ayurvedic babchi plant (Psoralea corylifolia), this emerald-hued oil-serum visibly refines fine lines, uneven texture, and enlarged pores — with zero redness, peeling, or sun sensitivity.",
    ingredients:
      "Olive Squalane*, Simmondsia Chinensis (Jojoba) Seed Oil*, Rosa Canina (Rosehip) Seed Oil*, Bakuchiol (1.5%), Punica Granatum (Pomegranate) Seed Oil*, Bisabolol (Chamomile Derived), Tocopherol (Vitamin E), Rosemary Antioxidant Extract. (*Certified Organic)",
    benefits:
      "Plant-powered alternative to synthetic retinol|Refines fine lines & skin firmness gently|Safe for sensitive skin & daytime wear|Zero irritation or photosensitivity",
    how_to_use:
      "Apply 3 drops to cleansed skin every evening before moisturiser. Can also be layered under SPF during the day.",
    skin_types: "All Skin Types, Sensitive, Mature",
    volume: "30 ml / 1.0 fl oz",
    price: 1799,
    compare_at_price: 2150,
    stock: 31,
    image: "/assets/images/prod-serum-2.jpg",
    badge: "Plant Active",
    is_featured: 1,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 133,
    meta_title: "Bakuchiol Botanical Renewal Serum | Natural Retinol Alternative — SHRAA",
    meta_description:
      "Smooth fine lines gently with SHRAA 1.5% Bakuchiol Botanical Renewal Serum featuring organic rosehip and squalane.",
    meta_keywords:
      "bakuchiol serum, natural retinol alternative, botanical face serum, organic anti aging serum"
  },
  {
    categorySlug: "face-serums-and-oils",
    name: "Wild Rosehip & Vitamin C Glow Oil",
    slug: "wild-rosehip-vitamin-c-glow-oil",
    short_description: "Cold-pressed Andean rosehip oil paired with amla & Kakadu plum antioxidants for morning vitality.",
    description:
      "Bursting with naturally occurring pro-vitamin A, omega fatty acids, and stable oil-soluble botanical vitamin C, this lightweight amber serum brightens fatigue, helps soften sun spots, and imparts a fresh post-walk sheen.",
    ingredients:
      "Rosa Canina (Wild Rosehip) Fruit Oil*, Emblica Officinalis (Amla) Oil Infusion*, Simmondsia Chinensis (Jojoba) Oil*, Terminalia Ferdinandiana (Kakadu Plum) Extract, Citrus Aurantium Dulcis (Sweet Orange) Oil*, Tocopherol. (*Certified Organic)",
    benefits:
      "Targets dullness & uneven pigmentation|Fast-absorbing dry oil texture|Defends against daily oxidative stress|Cold-pressed in small fresh batches",
    how_to_use:
      "Press 2–3 drops into slightly damp skin each morning before moisturiser and broad-spectrum mineral sunscreen.",
    skin_types: "Normal, Dry, Combination",
    volume: "30 ml / 1.0 fl oz",
    price: 1399,
    compare_at_price: 1650,
    stock: 25,
    image: "/assets/images/prod-serum-3.jpg",
    badge: "Cold-Pressed",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.8,
    review_count: 95,
    meta_title: "Wild Rosehip & Vitamin C Glow Oil | SHRAA Organic Skincare",
    meta_description:
      "Brighten skin naturally with cold-pressed Wild Rosehip, Amla, and Kakadu Plum Vitamin C facial oil by SHRAA.",
    meta_keywords:
      "rosehip face oil, natural vitamin c serum, amla facial oil, organic glow serum"
  },

  // 4. Natural Soaps
  {
    categorySlug: "natural-soaps",
    name: "Sandalwood & Turmeric Artisan Soap",
    slug: "sandalwood-turmeric-artisan-soap",
    short_description: "Six-week cured cold-process bar enriched with wild kasturi haldi, raw coconut milk, and Mysore sandalwood.",
    description:
      "Hand-cut in small batches and air-cured on cedar racks for 42 days, this golden herbal bar delivers a creamy, moisture-rich lather that leaves skin velvety and softly fragrant with woody sandalwood. Wild non-staining kasturi turmeric brightens and comforts every wash.",
    ingredients:
      "Saponified Olea Europaea (Olive) Oil*, Cocos Nucifera (Coconut) Oil*, Elaeis Guineensis (Sustainable RSPO Shea/Cocoa Blend), Butyrospermum Parkii (Shea) Butter*, Curcuma Aromatica (Kasturi Turmeric)*, Santalum Album (Sandalwood) Powder & Oil, Aqua, Glycerin (Naturally Retained). (*Certified Organic)",
    benefits:
      "Retains 100% of natural plant glycerin|Non-staining kasturi turmeric glow|Zero palm exploitation, SLS, or hardeners|Plastic-free recyclable cotton paper wrap",
    how_to_use:
      "Work into a rich lather between wet hands or on a natural loofah. Rest bar on a well-draining wooden dish between uses to extend life.",
    skin_types: "All Skin Types, Dull Skin",
    volume: "110 g / 3.88 oz",
    price: 399,
    compare_at_price: 499,
    stock: 75,
    image: "/assets/images/prod-soap-1.jpg",
    badge: "Handmade",
    is_featured: 1,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 164,
    meta_title: "Sandalwood & Turmeric Natural Handmade Soap | SHRAA",
    meta_description:
      "Shop SHRAA cold-process Sandalwood & Turmeric Natural Soap — artisan herbal bathing bar cured for 6 weeks.",
    meta_keywords:
      "natural soap, sandalwood turmeric soap, handmade organic soap, cold process herbal soap"
  },
  {
    categorySlug: "natural-soaps",
    name: "Neem, Clay & Eucalyptus Detox Bar",
    slug: "neem-clay-eucalyptus-detox-bar",
    short_description: "A crisp botanical cleansing bar with French green clay, crushed neem leaf, and steam-distilled eucalyptus.",
    description:
      "Ideal after warm days and workouts, this sage-green artisan bar draws out deep impurities with mineral-rich French green clay while organic neem and eucalyptus refresh, deodorise, and clarify both face and body.",
    ingredients:
      "Saponified Olive Oil*, Coconut Oil*, Castor Oil*, Shea Butter*, Illite (French Green Clay), Azadirachta Indica (Neem) Leaf Powder*, Eucalyptus Globulus Oil*, Rosmarinus Officinalis (Rosemary) Oil*. (*Certified Organic)",
    benefits:
      "Purifies congested pores on face & back|Cooling botanical eucalyptus aroma|Mineral clay balances excess oil|100% vegan and cruelty-free",
    how_to_use:
      "Massage lather onto damp skin and rinse clean. Store dry between showers.",
    skin_types: "Oily, Combination, Active Skin",
    volume: "110 g / 3.88 oz",
    price: 379,
    compare_at_price: 450,
    stock: 64,
    image: "/assets/images/prod-soap-2.jpg",
    badge: "Detox",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.8,
    review_count: 89,
    meta_title: "Neem, Green Clay & Eucalyptus Natural Soap Bar | SHRAA",
    meta_description:
      "Clarify and refresh with SHRAA Neem, Clay & Eucalyptus cold-process natural soap bar for oily and blemish-prone skin.",
    meta_keywords:
      "neem soap bar, natural detox soap, eucalyptus organic soap, herbal bathing bar"
  },

  // 5. Body Care Products
  {
    categorySlug: "body-care-products",
    name: "Vetiver & Jasmine Sacred Body Oil",
    slug: "vetiver-jasmine-sacred-body-oil",
    short_description: "A silky Ayurvedic abhyanga massage oil infused with nocturnal jasmine, sesame, and cooling khus root.",
    description:
      "Transform your post-bath moment into a restorative sanctuary. This dry-finish botanical body oil pairs warm cold-pressed sesame and moringa oils with earthy vetiver root and delicate Madurai jasmine blossoms to soften limbs, calm tired nerves, and seal in lasting hydration.",
    ingredients:
      "Sesamum Indicum (Sesame) Seed Oil*, Moringa Oleifera Seed Oil*, Simmondsia Chinensis (Jojoba) Oil*, Prunus Amygdalus Dulcis Oil*, Vetiveria Zizanioides (Vetiver) Root Oil*, Jasminum Grandiflorum (Jasmine) Absolute, Tocopherol. (*Certified Organic)",
    benefits:
      "Deeply nourishes dry elbows, knees & legs|Ideal for traditional Abhyanga self-massage|Absorbs smoothly with satin sheen|Aromatherapeutic grounding evening scent",
    how_to_use:
      "Smooth onto slightly damp skin immediately after showering, using long soothing strokes toward the heart.",
    skin_types: "All Skin Types, Dry",
    volume: "200 ml / 6.76 fl oz",
    price: 1299,
    compare_at_price: 1550,
    stock: 36,
    image: "/assets/images/prod-body-1.jpg",
    badge: "Ritual",
    is_featured: 1,
    is_bestseller: 0,
    rating: 4.9,
    review_count: 108,
    meta_title: "Vetiver & Jasmine Organic Body Oil | SHRAA Body Care",
    meta_description:
      "Indulge in SHRAA Vetiver & Jasmine Sacred Body Oil — a luxurious cold-pressed botanical oil for soft, luminous skin.",
    meta_keywords:
      "organic body oil, vetiver jasmine oil, natural body care products, ayurvedic abhyanga oil"
  },
  {
    categorySlug: "body-care-products",
    name: "Whipped Shea & Kokum Body Butter",
    slug: "whipped-shea-kokum-body-butter",
    short_description: "A dense yet fluffy botanical balm crafted with coastal Indian kokum butter and lavender chamomile.",
    description:
      "Formulated for truly parched winter skin, our Whipped Shea & Kokum Body Butter fuses antioxidant-rich kokum butter from the Western Ghats with unrefined African shea and organic calendula oil — melting like warm silk with zero greasy residue.",
    ingredients:
      "Butyrospermum Parkii (Shea) Butter*, Garcinia Indica (Kokum) Seed Butter*, Calendula Officinalis Infused Oil*, Maranta Arundinacea (Arrowroot) Powder*, Lavandula Angustifolia (Lavender) Oil*, Anthemis Nobilis (Chamomile) Oil*, Tocopherol. (*Certified Organic)",
    benefits:
      "48-hour soothing relief for dry patches|Rich natural vitamin E & plant sterols|Zero silicones, parabens, or mineral wax|Calming herbal lavender finish",
    how_to_use:
      "Apply generously to clean skin after bathing, paying extra love to heels, elbows, and hands.",
    skin_types: "Dry, Very Dry, Sensitive",
    volume: "180 g / 6.35 oz",
    price: 1149,
    compare_at_price: 1399,
    stock: 29,
    image: "/assets/images/prod-body-2.jpg",
    badge: "Rich Care",
    is_featured: 0,
    is_bestseller: 1,
    rating: 4.8,
    review_count: 79,
    meta_title: "Whipped Shea & Kokum Organic Body Butter | SHRAA",
    meta_description:
      "Deeply soothe dry skin with SHRAA Whipped Shea & Kokum Body Butter crafted with organic calendula and lavender.",
    meta_keywords:
      "organic body butter, kokum butter cream, natural body lotion, botanical body care"
  },

  // 6. Herbal Skincare Products
  {
    categorySlug: "herbal-skincare-products",
    name: "Royal Saffron & Hibiscus Ubtan Mask",
    slug: "royal-saffron-hibiscus-ubtan-mask",
    short_description: "A finely stone-milled Ayurvedic herbal polish and brightening mask with chickpeas, rose, and hibiscus.",
    description:
      "Echoing ancestral Indian bridal rituals, our stone-ground Ubtan blends organic chickpea flour, antioxidant hibiscus flowers, Kashmiri saffron, sandalwood, and wild turmeric. Use weekly as a creamy mask or delicate polish to unveil silky, luminous skin.",
    ingredients:
      "Cicer Arietinum (Chickpea) Flour*, Rosa Damascena Petal Powder*, Hibiscus Sabdariffa Flower Powder*, Santalum Album (Sandalwood) Wood Powder, Curcuma Aromatica (Kasturi Turmeric)*, Crocus Sativus (Saffron)*, Prunus Amygdalus Dulcis Meal*, Glycyrrhiza Glabra (Licorice) Root*. (*Certified Organic)",
    benefits:
      "Polishes away dead skin without micro-tears|Brightens dull complexion & evens tone|100% waterless preservative-free powder|Customisable with rosewater, curd, or honey",
    how_to_use:
      "Blend 1–2 teaspoons with SHRAA Rose & Vetiver Mist (or raw milk) into a smooth paste. Apply evenly, leave 10 minutes until semi-dry, massage gently, and rinse.",
    skin_types: "All Skin Types, Dull, Normal",
    volume: "100 g / 3.52 oz",
    price: 899,
    compare_at_price: 1099,
    stock: 46,
    image: "/assets/images/prod-herbal-1.jpg",
    badge: "Ayurvedic",
    is_featured: 1,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 181,
    meta_title: "Royal Saffron & Hibiscus Ubtan Face Mask | Herbal Skincare — SHRAA",
    meta_description:
      "Traditional stone-milled Ayurvedic Ubtan mask with saffron, hibiscus, sandalwood, and rose petals for radiant organic skincare.",
    meta_keywords:
      "herbal ubtan mask, saffron ubtan, ayurvedic face mask, organic herbal skincare"
  },
  {
    categorySlug: "herbal-skincare-products",
    name: "Rose & Vetiver Hydrosol Face Mist",
    slug: "rose-vetiver-hydrosol-face-mist",
    short_description: "Pure copper-still steam-distilled floral toner that cools, balances pH, and preps skin for oils.",
    description:
      "Harvested at dawn from organic fields in Kannauj, fresh damask rose petals and wild vetiver roots are slowly steam-distilled in traditional copper degs — yielding a pure single-pass hydrosol with zero added alcohol, perfume, or preservatives.",
    ingredients:
      "100% Pure Steam-Distilled Rosa Damascena (Damask Rose) Flower Distillate*, Vetiveria Zizanioides (Vetiver) Root Distillate*. (*Certified Organic)",
    benefits:
      "Instantly hydrates & balances skin pH|Doubles absorption of facial serums & oils|Calms heat, redness & midday fatigue|Pure copper-distilled botanical water",
    how_to_use:
      "Hold bottle 6 inches away and mist generously over cleansed skin before applying serum, or spritz anytime during the day for a dewy reset.",
    skin_types: "All Skin Types, Sensitive",
    volume: "100 ml / 3.38 fl oz",
    price: 699,
    compare_at_price: 825,
    stock: 54,
    image: "/assets/images/prod-herbal-2.jpg",
    badge: "Pure Mist",
    is_featured: 0,
    is_bestseller: 1,
    rating: 4.9,
    review_count: 142,
    meta_title: "Organic Rose & Vetiver Hydrosol Face Mist | SHRAA",
    meta_description:
      "Copper-distilled pure organic damask rose and vetiver facial mist toner for instant calm, hydration, and glowing skin.",
    meta_keywords:
      "rose hydrosol mist, organic face toner, vetiver floral water, herbal skincare mist"
  },
  {
    categorySlug: "herbal-skincare-products",
    name: "Multani Mitti & Neem Detox Clay Mask",
    slug: "multani-mitti-neem-detox-clay-mask",
    short_description: "A cooling mineral clay ritual that visibly tightens pores and calms congested, oily skin.",
    description:
      "Sun-dried Fuller's Earth meets organic neem, mint leaf, and soothing aloe vera in a velvety pre-blended clay mask that never cracks harshly on your skin — detoxifying gently while leaving cheeks remarkably soft.",
    ingredients:
      "Solum Fullonum (Multani Mitti), Kaolin Clay, Aqua, Aloe Barbadensis Leaf Juice*, Azadirachta Indica (Neem) Leaf Extract*, Mentha Piperita (Peppermint) Oil*, Glycerin, Tea Tree Oil*, Potassium Sorbate. (*Certified Organic)",
    benefits:
      "Draws out excess sebum & city pollution|Calms redness around active breakouts|Soft cream-clay texture won't over-dry|Leaves skin visibly clearer & refined",
    how_to_use:
      "Smooth a thin layer over clean face avoiding the eye contour. Relax for 10 minutes and rinse with lukewarm water before it dries completely.",
    skin_types: "Oily, Combination, Acne-Prone",
    volume: "100 g / 3.52 oz",
    price: 799,
    compare_at_price: 949,
    stock: 38,
    image: "/assets/images/prod-herbal-3.jpg",
    badge: "Purifying",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.7,
    review_count: 68,
    meta_title: "Multani Mitti & Neem Herbal Clay Mask | SHRAA Skincare",
    meta_description:
      "Detoxify pores gently with SHRAA Multani Mitti & Neem Clay Mask enriched with organic aloe vera and kaolin.",
    meta_keywords:
      "multani mitti face mask, neem clay mask, herbal detox mask, oily skin organic mask"
  },

  // 7. Skincare Gift Sets
  {
    categorySlug: "skincare-gift-sets",
    name: "The Sacred Radiance Gift Box",
    slug: "the-sacred-radiance-gift-box",
    short_description: "A luxury 4-piece forest green linen gift chest featuring our bestselling morning & evening glow ritual.",
    description:
      "Presented in a keepsake deep forest green linen box accented with a muted gold satin ribbon and handwritten botanical note card, The Sacred Radiance Gift Box unites our four most-loved organic icons: Kumkumadi Saffron Radiance Elixir (30 ml), Saffron & Almond Barrier Cream (50 g), Rose & Vetiver Hydrosol Mist (100 ml), and Royal Saffron & Hibiscus Ubtan (100 g).",
    ingredients:
      "Includes 4 full-size certified organic & Ayurvedic formulations free from sulfates, parabens, silicones, mineral oils, and synthetic fragrance. Packaged in reusable glass and FSC-certified linen board.",
    benefits:
      "Complete AM & PM radiant skincare ritual|Save ₹1,096 compared to individual items|Keepsake forest green & gold luxury box|Ready to gift with complimentary note card",
    how_to_use:
      "Step 1: Cleanse & exfoliate twice weekly with Ubtan. Step 2: Mist generously with Rose & Vetiver Hydrosol. Step 3: Press 3 drops of Kumkumadi Elixir. Step 4: Seal with Saffron & Almond Barrier Cream.",
    skin_types: "All Skin Types, Gift-Ready",
    volume: "4 Full-Size Essentials",
    price: 4199,
    compare_at_price: 5296,
    stock: 18,
    image: "/assets/images/prod-gift-1.jpg",
    badge: "Gift Edit",
    is_featured: 1,
    is_bestseller: 1,
    rating: 5.0,
    review_count: 94,
    meta_title: "The Sacred Radiance Organic Skincare Gift Box | SHRAA",
    meta_description:
      "Gift pure botanical luxury with SHRAA's 4-piece Sacred Radiance Gift Box featuring Kumkumadi Elixir, Saffron Cream, Mist & Ubtan.",
    meta_keywords:
      "skincare gift set, organic skincare gift box, luxury botanical gift, ayurvedic skincare set"
  },
  {
    categorySlug: "skincare-gift-sets",
    name: "The Botanical Bath & Calm Set",
    slug: "the-botanical-bath-calm-set",
    short_description: "A tranquil spa-at-home gift trio pairing Vetiver Body Oil, Whipped Shea Butter, and Sandalwood Soap.",
    description:
      "Crafted for quiet weekends and mindful gifting, this serene bath trio softens, grounds, and scents the skin with pure essential oils of Mysore sandalwood, wild vetiver, lavender, and jasmine. Nestled in sustainable shredded ivory paper and muted gold tissue.",
    ingredients:
      "Includes Vetiver & Jasmine Sacred Body Oil (200 ml), Whipped Shea & Kokum Body Butter (180 g), and Sandalwood & Turmeric Artisan Soap (110 g).",
    benefits:
      "Complete slow-living body care ritual|Save ₹448 on the curated bundle|Plastic-free recyclable luxury packaging|Vegan, cruelty-free & small-batch crafted",
    how_to_use:
      "Cleanse with the Sandalwood & Turmeric Soap in a warm bath, pat lightly damp, massage in Vetiver & Jasmine Body Oil, and cocoon dry zones with Shea & Kokum Body Butter.",
    skin_types: "All Skin Types, Dry",
    volume: "3 Full-Size Body Essentials",
    price: 2399,
    compare_at_price: 2847,
    stock: 20,
    image: "/assets/images/prod-gift-2.jpg",
    badge: "Limited Box",
    is_featured: 0,
    is_bestseller: 0,
    rating: 4.9,
    review_count: 52,
    meta_title: "Botanical Bath & Calm Skincare Gift Set | SHRAA",
    meta_description:
      "Unwind with SHRAA's Botanical Bath & Calm Gift Set containing Vetiver Body Oil, Kokum Body Butter, and Sandalwood Artisan Soap.",
    meta_keywords:
      "bath gift set, organic body care gift box, natural spa gift set, herbal skincare gift"
  }
];

const BLOGS = [
  {
    title: "The Remarkable Benefits of Natural Skincare Ingredients for Lasting Radiance",
    slug: "benefits-of-natural-skincare-ingredients",
    category: "Ingredient Science",
    tags: "natural skincare,organic beauty,botanical benefits,clean beauty,healthy skin barrier",
    author: "Dr. Meera Kulkarni",
    author_role: "Lead Botanical Formulator, SHRAA",
    image: "/assets/images/blog-ingredients.jpg",
    image_alt: "Organic natural skincare ingredients including saffron, turmeric, rose petals, and cold-pressed botanical oils arranged on ivory stone",
    read_time: "7 min read",
    published_at: "2026-11-18",
    excerpt:
      "Discover why cold-pressed plant oils, Ayurvedic herbs, and pure floral hydrosols deliver deeper nourishment and long-term barrier resilience than harsh synthetic fillers.",
    meta_title: "Benefits of Natural Skincare Ingredients | SHRAA Botanical Journal",
    meta_description:
      "Explore the science-backed benefits of natural skincare ingredients like saffron, neem, aloe vera, and rosehip for calm, radiant, resilient skin.",
    meta_keywords:
      "benefits of natural skincare ingredients, natural skincare, organic skincare benefits, botanical skincare, herbal skincare ingredients",
    faqs: JSON.stringify([
      {
        q: "Are natural skincare ingredients as effective as synthetic ones?",
        a: "Yes. Many proven skincare actives — including vitamin C from amla, plant retinol alternatives like bakuchiol, and soothing bisabolol from chamomile — originate directly in plants and work synergistically with the skin barrier."
      },
      {
        q: "How long does it take to see results from natural skincare?",
        a: "Instant hydration and softness appear within days, while deeper improvements in glow, tone, and barrier strength typically build steadily over 4 to 6 weeks of consistent use."
      }
    ]),
    content: `
<p>Every day, your skin acts as a living, breathing shield between your body and the outside world. Yet many conventional beauty formulas rely on silicones, synthetic sulfates, and petroleum derivatives that merely create a temporary illusion of smoothness while quietly wearing down your skin barrier. Switching to <strong>natural skincare ingredients</strong> invites your skin back into balance — nourishing it with bio-compatible nutrients it intuitively recognises.</p>

<h2>Why Your Skin Prefers Whole Botanical Nutrition</h2>
<p>Unlike isolated synthetic molecules, whole plant extracts contain hundreds of co-existing phytonutrients: polyphenols, essential fatty acids, carotenoids, vitamins, and calming amino acids. In modern botanical chemistry, this harmonious interplay is known as the <em>entourage effect</em> — delivering steady results with far lower risk of stinging or rebound irritation.</p>

<h3>1. Stronger, Calmer Skin Barrier</h3>
<p>Cold-pressed plant oils such as <a href="/product/saffron-almond-barrier-cream">sweet almond</a>, jojoba, and olive squalane closely mirror human sebum. Rather than sealing the skin under plastic-like occlusives, they replenish missing linoleic and oleic fatty acids so moisture stays locked comfortably inside.</p>

<h3>2. Bio-Available Antioxidant Protection</h3>
<p>Pollution, UV light, and blue-screen fatigue generate free radicals that accelerate dullness and fine lines. Herbal powerhouses like <strong>Kashmiri saffron</strong>, wild turmeric, green tea, and hibiscus petals are naturally bursting with antioxidants that neutralise oxidative stress every morning.</p>

<h3>3. Gentle Purification Without Stripping</h3>
<p>Harsh foaming agents like SLS strip away protective lipids, causing oily skin to overcompensate with even more sebum. Botanical cleansers powered by coconut-derived glucosides, <a href="/product/neem-tulsi-purifying-gel-wash">neem, and tulsi</a> purify pores thoroughly while respecting your skin's natural pH of 5.5.</p>

<h3>4. Aromatherapeutic Mind-Skin Harmony</h3>
<p>Research in psychodermatology confirms that stress hormones directly trigger breakouts, eczema flares, and barrier breakdown. Pure steam-distilled aromas — like Kannauj damask rose, grounding vetiver root, and Mysore sandalwood — lower evening cortisol and transform routine skincare into a quiet daily ritual.</p>

<h2>Top Proven Natural Skincare Ingredients to Look For</h2>
<ul>
  <li><strong>Kashmiri Saffron (Crocus sativus):</strong> Rich in crocin and safranal to brighten dull skin and soften uneven pigmentation.</li>
  <li><strong>Neem & Tulsi:</strong> Time-honoured purifying herbs that soothe active blemishes and keep urban grime in check.</li>
  <li><strong>Cold-Pressed Rosehip Oil:</strong> Naturally rich in pro-vitamin A and omega-3 fatty acids for scar recovery and elasticity.</li>
  <li><strong>Raw Aloe Vera Juice:</strong> Delivers instant humectant hydration and cools redness after sun exposure.</li>
  <li><strong>Gotu Kola (Centella asiatica):</strong> Boosts micro-circulation and supports calm collagen synthesis.</li>
</ul>

<blockquote>"True radiance is never forced onto the skin overnight; it is cultivated gently with pure botanical nourishment, clean water, and consistent rituals."</blockquote>

<h2>How to Transition Safely to Natural Skincare</h2>
<p>Begin simply rather than replacing your entire shelf in one evening. Start with a gentle pH-balanced cleanser, add a pure <a href="/product/rose-vetiver-hydrosol-face-mist">hydrosol mist</a>, and finish with a cold-pressed moisturiser or <a href="/product/kumkumadi-saffron-radiance-elixir">Kumkumadi saffron elixir</a>. Always perform a small patch test behind your ear when introducing any concentrated botanical active — nature is potent, and thoughtful patience yields the clearest results.</p>

<h2>Final Thoughts: Sustainability Meets Efficacy</h2>
<p>Beyond your own complexion, choosing responsibly sourced organic botanicals reduces synthetic chemical runoff in our waterways and honours the farming communities who cultivate heritage crops like saffron, vetiver, and damask rose. Ready to experience the difference? Explore our full <a href="/shop">SHRAA botanical collection</a>.</p>
`
  },
  {
    title: "The Complete Organic Skincare Routine: Simple Morning & Evening Rituals",
    slug: "organic-skincare-routines",
    category: "Daily Rituals",
    tags: "organic skincare routine,morning skincare,night skincare,layering guide,ayurvedic routine",
    author: "Ananya Deshmukh",
    author_role: "Holistic Esthetician, SHRAA",
    image: "/assets/images/blog-routine.jpg",
    image_alt: "Serene organic skincare routine vanity tray with serum dropper bottle, cream jar, rose mist, and waffle linen towel",
    read_time: "8 min read",
    published_at: "2026-11-26",
    excerpt:
      "Master the art of intentional organic skincare layering — from morning antioxidant defence to deeply restorative Ayurvedic evening rituals that take just five minutes.",
    meta_title: "Organic Skincare Routines: Complete AM & PM Guide | SHRAA",
    meta_description:
      "Learn how to build an effective organic skincare routine for morning and night with step-by-step botanical layering tips for glowing skin.",
    meta_keywords:
      "organic skincare routines, morning organic skincare, night skincare routine, natural skincare steps, holistic skincare",
    faqs: JSON.stringify([
      {
        q: "Should I apply facial oil before or after moisturiser?",
        a: "Generally apply water-based serums and light creams first, then press 2–3 drops of facial oil over top to lock in hydration. With rich night balms, apply your oil first and seal with the balm."
      },
      {
        q: "How many steps does an effective organic skincare routine need?",
        a: "Consistency beats complexity. A balanced 4-step routine — Cleanse, Mist, Treat, Moisturise (plus daytime SPF) — delivers transformative results."
      }
    ]),
    content: `
<p>Great skincare does not require twelve cluttered bottles or harsh weekly peels. Rooted in the rhythm of your circadian clock, a thoughtfully curated <strong>organic skincare routine</strong> protects your skin during daylight hours and nurtures cellular renewal while you sleep.</p>

<h2>Your Morning Organic Ritual: Hydrate, Brighten & Protect</h2>
<p>In the morning, your complexion prepares to face UV radiation, humidity shifts, dust, and digital fatigue. Keep textures breathable, antioxidant-rich, and calming.</p>

<h3>Step 1: Gentle Botanical Cleanse</h3>
<p>Overnight, your skin releases gentle oils and traces of pillow dust. Splash lukewarm water and cleanse for 45 seconds using a sulfate-free formula like our <a href="/product/vetiver-saffron-radiance-cleanser">Vetiver & Saffron Radiance Cleanser</a> to awaken dull skin without stripping natural lipids.</p>

<h3>Step 2: Mist With Pure Hydrosol</h3>
<p>Spritz a fine veil of alcohol-free <a href="/product/rose-vetiver-hydrosol-face-mist">Rose & Vetiver Hydrosol Face Mist</a> across freshly cleansed skin. Damp skin absorbs serums and creams up to three times more efficiently than bone-dry skin.</p>

<h3>Step 3: Antioxidant Vitality Oil</h3>
<p>Press 2 drops of lightweight <a href="/product/wild-rosehip-vitamin-c-glow-oil">Wild Rosehip & Vitamin C Glow Oil</a> into cheeks and forehead to shield against oxidative stress and keep your complexion subtly luminous.</p>

<h3>Step 4: Balanced Hydration + Mineral SPF</h3>
<p>Seal everything with an organic moisturiser matched to the climate — our <a href="/product/aloe-cucumber-hydra-gel-cream">Aloe & Cucumber Hydra-Gel Cream</a> for humid days, or <a href="/product/saffron-almond-barrier-cream">Saffron & Almond Barrier Cream</a> for dry weather. Finish with a broad-spectrum mineral sunscreen every single morning.</p>

<h2>Your Evening Organic Ritual: Purify, Repair & Ground</h2>
<p>As sunlight fades, skin permeability rises and cellular repair accelerates. Evening is the ideal moment for slow botanical infusions and restorative self-massage.</p>

<table>
  <thead>
    <tr>
      <th>Step</th>
      <th>Evening Product</th>
      <th>Key Benefit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1. Purify</td>
      <td><a href="/product/neem-tulsi-purifying-gel-wash">Neem & Tulsi Gel Wash</a></td>
      <td>Lifts sunscreen, sweat & pollution gently</td>
    </tr>
    <tr>
      <td>2. Tone</td>
      <td>Rose & Vetiver Hydrosol Mist</td>
      <td>Restores calm pH & softens skin surface</td>
    </tr>
    <tr>
      <td>3. Treat</td>
      <td><a href="/product/kumkumadi-saffron-radiance-elixir">Kumkumadi Elixir</a> or <a href="/product/bakuchiol-botanical-renewal-serum">Bakuchiol Serum</a></td>
      <td>Targets brightness, elasticity & overnight repair</td>
    </tr>
    <tr>
      <td>4. Cocoon</td>
      <td><a href="/product/ashwagandha-shea-night-balm">Ashwagandha & Shea Night Balm</a></td>
      <td>Locks in moisture and buffers skin stress</td>
    </tr>
  </tbody>
</table>

<h2>Weekly Ritual: The Sunday Botanical Reset</h2>
<p>Once or twice a week, pause for ten quiet minutes with a traditional herbal mask. Blend two teaspoons of <a href="/product/royal-saffron-hibiscus-ubtan-mask">Royal Saffron & Hibiscus Ubtan</a> with rosewater, smooth over damp skin, and let its natural chickpea enzymes and hibiscus petals lift dead surface cells softly.</p>

<blockquote>"Apply your evening skincare slowly, upward and outward. Three mindful breaths while warming your facial oil turn a routine into sanctuary."</blockquote>

<h2>Common Organic Routine Mistakes to Avoid</h2>
<ul>
  <li><strong>Skipping Sunscreen:</strong> Even natural antioxidants cannot replace daily mineral UV protection.</li>
  <li><strong>Over-Exfoliating:</strong> Physical scrubs and strong masks more than twice weekly weaken your moisture barrier.</li>
  <li><strong>Mixing Too Many Actives:</strong> Alternate Kumkumadi and Bakuchiol on separate evenings if you have delicate skin.</li>
</ul>

<p>Looking for a curated all-in-one start? Explore <a href="/product/the-sacred-radiance-gift-box">The Sacred Radiance Gift Box</a>, designed to bring together our complete morning and evening essentials in one timeless chest.</p>
`
  },
  {
    title: "Sacred Botanical Ingredients in Skincare: From Kashmiri Saffron to Bakuchiol",
    slug: "botanical-ingredients-in-skincare",
    category: "Botanical Glossary",
    tags: "botanical skincare,kashmiri saffron,bakuchiol,neem,vetiver,ayurvedic herbs",
    author: "Dr. Meera Kulkarni",
    author_role: "Lead Botanical Formulator, SHRAA",
    image: "/assets/images/blog-botanical.jpg",
    image_alt: "Botanical skincare herbs including green neem leaves, amber glass dropper bottle, and dried floral extracts",
    read_time: "9 min read",
    published_at: "2026-12-03",
    excerpt:
      "A deep dive into the timeless Indian and global botanicals powering modern clean beauty — how they are harvested, extracted, and formulated for real results.",
    meta_title: "Botanical Ingredients in Skincare: Complete Guide | SHRAA",
    meta_description:
      "Discover the power of botanical ingredients in skincare including Kumkumadi saffron, bakuchiol, ashwagandha, neem, sandalwood, and vetiver.",
    meta_keywords:
      "botanical ingredients in skincare, herbal skincare ingredients, saffron skincare, bakuchiol benefits, ayurvedic botanicals",
    faqs: JSON.stringify([
      {
        q: "Why does extraction method matter for botanical skincare?",
        a: "Cold-pressing and traditional copper steam-distillation preserve delicate antioxidants, vitamins, and volatile aromas that high-heat industrial refining destroys."
      },
      {
        q: "Is bakuchiol really safe for sensitive skin?",
        a: "Yes. Unlike synthetic retinol, pure bakuchiol delivers smoother, firmer-looking skin without dryness, flaking, or increased sun sensitivity."
      }
    ]),
    content: `
<p>Long before laboratories synthesised beauty actives in steel vats, ancient Indian herbalists catalogued hundreds of flowers, roots, barks, and resins in classical Sanskrit texts. Today, peer-reviewed dermatology is validating what traditional wisdom always knew: <strong>botanical ingredients in skincare</strong> offer extraordinary, skin-friendly potency when harvested ethically and extracted with patience.</p>

<h2>The Core Pillars of SHRAA Botanical Formulations</h2>

<h3>1. Kashmiri Saffron (Kumkuma)</h3>
<p>Hand-plucked at dawn in Pampore's high-altitude autumn fields, crimson saffron stigmas contain <em>crocin</em>, <em>safranal</em>, and <em>picrocrocin</em>. These rare antioxidants brighten uneven tone, reduce post-blemish darkness, and infuse <a href="/product/kumkumadi-saffron-radiance-elixir">Kumkumadi Saffron Radiance Elixir</a> with unmistakable warmth and radiance.</p>

<h3>2. Bakuchiol (Sacred Babchi Seed)</h3>
<p>Revered in Ayurveda as <em>Bakuchi</em>, the seeds of <em>Psoralea corylifolia</em> yield the celebrated plant-based retinol alternative. Clinical studies demonstrate bakuchiol stimulates natural collagen pathways and smooths fine lines while remaining gentle enough for reactive complexions. Discover it in our <a href="/product/bakuchiol-botanical-renewal-serum">Bakuchiol Botanical Renewal Serum</a>.</p>

<h3>3. Ashwagandha (Indian Ginseng)</h3>
<p>As a premier adaptogenic root, ashwagandha helps regulate stress responses both internally and topically. Rich in withanolides, it boosts skin suppleness, calms cortisol-induced dullness, and comforts wind-chapped winter skin in our <a href="/product/ashwagandha-shea-night-balm">Ashwagandha & Shea Night Balm</a>.</p>

<h3>4. Neem & Tulsi (Purifying Guardians)</h3>
<p>Known as the "village pharmacy," neem leaves deliver gentle antibacterial and sebum-balancing compounds that clear congestion without harsh benzoyl peroxide dryness. Paired with holy basil (tulsi), they anchor our <a href="/product/neem-tulsi-purifying-gel-wash">Neem & Tulsi Purifying Gel Wash</a> and detox clay masks.</p>

<h3>5. Vetiver Root (Khus — The Oil of Tranquility)</h3>
<p>Woven into summer curtains across India for its remarkable cooling power, steam-distilled vetiver root balances skin heat, shrinks the look of enlarged pores, and grounds an overactive mind before sleep. Experience its earthy serenity in our <a href="/product/vetiver-jasmine-sacred-body-oil">Vetiver & Jasmine Sacred Body Oil</a>.</p>

<h3>6. Damask Rose & Mysore Sandalwood</h3>
<p>Copper-distilled damask rose hydrosol hydrates, softens redness, and balances skin pH immediately after cleansing, while sandalwood comforts sensitive skin and lends a calm meditative finish to our <a href="/product/sandalwood-turmeric-artisan-soap">hand-poured artisan soaps</a>.</p>

<h2>Extraction Matters: Preserving the Living Plant</h2>
<p>Two products can list the exact same herb on their label yet perform worlds apart. At SHRAA, we prioritise three low-impact methods:</p>
<ol>
  <li><strong>Cold-Pressing:</strong> Extracting oils slowly below 35°C so delicate omega fatty acids and vitamin E remain intact.</li>
  <li><strong>Copper-Still Hydro-Distillation (Deg-Bhapka):</strong> Capturing pure aromatic floral waters without synthetic solvents.</li>
  <li><strong>Taila Paka Vidhi:</strong> Classical 21-day slow decoction in which whole herbal roots, bark, and flowers release both water- and fat-soluble actives into golden carrier oils.</li>
</ol>

<blockquote>"A botanical formula is only as alive as its harvest, its soil, and the patience taken to extract its essence."</blockquote>

<p>Explore our complete interactive <a href="/ingredients">Botanical Glossary</a> to learn how every root, petal, and oil inside SHRAA supports your skin's natural equilibrium.</p>
`
  },
  {
    title: "Choosing Skincare According to Your Skin Type: The Mindful Botanical Guide",
    slug: "choosing-skincare-according-to-skin-type",
    category: "Skin Wisdom",
    tags: "skin type guide,oily skin organic,dry skin natural,sensitive skin skincare,combination skin",
    author: "Ananya Deshmukh",
    author_role: "Holistic Esthetician, SHRAA",
    image: "/assets/images/blog-skin-type.jpg",
    image_alt: "Natural skincare jars, botanical serum dropper, and linen textures for different skin types",
    read_time: "7 min read",
    published_at: "2026-12-10",
    excerpt:
      "Not sure whether your skin is dry, dehydrated, combination, or sensitive? Learn how to read your skin's signals and match the right organic botanicals.",
    meta_title: "Choosing Skincare According to Skin Type | SHRAA Guide",
    meta_description:
      "Find the best organic and natural skincare products for oily, dry, combination, sensitive, and mature skin types with our expert guide.",
    meta_keywords:
      "choosing skincare according to skin type, skincare for oily skin, organic skincare for dry skin, sensitive skin natural skincare",
    faqs: JSON.stringify([
      {
        q: "Can oily skin use facial oils?",
        a: "Yes! Lightweight non-comedogenic botanical oils like jojoba, squalane, and rosehip help signal oily skin to slow excess sebum production."
      },
      {
        q: "Does my skin type ever change?",
        a: "Absolutely. Seasonal shifts, humid monsoons, dry winters, hormones, and travel all change your skin's needs — listen weekly and adjust textures lightly."
      }
    ]),
    content: `
<p>The fastest way to waste money — and confuse your complexion — is following a viral routine designed for someone else's biology. Learning the art of <strong>choosing skincare according to your skin type</strong> lets you give your skin precisely what it craves: light botanical balance where oil accumulates, and cushiony lipid nourishment where dryness lingers.</p>

<h2>The 30-Minute Bare-Skin Test</h2>
<p>Wash your face with a gentle cleanser, pat dry, and wait 30 minutes without applying any product. Now observe calmly in natural daylight:</p>
<ul>
  <li><strong>Tight, flaky, or dull all over:</strong> Dry Skin</li>
  <li><strong>Visible shine across forehead, nose, and cheeks:</strong> Oily Skin</li>
  <li><strong>Shiny T-zone with normal or dry cheeks:</strong> Combination Skin</li>
  <li><strong>Calm, comfortable, minimal pores:</strong> Balanced / Normal Skin</li>
  <li><strong>Flushes easily, stings, or reacts to fragrance:</strong> Sensitive Skin</li>
</ul>

<h2>The Ideal Organic Skincare Edit for Every Skin Type</h2>

<h3>For Oily & Acne-Prone Skin</h3>
<p>Resist the urge to strip oil away with harsh alcohol toners — stripping actually triggers rebound oiliness. Instead, favour purifying herbs, mineral clays, and oil-free gel humectants.</p>
<ul>
  <li><strong>Cleanse:</strong> <a href="/product/neem-tulsi-purifying-gel-wash">Neem & Tulsi Purifying Gel Wash</a></li>
  <li><strong>Hydrate:</strong> <a href="/product/aloe-cucumber-hydra-gel-cream">Aloe & Cucumber Hydra-Gel Cream</a></li>
  <li><strong>Weekly Detox:</strong> <a href="/product/multani-mitti-neem-detox-clay-mask">Multani Mitti & Neem Detox Clay Mask</a></li>
</ul>

<h3>For Dry & Mature Skin</h3>
<p>Dry skin produces fewer natural lipids, while mature skin gradually slows collagen renewal. Embrace creamy non-foaming cleansers, cold-pressed nut oils, saffron infusions, and adaptogenic night balms.</p>
<ul>
  <li><strong>Cleanse:</strong> <a href="/product/rosewater-honey-cream-cleanser">Rosewater & Oat Cream Cleanser</a></li>
  <li><strong>Treat:</strong> <a href="/product/kumkumadi-saffron-radiance-elixir">Kumkumadi Saffron Radiance Elixir</a></li>
  <li><strong>Seal:</strong> <a href="/product/saffron-almond-barrier-cream">Saffron & Almond Barrier Cream</a> & <a href="/product/ashwagandha-shea-night-balm">Night Balm</a></li>
</ul>

<h3>For Combination Skin</h3>
<p>Harmony is everything for combination skin. Use a balancing cleanser and hydrate in light, buildable layers — adding a drop of <a href="/product/wild-rosehip-vitamin-c-glow-oil">Wild Rosehip Glow Oil</a> exclusively to drier cheeks when winters arrive.</p>

<h3>For Sensitive & Reactive Skin</h3>
<p>Simplicity protects sensitive barriers best. Seek short ingredient lists centred around soothing damask rose hydrosol, colloidal oat, aloe vera, and gentle <a href="/product/bakuchiol-botanical-renewal-serum">bakuchiol</a> rather than strong exfoliating acids or synthetic perfumes. Always patch-test on your inner forearm for 24 hours first.</p>

<blockquote>"Great skin isn't about fighting what you have; it's about listening closely and adjusting the botanical rhythm with every season."</blockquote>

<h2>Seasonal Adjustments: Monsoon vs. Winter</h2>
<p>Even if your baseline type stays steady, climates shift dramatically. Swap heavier balms for airy hydro-gels during humid summers, and layer a nourishing facial oil under your barrier cream as dry autumn winds begin. Browse products filtered specifically for your skin type right inside our <a href="/shop">SHRAA Organic Shop</a>.</p>
`
  },
  {
    title: "Natural vs Organic Skincare: What Every Conscious Buyer Should Know",
    slug: "natural-vs-organic-skincare",
    category: "Conscious Beauty",
    tags: "natural vs organic skincare,clean beauty myths,organic labels,greenwashing,eco skincare",
    author: "Dr. Meera Kulkarni",
    author_role: "Lead Botanical Formulator, SHRAA",
    image: "/assets/images/blog-natural-vs-organic.jpg",
    image_alt: "Fresh green eucalyptus leaves and organic apothecary bottles on warm ivory stone representing clean beauty transparency",
    read_time: "6 min read",
    published_at: "2026-12-16",
    excerpt:
      "Confused by terms like 'natural', 'organic', 'herbal', and 'clean'? Cut through greenwashing with this clear, honest comparison guide.",
    meta_title: "Natural vs Organic Skincare: Key Differences Explained | SHRAA",
    meta_description:
      "Understand the real difference between natural vs organic skincare, spot greenwashing labels, and choose truly pure botanical products.",
    meta_keywords:
      "natural vs organic skincare, organic skincare vs natural, greenwashing skincare, organic beauty products guide, clean botanical skincare",
    faqs: JSON.stringify([
      {
        q: "Is 100% organic always better than natural?",
        a: "Organic ingredients guarantee pesticide-free farming and cleaner soil health. Some mineral ingredients (like French green clay or spring water) cannot be certified organic because they aren't farmed — so pairing certified organic botanicals with safe natural minerals is the gold standard."
      },
      {
        q: "How can I quickly spot skincare greenwashing?",
        a: "Flip the bottle to read the full INCI ingredient list. Ingredients are listed from highest to lowest concentration — watch out if sulfates, mineral oil, or synthetic parfum sit ahead of the advertised herb."
      }
    ]),
    content: `
<p>Walk down any beauty aisle today and nearly every bottle wears soft green leaves and words like <em>"Natural," "Pure," "Botanical,"</em> or <em>"Organic."</em> Yet these words mean very different things — both legally and for your skin. Understanding <strong>natural vs organic skincare</strong> empowers you to see past clever packaging and choose formulations crafted with true integrity.</p>

<h2>What Does "Natural" Skincare Mean?</h2>
<p>Generally, a <strong>natural</strong> ingredient comes directly from plants, minerals, or other elements found in nature rather than being created synthetically in a petrochemical plant. Examples include sweet almond oil, rosewater, kaolin clay, and crushed oatmeal. However, because the word "natural" is lightly regulated in many regions, a product containing only 2% aloe vera alongside 98% synthetic fillers can still legally market itself as "made with natural extracts."</p>

<h2>What Does "Organic" Skincare Mean?</h2>
<p><strong>Organic</strong> speaks strictly to <em>how</em> a botanical ingredient was grown, harvested, and processed. Certified organic crops are cultivated without synthetic pesticides, chemical fertilisers, sewage sludge, or genetically modified seeds (GMOs). That translates into cleaner extracts free from trace pesticide residues, richer antioxidant profiles grown in living soil, and a far gentler footprint on farmers and groundwater.</p>

<h2>Natural vs Organic Skincare at a Glance</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Natural Skincare</th>
      <th>Organic Skincare</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ingredient Source</td>
      <td>Derived from plants or earth minerals</td>
      <td>Farmed without synthetic pesticides or GMOs</td>
    </tr>
    <tr>
      <td>Soil & Environmental Impact</td>
      <td>Varies widely by supplier</td>
      <td>Regenerative, protects biodiversity & waterways</td>
    </tr>
    <tr>
      <td>Trace Residue Risk</td>
      <td>May carry conventional farming residues</td>
      <td>Minimal to none under organic oversight</td>
    </tr>
    <tr>
      <td>Label Transparency</td>
      <td>Unregulated marketing phrase in many markets</td>
      <td>Backed by audited crop & processing standards</td>
    </tr>
  </tbody>
</table>

<h2>3 Ways to Spot Honest Formulations (and Avoid Greenwashing)</h2>
<ol>
  <li><strong>Read the Full Ingredient List, Not the Front Label:</strong> Ingredients are listed in descending order of weight. If an advertised hero herb like saffron or neem appears at the very bottom after synthetic fragrance, its concentration is negligible.</li>
  <li><strong>Look for Clear Preservation & Surfactants:</strong> Honest brands avoid SLS, SLES, parabens, phthalates, mineral oil, and artificial dyes — choosing gentle coconut glucosides and food-grade plant preservatives instead.</li>
  <li><strong>Check Packaging Values:</strong> True botanical care extends past the jar. Amber and forest-green UV-protective glass bottles preserve delicate plant actives without leaching microplastics.</li>
</ol>

<blockquote>"Transparency is the highest form of luxury. We publish every botanical ingredient in plain sight so you know exactly what touches your skin."</blockquote>

<h2>The SHRAA Standard: Rooted in Honesty</h2>
<p>At SHRAA, we combine certified organic farmed botanicals (marked clearly with an asterisk on every product page) with pure earth-derived minerals like Multani Mitti and French green clay — all handcrafted in small fresh batches, never tested on animals, and housed in recyclable glass. Discover our philosophy on our <a href="/about">About SHRAA</a> page or explore the complete <a href="/shop">organic collection</a>.</p>
`
  }
];

const INITIAL_REVIEWS = [
  {
    productSlug: "kumkumadi-saffron-radiance-elixir",
    author_name: "Kavya Nair",
    rating: 5,
    title: "Pure morning glow in three drops",
    comment: "I've tried several saffron oils before, but SHRAA's feels authentically slow-infused. It sinks in softly without clogging pores and my dullness noticeably cleared within three weeks."
  },
  {
    productSlug: "kumkumadi-saffron-radiance-elixir",
    author_name: "Rohan Deshpande",
    rating: 5,
    title: "Gifted to my wife, now I steal drops too",
    comment: "Gorgeous amber bottle, delicate herbal aroma, zero greasy sheen. Worth every rupee."
  },
  {
    productSlug: "neem-tulsi-purifying-gel-wash",
    author_name: "Aisha Verma",
    rating: 5,
    title: "Calmest my oily skin has felt all year",
    comment: "Cleans thoroughly without leaving my cheeks tight or flaky. The subtle tulsi scent feels like a quiet morning walk."
  },
  {
    productSlug: "saffron-almond-barrier-cream",
    author_name: "Meghna Joshi",
    rating: 5,
    title: "Velvety luxury under sunscreen",
    comment: "Melts right in like warm silk. My dry patches around the nose disappeared after the first week."
  },
  {
    productSlug: "bakuchiol-botanical-renewal-serum",
    author_name: "Divya Menon",
    rating: 5,
    title: "All the smoothing, zero peeling",
    comment: "Synthetic retinol always left my cheeks red. This plant-based bakuchiol serum feels gentle, lush, and gave my skin real bounce."
  },
  {
    productSlug: "royal-saffron-hibiscus-ubtan-mask",
    author_name: "Sneha Kulkarni",
    rating: 5,
    title: "Takes me straight back to home remedies",
    comment: "So finely stone-milled and fragrant with rose petals and hibiscus. Paired with the Rose & Vetiver Mist, my skin glows right after rinsing."
  },
  {
    productSlug: "the-sacred-radiance-gift-box",
    author_name: "Aditi Sharma",
    rating: 5,
    title: "Unforgettable unboxing experience",
    comment: "The deep forest green linen box with gold ribbon looked straight out of a boutique hotel. My sister adored every single bottle inside."
  }
];

module.exports = { CATEGORIES, PRODUCTS, BLOGS, INITIAL_REVIEWS };
