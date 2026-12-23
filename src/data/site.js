/**
 * THE ONE FILE YOU EDIT MOST.
 * Every piece of text, every price, every contact detail and every project
 * on the website comes from here. Change a value, save, and the site updates.
 */

/* ---------- 1. Your details (replace the placeholders) ---------- */
export const site = {
  name: "Mutisya Sharon",
  brand: "Mutisya Sharon", // shown in the navbar and footer
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourdomain.co.ke", // set NEXT_PUBLIC_SITE_URL on your host, or replace with your real domain
  location: "Nairobi, Kenya",
  city: "Nairobi",
  country: "Kenya",
  email: "andrewshane096@gmail.com",
  phone: "+254 718 450 706", // shown on the page
  phoneRaw: "+254718450706", // used for the call link (no spaces)
  whatsapp: "254718450706", // international format, no + and no spaces
  github: "https://github.com/shane-source",
  linkedin: "https://www.linkedin.com/in/sharron-mutisya-677704218",
  photo: "/me.webp", // your photo, e.g. "/me.jpg" (put the file in the /public folder). Leave empty to show a monogram.
  availability: "Taking on new projects", // shown in the hero. Set to "" to hide it.
  tagline: "Full-stack engineering for businesses in Kenya and beyond",
  description:
    "Web developer in Nairobi building fast business websites, web apps, Android apps and M-Pesa payments for businesses in Kenya. Get a free quote today.",
};

/* ---------- 2. Navigation ---------- */
// Used by the case-study and service pages.
export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "My story", href: "/#story" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

// Used by the home page. The four door links open that door directly.
export const homeNav = [
  { label: "Home", href: "/" },
  { label: "Web Development", href: "/web-development" },
  { label: "App Development", href: "/app-development" },
  { label: "Business Systems", href: "/business-systems" },
  { label: "Data", href: "/data-dashboards" },
  { label: "My story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
];

/* ---------- 2b. Home page hero ----------
   `roles` flip one after another on the spiral card. */
export const hero = {
  greeting: "Hi, I'm Mutisya Sharon.",
  tag: "Independent full-stack engineer",
  roles: ["Full-Stack Engineer", "Web Developer", "Android Developer", "Backend Engineer", "Data Analyst"],
  photo: "/me-portrait.webp", // background removed, trimmed to a tall portrait
  // The hero photo stays the same. To make it change with each role, list more photos here (one per role).
  photos: ["/me-portrait.webp"],
  photoTag: "My résumé", // the small chip on the photo; it opens your résumé PDF
  bottomRow: ["Available for work", "Nairobi-based, worldwide", "Scroll to explore"],
};

/* ---------- 2b. A note for recruiters ----------
   Written in your own voice. Everything here is from your résumé: keep it true. */
export const recruiterNote = {
  heading: "About me",
  paragraphs: [
    "I'm a Full-Stack Software Engineer based in Nairobi, Kenya, passionate about building software that solves real-world problems. I develop complete digital products, from intuitive, responsive user interfaces to scalable backend systems, APIs, and database architectures.",
    "In 2026, I worked as an Android Developer at Kocela, gaining practical experience in mobile application development and software engineering. Beyond professional experience, I've independently designed and built eight software products, working across different stages of development, including architecture, implementation, authentication, database management, and integrations such as M-Pesa payments.",
    "My core technology stack includes Kotlin, React, Spring Boot, and PostgreSQL, with additional experience in Python, Power BI, and data analysis. I enjoy understanding how systems work behind the scenes and building solutions that are reliable, secure, and ready to scale.",
    "I hold a degree in Applied Computer Science from KCA University and continuously challenge myself to learn new technologies, improve my engineering skills, and build better software.",
  ],
  signature: "", // add a name here to show a handwritten signature under the note
  facts: [
    { label: "Looking for", value: "Full-time roles, contracts or freelance work" },
    { label: "Where", value: "Remote, hybrid, or on-site in Nairobi" },
    { label: "Mobile", value: "Kotlin, Jetpack Compose" },
    { label: "Backend", value: "Java, Spring Boot, REST, JWT, PostgreSQL" },
    { label: "Web", value: "React, Next.js, Tailwind CSS" },
    { label: "Also", value: "M-Pesa Daraja, Docker, Supabase, Python, Power BI" },
    { label: "Education", value: "BSc Applied Computer Science, Second Class Upper" },
  ],
  featured: ["makao-hub", "fanconnect-kenya", "glowke-beauty"], // the three projects shown under the doors
};

/* ---------- 2c. The four doors ----------
   Each door opens onto a list of what you do and the projects behind it.
   `projects` are slugs from the projects list. `extras` are smaller items without a case study. */
export const doors = [
  {
    key: "web",
    slug: "web-development",
    plate: "Web Development",
    color: "#2F6CC0",
    label: "Website",
    intro: "Business websites, online stores and landing pages, designed and built end to end: from the first sketch to the small details that make customers trust you and buy.",
    title: "Web Development",
    tagline: "Fast pages, real checkouts",
    checklist: [
      "Business websites and landing pages",
      "Online stores with M-Pesa checkout",
      "SEO set up from the first day",
      "Designed and tested on phones first",
      "Domain, hosting and launch handled",
    ],
    projects: ["glowke-beauty", "hifadhi-inventory"],
  },
  {
    key: "app",
    slug: "app-development",
    plate: "App Development",
    color: "#4A4D66",
    label: "Android app",
    intro: "Android apps and the backends behind them, designed and built end to end: from the first screen to M-Pesa payments, secure sign-in and the admin tools your team uses every day.",
    title: "App Development",
    tagline: "Native Android, backend included",
    checklist: [
      "Native Android apps in Kotlin and Jetpack Compose",
      "Spring Boot APIs on PostgreSQL",
      "Secure sign-in with rotating tokens",
      "M-Pesa STK Push with verified callbacks",
      "Admin tools for your team",
    ],
    projects: ["makao-hub", "fanconnect-kenya", "bikesend"],
  },
  {
    key: "systems",
    slug: "business-systems",
    plate: "Business Systems",
    color: "#8FC6A1",
    label: "Web system",
    intro: "Point of sale, inventory and management systems for hotels, shops and schools: software that runs the day-to-day work and gives owners reports they can act on.",
    title: "Business Systems",
    tagline: "Software that runs the shop floor",
    checklist: [
      "Point of sale and receipts",
      "Inventory, suppliers and reorder alerts",
      "Staff roles and permissions",
      "Subscription plans and billing",
      "Reports your team will actually read",
    ],
    projects: ["hotel-pos", "spare-parts-shop-system", "school-management-system"],
  },
  {
    key: "data",
    slug: "data-dashboards",
    plate: "Data & Dashboards",
    color: "#E0672C",
    label: "Dashboard",
    intro: "Data cleaned, analysed and turned into dashboards that answer real business questions: what sells, what it costs and where the next shilling should go.",
    title: "Data & Dashboards",
    tagline: "Numbers you can act on",
    checklist: [
      "Data cleaning and preparation",
      "Dashboards in Power BI, Tableau and Looker Studio",
      "KPI tracking and reporting automation",
      "Analysis in Python with Pandas and NumPy",
      "Clear findings for decision makers",
    ],
    projects: [],
    extras: [
      { name: "Business Sales Dashboard", text: "Found the best-selling products and the categories bringing in the most revenue.", tech: "Power BI, Excel" },
      { name: "Social Media Campaign Tracker", text: "Tracked click-through rates and return on investment to improve campaigns.", tech: "Looker Studio, SQL" },
      { name: "Call Center Dashboard", text: "Showed agent workload and resolution times to spot service bottlenecks.", tech: "Power BI" },
      { name: "Event Feedback Analysis", text: "Cleaned survey data, charted the findings and recommended improvements.", tech: "Python, Pandas" },
    ],
  },
];

/* ---------- 2d. My story (the timeline) ----------
   Two groups: Experience first, then Education. Newest first inside each group.
   `type` must be "Experience" or "Education". `year` is the big number shown while that entry is on screen. */
export const story = [
  {
    type: "Experience",
    year: 2026,
    period: "2026",
    role: "Android Developer",
    org: "Kocela",
    points: ["Contributed to Android app development in Kotlin, API integration, debugging and app maintenance."],
  },
  {
    type: "Experience",
    year: 2025,
    period: "Jul 2025 – Aug 2025",
    role: "Data Analytics Intern",
    org: "Future Interns",
    points: [
      "Analysed feedback and campaign data and built interactive dashboards.",
      "Cleaned data and reported KPIs for campaign and event planning.",
    ],
  },
  {
    type: "Experience",
    year: 2023,
    period: "2023 – Now",
    role: "Freelance full-stack developer",
    org: "Nairobi, working with clients anywhere",
    points: [
      "Web applications for clients, from the first plan to launch.",
      "Data cleaning, dashboards and reporting automation.",
    ],
  },
  {
    type: "Experience",
    year: 2022,
    period: "Apr 2022 – Jul 2022",
    role: "ICT Intern",
    org: "Kenya Airports Authority",
    points: ["Supported IT systems, solved staff issues and helped write technical documentation."],
  },
  {
    type: "Education",
    year: 2026,
    period: "2026",
    role: "Techsters Women Fellowship",
    org: "Data Science and Engineering, Class of 2026",
    points: ["Selected for a fellowship focused on data science and data engineering."],
  },
  {
    type: "Education",
    year: 2018,
    period: "2018 – 2022",
    role: "BSc Applied Computer Science",
    org: "KCA University",
    points: ["Information Security and Forensics. Second Class Honours, Upper Division."],
  },
];

/* ---------- 3. Services ---------- */
export const services = [
  {
    icon: "briefcase",
    title: "Business Websites",
    href: "/services/website-development-nairobi",
    text: "A clear, professional website that shows customers who you are, what you offer and how to reach you.",
  },
  {
    icon: "cart",
    title: "E-commerce Websites",
    href: "/services/ecommerce-website-kenya",
    text: "An online shop that lets customers browse, order and pay, so you can sell even while you sleep.",
  },
  {
    icon: "target",
    title: "Landing Pages",
    text: "A focused single page built for one goal: turning visitors from your ads or social media into enquiries.",
  },
  {
    icon: "calendar",
    title: "Booking Systems",
    text: "Let guests, clients or patients book and enquire online, with fewer missed calls and double bookings.",
  },
  {
    icon: "home",
    title: "Real Estate Websites",
    text: "Property listings with search, filters and enquiry buttons that connect buyers and tenants to you directly.",
  },
  {
    icon: "code",
    title: "Custom Web & Mobile Apps",
    href: "/services/web-app-development-kenya",
    text: "Web apps, Android apps and the backend and database behind them, built around the way your business actually works.",
  },
  {
    icon: "refresh",
    title: "Website Redesigns",
    text: "Give an outdated or slow website a fresh, modern look that works on phones and earns trust.",
  },
  {
    icon: "shield",
    title: "Website Maintenance",
    text: "Updates, backups, security checks and small changes, so your site stays fast and online.",
  },
];

/* ---------- 3b. Service pages (one page per search people actually type) ----------
   Each becomes its own page at /services/<slug>, with its own Google title and description.
   `projects` lists slugs from the projects list below, shown as proof on that page. */
export const landings = [
  {
    slug: "website-development-nairobi",
    keyword: "Website development in Nairobi",
    title: "Website Developer in Nairobi",
    description:
      "Fast, mobile-friendly business websites built in Nairobi. Clear written quote, WhatsApp and enquiry forms included, and SEO set up from day one.",
    h1: "Website development in Nairobi",
    intro:
      "A professional website gives customers a reason to trust you before they call. I build business websites in Nairobi that load fast on phones, explain what you do clearly and make it easy to contact you on WhatsApp, by phone or through a form.",
    points: [
      { title: "Designed for phones first", text: "Most visitors in Kenya arrive on a phone, so every page is laid out and tested on small screens first." },
      { title: "Built to be found", text: "Page titles, descriptions, structured data and a sitemap are set up so Google understands your business and your area." },
      { title: "Enquiries straight to you", text: "WhatsApp, call and quote-request buttons on every page, so interested customers reach you directly." },
      { title: "Yours to keep", text: "You own the domain and the content, and I show you how to update text, prices and photos." },
    ],
    projects: ["makao-hub", "glowke-beauty", "kenyan-restaurant"],
    faqs: [
      { q: "How long does a business website take in Nairobi?", a: "A simple site usually takes 1 to 2 weeks. Larger sites take 3 to 6 weeks, mostly depending on how quickly text and photos are ready." },
      { q: "Do you meet clients in person in Nairobi?", a: "Yes, I am based in Nairobi and can meet in person, or work fully by WhatsApp and video call if that suits you better." },
    ],
  },
  {
    slug: "web-app-development-kenya",
    keyword: "Web application development in Kenya",
    title: "Web App Developer in Kenya",
    description:
      "Custom web applications for Kenyan businesses: booking systems, POS, inventory, school and property management, built with React, Spring Boot and PostgreSQL.",
    h1: "Custom web application development in Kenya",
    intro:
      "When spreadsheets and WhatsApp groups stop keeping up, a custom system does. I build web applications for Kenyan businesses, from the screens your staff use to the server and database that keep your records accurate and secure.",
    points: [
      { title: "Built around how you work", text: "We map your real process first, then build the screens and rules around it." },
      { title: "Secure accounts and roles", text: "Owners, staff and customers each see only what they should, with short-lived sign-in tokens and audit logs." },
      { title: "Reliable data", text: "PostgreSQL with tracked database changes, so your records stay consistent as the system grows." },
      { title: "Admin tools included", text: "Back-office screens so your team can approve, review and report without touching the database." },
    ],
    projects: ["hotel-pos", "hifadhi-inventory", "school-management-system", "spare-parts-shop-system"],
    faqs: [
      { q: "What technology do you use for web apps?", a: "Usually React or Next.js for the screens, Spring Boot for the server and PostgreSQL for the database. I choose what fits your project and your budget." },
      { q: "Can my web app take subscriptions or payments?", a: "Yes. I build subscription plans and M-Pesa payments into systems, including checks so a payment is only marked paid once it is confirmed." },
    ],
  },
  {
    slug: "android-app-development-kenya",
    keyword: "Android app development in Kenya",
    title: "Android App Developer in Kenya",
    description:
      "Native Android apps in Kotlin for Kenyan businesses, connected to a secure backend, with M-Pesa payments and admin tools when you need them.",
    h1: "Android app development in Kenya",
    intro:
      "Most of your customers carry an Android phone. I build native Android apps in Kotlin, together with the backend and database they need, so the app and the system behind it are designed as one.",
    points: [
      { title: "Native and fast", text: "Kotlin and Jetpack Compose apps that feel at home on Android phones." },
      { title: "App and backend together", text: "One engineer builds the app, the API and the database, so nothing gets lost between teams." },
      { title: "Payments and notifications", text: "M-Pesa payment flows, in-app notifications and secure sign-in." },
      { title: "Ready to publish", text: "Signed release builds and help preparing your Google Play listing." },
    ],
    projects: ["fanconnect-kenya", "makao-hub", "bikesend"],
    faqs: [
      { q: "Do you build iPhone apps too?", a: "My focus is native Android, which most customers in Kenya use. For iPhone as well, we can discuss a web app that works on both, or plan an iOS version." },
      { q: "Can you publish my app on Google Play?", a: "Yes. I prepare the signed release build and help you set up your Google Play developer account and listing." },
    ],
  },
  {
    slug: "mpesa-integration-kenya",
    keyword: "M-Pesa integration for websites and apps",
    title: "M-Pesa Integration Developer, Kenya",
    description:
      "M-Pesa STK Push integration for websites, web apps and Android apps, with callback checks, reconciliation and admin review so payments add up.",
    h1: "M-Pesa integration for websites and apps",
    intro:
      "Customers in Kenya expect to pay with M-Pesa. I integrate Safaricom's Daraja API so a payment prompt reaches the customer's phone, and I build the checks that stop a wrong or duplicate payment from being marked as paid.",
    points: [
      { title: "STK Push checkout", text: "The customer enters their PIN on their own phone, with no card details needed." },
      { title: "Verified callbacks", text: "The amount must match and a receipt can only be used once, before anything is marked paid." },
      { title: "Reconciliation", text: "Payments without a confirmation are re-checked automatically, so nothing is left hanging." },
      { title: "Admin review", text: "Anything unusual goes to a review queue for your team instead of failing silently." },
    ],
    projects: ["fanconnect-kenya", "makao-hub"],
    faqs: [
      { q: "Do I need a Paybill or Till number?", a: "Yes. To receive real payments you need a Safaricom Paybill or Till number and Daraja API access. I can guide you through the process." },
      { q: "Can you add M-Pesa to my existing website?", a: "Usually yes. I review how your site is built and add a payment flow with a small server component to handle the M-Pesa confirmations." },
    ],
  },
  {
    slug: "ecommerce-website-kenya",
    keyword: "E-commerce website development in Kenya",
    title: "E-commerce Website Developer, Kenya",
    description:
      "Online shops for Kenyan businesses with product catalogues, carts, M-Pesa and card payments, and order notifications.",
    h1: "E-commerce website development in Kenya",
    intro:
      "Selling only through Instagram and WhatsApp means manual orders and endless price questions. I build online shops where customers browse, choose and pay with M-Pesa or card, and you get every order recorded.",
    points: [
      { title: "Catalogue and cart", text: "Products with categories, sizes and stock, and a simple checkout." },
      { title: "Local payments", text: "M-Pesa STK Push and card payments, depending on the provider you choose." },
      { title: "Orders you can track", text: "Order notifications and a dashboard to see what sold and what needs restocking." },
      { title: "Easy to manage", text: "Add products, change prices and update photos yourself." },
    ],
    projects: ["glowke-beauty", "hifadhi-inventory", "clothing-store"],
    faqs: [
      { q: "Can customers pay on delivery?", a: "Yes. Pay on delivery can sit alongside online payment, as I built into BikeSend." },
      { q: "Will my shop show up on Google?", a: "Every product page gets its own title, description and structured data, which helps Google list your products. Rankings also depend on competition and time." },
    ],
  },
];

/* ---------- 4. Concept projects ---------- */
/* Makao Hub and FanConnect are your own products (not client work). The rest are CONCEPT
   projects. When you finish real client work, add it to the top, set `concept: false`,
   give it a `badge` text, and fill in `liveUrl`. */
export const projects = [
  {
    slug: "makao-hub",
    featured: true,
    name: "Makao Hub",
    concept: false,
    badge: "My own product",
    industry: "Housing marketplace",
    tagline: "Rentals and roommates, without the scams", // short line under the name on the door pages
    tags: ["Verified listings", "Roommate matching", "M-Pesa payments"],
    highlights: ["Secure sign-in with RSA-signed JWT, refresh token rotation and rate limiting", "M-Pesa STK Push booking flow with rent and platform fee recorded separately", "Landlord identity and ownership checks, plus a staff admin website"], // engineering points recruiters look for
    clientType: "Own product (not a client project)",
    summary:
      "A Kenya-focused housing platform with verified rental listings, roommate matching and an AI house hunter, built to help people find a home without being scammed.",
    problem:
      "Finding a rental in Kenya is slow and risky. Listings are scattered, scams are common, and people who want to share a home have no safe way to find a compatible roommate.",
    solution:
      "One platform with a single login for tenants, roommate seekers, landlords and staff. Landlords are identity-verified, exact locations and contacts are protected, and roommates are matched on lifestyle compatibility.",
    features: [
      "Verified rental listings with landlord ID and ownership checks",
      "Roommate matching with a compatibility percentage",
      "Interactive map with protected exact locations",
      "Rental scam protection and in-app messaging",
      "M-Pesa payment flow for fees and bookings",
      "Staff admin website for verification and moderation",
    ],
    tech: ["Spring Boot (Java)", "PostgreSQL", "Android (Kotlin)", "Play Framework"],
    theme: { from: "#672D06", to: "#A0522D", accent: "#E2E2E2" },
    // Real app screens. Add `cover` and `screens` the same way to any other project.
    cover: { src: "/work/makao-hub/cover.webp", alt: "Makao Hub app: home detail, search and protected contact screens" },
    screens: [
      { src: "/work/makao-hub/renter-home.webp", alt: "Renter home with search and nearby homes", caption: "Find your next home" },
      { src: "/work/makao-hub/home-detail.webp", alt: "Home detail with price, verified landlord badge and amenities", caption: "Verified listing" },
      { src: "/work/makao-hub/contact-protected.webp", alt: "Paid unlock to reveal the host's phone number", caption: "Protected contact" },
      { src: "/work/makao-hub/verify-identity.webp", alt: "Identity verification with ID and selfie", caption: "Identity checks" },
      { src: "/work/makao-hub/roommate-preferences.webp", alt: "Roommate lifestyle preferences", caption: "Roommate matching" },
      { src: "/work/makao-hub/payment.webp", alt: "M-Pesa payment received and held until move-in", caption: "M-Pesa payment" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "fanconnect-kenya",
    featured: true,
    name: "FanConnect Kenya",
    concept: false,
    badge: "My own product",
    industry: "Events marketplace",
    tagline: "Events, stays and transport in one place", // short line under the name on the door pages
    tags: ["Event pages", "Booking requests", "M-Pesa STK Push"],
    highlights: ["REST API in Spring Boot and a native Android app in Kotlin and Jetpack Compose", "M-Pesa STK Push with callback verification, reconciliation and admin review", "Phone OTP sign-in and integration tests on embedded PostgreSQL"], // engineering points recruiters look for
    clientType: "Own product (not a client project)",
    summary:
      "An events platform for football, rugby, athletics, concerts and festivals, plus the stays, transport, food and tours around them.",
    problem:
      "Fans travelling to an event piece together tickets, accommodation and transport from social media posts and phone calls, with little way to know who is trustworthy.",
    solution:
      "A marketplace where approved businesses list services, fans send booking requests and pay by M-Pesa, and an admin team verifies businesses and events before anything goes public.",
    features: [
      "Event pages with official ticket links",
      "Listings for stays, transport, food, merchandise and tours",
      "Booking requests with M-Pesa STK Push (Safaricom sandbox)",
      "Fan community posts, comments and notifications",
      "Business dashboard with earnings and paid promotions",
      "Admin tools for approvals, reports and moderation",
    ],
    tech: ["Kotlin and Jetpack Compose", "Spring Boot", "PostgreSQL", "M-Pesa Daraja API"],
    theme: { from: "#064E3B", to: "#059669", accent: "#A7F3D0" },
    cover: { src: "/work/fanconnect-kenya/cover.webp", alt: "FanConnect Kenya app: event detail, home and discover screens" },
    screens: [
      { src: "/work/fanconnect-kenya/home.webp", alt: "Home screen with upcoming football, rugby and concert events", caption: "Upcoming events" },
      { src: "/work/fanconnect-kenya/discover.webp", alt: "Discover stays, transport, food and merchandise", caption: "Discover services" },
      { src: "/work/fanconnect-kenya/event-detail.webp", alt: "Event detail with official ticket links", caption: "Event and tickets" },
      { src: "/work/fanconnect-kenya/booking-request.webp", alt: "Booking request for a stay with dates and guests", caption: "Booking request" },
      { src: "/work/fanconnect-kenya/community.webp", alt: "Fan community feed for events", caption: "Fan community" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "hotel-pos",
    name: "Hotel POS",
    concept: false,
    badge: "My own product",
    industry: "Hospitality software",
    tagline: "Orders, kitchen and rooms on one system", // short line under the name on the door pages
    tags: ["Point of sale", "Kitchen orders", "Stock by outlet"],
    clientType: "Own product (not a client project)",
    summary:
      "A subscription point-of-sale and operations system for Kenyan hotels, restaurants and bars.",
    problem:
      "Hotels and bars often run orders, kitchen tickets, room service and stock on paper or separate tools, which causes mistakes and lost revenue.",
    solution:
      "One system that connects the till, the kitchen, room service and inventory, sold to businesses on monthly subscription plans.",
    features: [
      "Restaurant and bar point of sale",
      "Kitchen order flow",
      "Room service orders",
      "Inventory tracking",
      "Subscription plans for hotels",
    ],
    tech: ["React", "Spring Boot", "PostgreSQL"],
    theme: { from: "#7F1D1D", to: "#DC2626", accent: "#FECACA" },
    cover: { src: "/work/hotel-pos/cover.webp", alt: "Hotel POS menu and recipes screen with costs and margins" },
    desktop: [
      { src: "/work/hotel-pos/menu.webp", alt: "Menu with prices, kitchen stations, recipe costs and margins", caption: "Menu, recipes and margins" },
      { src: "/work/hotel-pos/pos.webp", alt: "Point of sale with restaurant table layout and open shift", caption: "Point of sale and tables" },
      { src: "/work/hotel-pos/inventory.webp", alt: "Stock on hand per outlet with reorder levels and value", caption: "Inventory by outlet" },
      { src: "/work/hotel-pos/tables.webp", alt: "Table setup with seats and assigned waiters", caption: "Tables and waiters" },
      { src: "/work/hotel-pos/staff.webp", alt: "Staff accounts with roles and manager PINs", caption: "Staff roles" },
      { src: "/work/hotel-pos/sign-in.webp", alt: "Hotel POS sign-in page", caption: "Sign in" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "hifadhi-inventory",
    name: "Hifadhi",
    concept: false,
    badge: "My own product",
    industry: "Business software",
    tagline: "Stock control on a monthly plan", // short line under the name on the door pages
    tags: ["Stock levels", "Reorder alerts", "Subscriptions"],
    clientType: "Own product (not a client project)",
    summary:
      "A stock and inventory management system that businesses subscribe to, so they always know what they have and what to reorder.",
    problem:
      "Many shops track stock in notebooks or spreadsheets, so they run out of popular items, overstock slow ones and cannot see where money is going.",
    solution:
      "A subscription system where each business manages its products and stock levels in one place, with plans to match the size of the business.",
    features: [
      "Product and stock management",
      "Stock level tracking",
      "Subscription plans for businesses",
    ],
    tech: ["React", "Spring Boot", "PostgreSQL"],
    theme: { from: "#1E3A8A", to: "#3B82F6", accent: "#DBEAFE" },
    cover: { src: "/work/hifadhi-inventory/cover.webp", alt: "Hifadhi inventory landing page" },
    desktop: [
      { src: "/work/hifadhi-inventory/landing.webp", alt: "Hifadhi landing page for Kenyan businesses", caption: "Landing page" },
      { src: "/work/hifadhi-inventory/features.webp", alt: "Hifadhi features: products, stock, point of sale, restock alerts", caption: "Features" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "spare-parts-shop-system",
    name: "Spare Parts Shop System",
    concept: false,
    badge: "My own product",
    industry: "Retail management",
    tagline: "Sales, stock and suppliers for parts shops", // short line under the name on the door pages
    tags: ["Point of sale", "Suppliers", "Profit reports"],
    clientType: "Own product (not a client project)",
    summary:
      "A web system for running a spare parts business: products, stock, sales, suppliers, expenses and reports.",
    problem:
      "A spare parts shop stocks thousands of small items. Without a system it is hard to know what sells, what is running low and what each supplier costs.",
    solution:
      "A single web platform that handles products, inventory, point of sale, suppliers and expenses, with reports on product performance.",
    features: [
      "Product catalogue and inventory",
      "Point of sale",
      "Supplier management",
      "Expense tracking",
      "Product performance analysis and reports",
    ],
    tech: ["React", "Spring Boot", "PostgreSQL"],
    theme: { from: "#374151", to: "#F59E0B", accent: "#FDE68A" },
    cover: { src: "/work/spare-parts-shop-system/cover.webp", alt: "Spare parts shop dashboard with sales, profit and low stock alerts" },
    desktop: [
      { src: "/work/spare-parts-shop-system/dashboard.webp", alt: "Dashboard with daily sales, gross profit, stock and low stock alerts", caption: "Dashboard" },
      { src: "/work/spare-parts-shop-system/pos.webp", alt: "Point of sale with parts in the cart and M-Pesa payment", caption: "Point of sale" },
      { src: "/work/spare-parts-shop-system/products.webp", alt: "Parts catalogue with cost, price, stock and status", caption: "Products" },
      { src: "/work/spare-parts-shop-system/inventory.webp", alt: "Inventory with stock value and low and out of stock parts", caption: "Inventory" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "school-management-system",
    name: "Darasa School Management",
    concept: false,
    badge: "My own product",
    industry: "Education software",
    tagline: "Fees, classes and reports for Kenyan schools", // short line under the name on the door pages
    tags: ["Students and classes", "Fee tracking", "M-Pesa Paybill"],
    clientType: "Own product (not a client project)",
    summary:
      "A subscription system for Kenyan primary and secondary schools, designed to be simple to use and good looking.",
    problem:
      "Schools often manage records, fees and communication across paper files and separate tools, which takes staff time and causes errors.",
    solution:
      "One system for running a school, sold on subscription plans, with schools paying through M-Pesa Paybill.",
    features: [
      "Built for Kenyan primary and secondary schools",
      "Subscription plans that match what each school pays for",
      "M-Pesa Paybill for subscription payments",
    ],
    tech: ["React", "Spring Boot", "PostgreSQL"],
    theme: { from: "#4C1D95", to: "#7C3AED", accent: "#DDD6FE" },
    cover: { src: "/work/school-management-system/cover.webp", alt: "Darasa school management dashboard" },
    desktop: [
      { src: "/work/school-management-system/dashboard.webp", alt: "School dashboard with students, teachers, attendance and fees collected", caption: "Dashboard" },
      { src: "/work/school-management-system/fees.webp", alt: "Fees page with invoiced, collected and outstanding totals and M-Pesa receipts", caption: "Fees and M-Pesa receipts" },
      { src: "/work/school-management-system/students.webp", alt: "Student list with class, guardian and fee balance", caption: "Students" },
      { src: "/work/school-management-system/attendance.webp", alt: "Daily attendance register with parent alerts", caption: "Attendance register" },
      { src: "/work/school-management-system/billing.webp", alt: "Subscription plans paid through M-Pesa Paybill", caption: "Plans and billing" },
      { src: "/work/school-management-system/sign-in.webp", alt: "Darasa sign-in page", caption: "Sign in" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "glowke-beauty",
    name: "GlowKE Beauty",
    concept: false,
    badge: "My own product",
    industry: "E-commerce",
    tagline: "Skincare and beauty, delivered across Kenya", // short line under the name on the door pages
    tags: ["Shop filters", "Shades and sizes", "M-Pesa checkout"],
    highlights: ["Product sizes and shades, each with its own price and stock", "M-Pesa STK Push and pay-on-delivery checkout", "Verified-buyer reviews, loyalty points, coupons and delivery zones, run in Docker"], // engineering points recruiters look for
    clientType: "Own product (not a client project)",
    summary:
      "An online beauty and skincare store for Kenya selling skincare, perfumes, hair care and makeup, with M-Pesa checkout and loyalty points.",
    problem:
      "Beauty shoppers in Kenya worry about fake products and often buy through social media, with no easy way to compare products, check stock or reorder.",
    solution:
      "A full online store where shoppers filter by skin type and concern, choose sizes and shades, pay with M-Pesa or on delivery, and earn points toward their next order.",
    features: [
      "Shop filters by category, brand, price, skin type and concern",
      "Product sizes and shades with their own price and stock",
      "M-Pesa STK Push and pay on delivery",
      "Reviews with a verified buyer label",
      "Loyalty points, coupons and delivery zones",
      "Admin panel for products, orders and stock",
    ],
    tech: ["React", "Spring Boot", "PostgreSQL", "M-Pesa Daraja", "Docker"],
    theme: { from: "#5a1f2a", to: "#b5566a", accent: "#F6E3E7" },
    cover: { src: "/work/glowke-beauty/cover.webp", alt: "GlowKE Beauty online store home page" },
    screens: [
      { src: "/work/glowke-beauty/m-home.webp", alt: "GlowKE home page on a phone", caption: "Home on mobile" },
      { src: "/work/glowke-beauty/m-shop.webp", alt: "Product grid on a phone with add to bag buttons", caption: "Shop on mobile" },
      { src: "/work/glowke-beauty/m-product.webp", alt: "Product page on a phone", caption: "Product on mobile" },
    ],
    desktop: [
      { src: "/work/glowke-beauty/home.webp", alt: "Store home page with hero, trust badges and categories", caption: "Home page" },
      { src: "/work/glowke-beauty/categories.webp", alt: "Shop by category and editor's picks", caption: "Categories and editor's picks" },
      { src: "/work/glowke-beauty/shop.webp", alt: "Shop page with category, brand, price and skin type filters", caption: "Shop with filters" },
      { src: "/work/glowke-beauty/product.webp", alt: "Product page with sizes, price and add to bag", caption: "Product page" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "bikesend",
    name: "BikeSend",
    concept: false,
    badge: "My own product",
    industry: "Delivery and logistics",
    tagline: "Package delivery by bicycle, cash on delivery", // short line under the name on the door pages
    tags: ["Live tracking", "Rider app", "Pay on delivery"],
    highlights: ["Customer and rider apps in Kotlin", "Live delivery tracking with a delivery PIN", "Admin operations dashboard with riders on a map"], // engineering points recruiters look for
    clientType: "Own product (not a client project)",
    summary:
      "A bicycle package-delivery app for Nairobi with a customer app, a rider app and an admin dashboard.",
    problem:
      "Short deliveries across Nairobi traffic are slow and expensive when they depend on motorbikes and cars.",
    solution:
      "A Bolt-style delivery service using bicycle riders, with cash on delivery as a payment option.",
    features: [
      "Customer app (Kotlin)",
      "Rider app",
      "Admin dashboard",
      "Cash on delivery",
      "Cloud database and file storage on Supabase",
    ],
    tech: ["Kotlin", "Spring Boot", "PostgreSQL (Supabase)", "Play Framework"],
    theme: { from: "#9A3412", to: "#F97316", accent: "#FFEDD5" },
    cover: { src: "/work/bikesend/cover.webp", alt: "BikeSend app: home map, live tracking and pay-on-delivery screens" },
    screens: [
      { src: "/work/bikesend/home-map.webp", alt: "Customer home with delivery zone map", caption: "Send a package" },
      { src: "/work/bikesend/live-tracking.webp", alt: "Live rider tracking with delivery PIN", caption: "Live tracking" },
      { src: "/work/bikesend/pay-on-delivery.webp", alt: "Choose pay now or pay on delivery, cash or M-Pesa", caption: "Pay on delivery" },
    ],
    desktop: [
      { src: "/work/bikesend/admin-overview.webp", alt: "Admin operations overview with riders map and live deliveries", caption: "Admin operations dashboard" },
    ],
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "kenyan-restaurant",
    name: "Mama Njeri's Kitchen",
    concept: true,
    industry: "Restaurant",
    clientType: "Independent restaurant (fictional)",
    summary:
      "A mobile-first restaurant website with a menu, photo gallery, table enquiries and one-tap WhatsApp ordering.",
    problem:
      "Many restaurants rely on social media posts and phone calls. Customers cannot easily see the menu, prices or opening hours, and orders get lost in messages.",
    solution:
      "A fast website with a clear digital menu, opening hours, a map and a WhatsApp button that opens a pre-written order message.",
    features: [
      "Digital menu with categories and prices in KES",
      "One-tap WhatsApp ordering",
      "Table reservation enquiry form",
      "Google Maps location and opening hours",
      "Photo gallery",
    ],
    tech: ["Next.js", "Tailwind CSS", "WhatsApp link integration"],
    theme: { from: "#7C2D12", to: "#EA580C", accent: "#FED7AA" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "property-listings",
    name: "Savanna Homes",
    concept: true,
    industry: "Real estate",
    clientType: "Property agency (fictional)",
    summary:
      "A property listings website with search, filters and direct enquiry buttons on every listing.",
    problem:
      "Agents share listings across several platforms, so buyers and tenants struggle to compare options and enquiries scatter.",
    solution:
      "One organised listings site where visitors filter by area, price and bedrooms, then contact the agent from the listing itself.",
    features: [
      "Filter by location, price and bedrooms",
      "Individual property pages with photo galleries",
      "Enquiry and WhatsApp buttons on every listing",
      "Featured properties section",
      "Easy for the agent to add new listings",
    ],
    tech: ["Next.js", "Tailwind CSS", "Structured listing data"],
    theme: { from: "#0F3D3E", to: "#0E7C66", accent: "#B7E4D8" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "boutique-hotel",
    name: "Lakeview Retreat",
    concept: true,
    industry: "Hotel and accommodation",
    clientType: "Boutique hotel (fictional)",
    summary:
      "A hotel website that shows rooms, amenities and makes it easy to check availability and enquire.",
    problem:
      "Guests choose where to stay based on photos and trust. A weak or outdated website sends them to booking platforms that charge the hotel commission.",
    solution:
      "An elegant website with room pages, an amenities overview and a direct enquiry form, encouraging guests to book straight with the hotel.",
    features: [
      "Room pages with galleries and rates",
      "Direct booking enquiry form",
      "Amenities and nearby attractions",
      "Mobile-friendly photo gallery",
      "Location map and contact details",
    ],
    tech: ["Next.js", "Tailwind CSS", "Booking enquiry form"],
    theme: { from: "#1E3A5F", to: "#2563EB", accent: "#BFDBFE" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "clothing-store",
    name: "Kitenge & Co.",
    concept: true,
    industry: "E-commerce",
    clientType: "Online clothing store (fictional)",
    summary:
      "An online clothing store with product pages, a cart and local payment options such as M-Pesa.",
    problem:
      "Selling only through Instagram means manual orders, constant questions about sizes and prices, and no record of what sold.",
    solution:
      "A proper online store where customers browse by category, choose sizes and pay with mobile money or card.",
    features: [
      "Product catalogue with categories and sizes",
      "Shopping cart and checkout",
      "M-Pesa and card payment ready",
      "Order notifications by email",
      "Simple product management for the owner",
    ],
    tech: ["Next.js", "Tailwind CSS", "Payment gateway integration"],
    theme: { from: "#581C87", to: "#C026D3", accent: "#F5D0FE" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "construction-company",
    name: "Ridgeline Builders",
    concept: true,
    industry: "Construction",
    clientType: "Construction company (fictional)",
    summary:
      "A credible company website that presents services, completed work and a quote request form.",
    problem:
      "Construction clients want proof that a company is established and reliable before they call. Without a website, serious clients move on.",
    solution:
      "A clean, authoritative website with services, a project gallery and a clear way to request a quotation.",
    features: [
      "Services overview",
      "Project gallery with before and after photos",
      "Request-a-quote form",
      "Company profile and certifications section",
      "Click-to-call button for mobile visitors",
    ],
    tech: ["Next.js", "Tailwind CSS", "Quote request form"],
    theme: { from: "#1F2937", to: "#D97706", accent: "#FDE68A" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
  {
    slug: "professional-services",
    name: "Okello & Partners",
    concept: true,
    industry: "Professional services",
    clientType: "Consulting or law firm (fictional)",
    summary:
      "A trustworthy website for a consultancy, law or accounting firm that books consultations online.",
    problem:
      "Professional firms win clients on credibility. A dated website or none at all makes a strong practice look small.",
    solution:
      "A calm, authoritative site that explains services clearly, introduces the team and makes booking a consultation simple.",
    features: [
      "Service and practice area pages",
      "Team profiles",
      "Consultation booking request",
      "Articles section for local SEO",
      "Clear contact and office location",
    ],
    tech: ["Next.js", "Tailwind CSS", "SEO-ready structure"],
    theme: { from: "#111827", to: "#4B5563", accent: "#E5E7EB" },
    liveUrl: null, // link to a live demo, e.g. "https://makaohub.netlify.app" (shows a Live demo button)
    repoUrl: null, // link to the code on GitHub, e.g. "https://github.com/shane-source/makao-hub" (shows a Code button)
  },
];

/* ---------- 5. Why work with me ---------- */
export const whyMe = [
  {
    title: "One engineer for the whole system",
    text: "I design the screens, write the server and set up the database, so nothing gets lost between a designer, a developer and a backend team.",
  },
  {
    title: "Payments Kenyan customers already use",
    text: "M-Pesa STK Push with the checks that stop wrong or duplicate payments from being marked as paid.",
  },
  {
    title: "Security from the first line",
    text: "Hashed codes, short-lived sign-in tokens, rate limits and audit logs are built in from the start, not added at the end.",
  },
  {
    title: "Phone first, on web and Android",
    text: "Most of your customers will use a phone, so every screen is designed for a small display first and tested there.",
  },
  {
    title: "Plain, regular communication",
    text: "You get a written scope, price and timeline before work starts, and progress updates while it is being built.",
  },
  {
    title: "Easy to keep running",
    text: "Organised code, tracked database changes and clear handover notes, so you or anyone you hire can maintain it later.",
  },
];

/* ---------- 5b. Engineering (the "behind the screen" section) ----------
   Every `proof` line comes from your real FanConnect and Makao Hub work.
   Keep it that way: only claim what you have actually built. */
export const engineering = [
  {
    title: "Screens that work on a phone first",
    text: "Web pages in React and Next.js, and native Android apps in Kotlin, so customers get the same experience wherever they open it.",
    proof: "FanConnect has a native Android app built with Jetpack Compose, and Makao Hub's mobile app is in Kotlin too.",
  },
  {
    title: "A server that enforces the rules",
    text: "Spring Boot APIs where the business rules live on the server, so a changed screen or a clever user cannot bypass them.",
    proof: "FanConnect's API covers sign-in, listings, bookings, payments, notifications and admin tools, with generated documentation.",
  },
  {
    title: "A database that stays organised",
    text: "PostgreSQL with versioned migrations, so every change to how your data is stored is tracked and repeatable.",
    proof: "Makao Hub and FanConnect both use Flyway migrations on PostgreSQL, and Makao Hub uses Supabase for the database and file storage.",
  },
  {
    title: "Payments that add up",
    text: "M-Pesa STK Push done carefully: the callback is verified, the amount must match and a receipt can be used only once.",
    proof: "Built and tested against Safaricom's Daraja sandbox in FanConnect, with a job that re-checks unconfirmed payments every minute.",
  },
  {
    title: "Security that is built in",
    text: "Short-lived sign-in tokens, rotating refresh tokens, rate limits and an audit log, so accounts and data stay protected.",
    proof: "Makao Hub and FanConnect both use JWT with refresh token rotation, and FanConnect stores one-time codes only as hashes.",
  },
  {
    title: "Back-office tools for your team",
    text: "Admin screens so your staff can approve, review and moderate without ever touching the database.",
    proof: "Both products include staff tools for verification, reports and payment review.",
  },
];

/* ---------- 6. Process ---------- */
export const processSteps = [
  { title: "Discovery", text: "We talk about your business, your customers and what you want the website to achieve." },
  { title: "Planning", text: "I map out the pages, content and features, and agree the scope and timeline with you." },
  { title: "Design", text: "You see the visual direction and layout before anything is built, and we refine it together." },
  { title: "Development", text: "I build and connect everything: pages, forms, payments and any integrations." },
  { title: "Testing", text: "Phones, tablets, desktops, forms, links and speed are all checked before launch." },
  { title: "Launch", text: "The site goes live on your domain and I walk you through how everything works." },
  { title: "Support", text: "Optional maintenance and improvements as your business grows." },
];

/* ---------- 7. Pricing (CHANGE THESE) ----------
   Prices are placeholders. Edit the numbers, features and notes freely.
   `kes` and `usd` are the "starting from" amounts. Use null for "Let's talk". */
export const pricing = {
  note: "Final price depends on the number of pages, features and content. Every project starts with a free conversation and a clear written quote.",
  plans: [
    {
      name: "Starter",
      description: "For small businesses that need a professional online presence.",
      kes: 25000,
      usd: 250,
      featured: false,
      features: [
        "Up to 5 pages",
        "Mobile-friendly design",
        "Contact form and WhatsApp button",
        "Basic SEO setup",
        "Google Maps and social links",
        "Launch support",
      ],
      cta: "Get a Free Quote",
    },
    {
      name: "Professional",
      description: "For businesses that need more pages, features and integrations.",
      kes: 60000,
      usd: 600,
      featured: true,
      features: [
        "Up to 12 pages",
        "Custom design for your brand",
        "Booking or enquiry system",
        "Blog or news section",
        "Advanced local SEO setup",
        "Payments or integrations (on request)",
        "30 days of free support",
      ],
      cta: "Start a Project",
    },
    {
      name: "Custom",
      description: "For businesses that need a custom web application or advanced functionality.",
      kes: null,
      usd: null,
      featured: false,
      features: [
        "Online stores and marketplaces",
        "Customer or admin dashboards",
        "User accounts and logins",
        "Payment and API integrations",
        "Ongoing development plan",
      ],
      cta: "Discuss Your Project",
    },
  ],
};

/* ---------- 8. Testimonials ----------
   Leave this EMPTY until you have real ones. When you get a real testimonial
   (with the client's permission), add it like this:
   { quote: "...", name: "Client Name", role: "Owner, Business Name" } */
export const testimonials = [];

export const clientExpectations = [
  {
    title: "A clear plan",
    text: "A written scope, timeline and price before any work begins.",
  },
  {
    title: "Regular updates",
    text: "You see progress as it happens and can give feedback at every stage.",
  },
  {
    title: "A website you control",
    text: "You own your domain and content, and I show you how to manage it.",
  },
];

/* ---------- 9. About (fill the placeholders) ---------- */
export const about = {
  headline: "A full-stack engineer who helps businesses build, launch and grow online.",
  paragraphs: [
    "I am a full-stack engineer. I build everything a business needs online: the website customers see, the backend and database behind it, and mobile apps when you need them. I work with small businesses, startups and professionals in Kenya and abroad.",
    "Before writing any code, I take time to understand your business, because good software starts with your goals, not with technology.",
    "I hold a BSc in Applied Computer Science from KCA University, specialising in Information Security and Forensics. I work as an Android developer, build web projects as a freelancer, and have a data analytics background with dashboards in Power BI and Python.",
  ],
  facts: [
    { icon: "pin", label: "Based in", value: "Nairobi, Kenya" },
    { icon: "calendar", label: "Experience", value: "Freelance since 2023, Android developer since 2024" },
    { icon: "code", label: "Focus", value: "Web, backend and Android apps" },
    { icon: "check", label: "Works with", value: "Clients in Kenya and worldwide" },
  ],
};

/* ---------- 9b. Résumé details (from your CV) ----------
   The PDF lives in /public. Replace that file when you update your CV. */
export const resume = {
  url: "/Mutisya-Sharon-Resume.pdf",
  experience: [
    { role: "Android Developer", org: "Kocela", period: "2026", text: "Contributed to Android app development, API integration, debugging and application maintenance." },
    { role: "Freelance Web Developer", org: "Nairobi, Kenya", period: "2023 to present", text: "Web applications for clients, plus data cleaning, dashboards and reporting automation." },
    { role: "Data Analytics Intern", org: "Future Interns", period: "Jul to Aug 2025", text: "Dashboards, data cleaning and KPI reporting for campaign and event data." },
    { role: "ICT Intern", org: "Kenya Airports Authority", period: "Apr to Jul 2022", text: "Supported IT systems, resolved staff issues and helped with technical documentation." },
  ],
  education: {
    degree: "BSc Applied Computer Science, KCA University",
    detail: "Information Security and Forensics. Second Class Honours, Upper Division. 2018 to 2022.",
  },
  certifications: [
    "Google Data Analytics Professional Certificate (Coursera)",
    "Google Cloud Platform Fundamentals (Coursera)",
    "Techsters Women Fellowship, Class of 2026 (Data Science and Engineering)",
  ],
  skills: [
    { group: "Languages", items: ["Kotlin", "Java", "JavaScript", "Python", "PHP", "SQL"] },
    { group: "Frontend", items: ["React.js", "Next.js", "Vue.js", "HTML5", "CSS3", "Tailwind CSS"] },
    { group: "Backend", items: ["Spring Boot", "Play Framework", "Node.js", "Express.js", "REST APIs"] },
    { group: "Mobile", items: ["Android development", "Kotlin"] },
    { group: "Data and reporting", items: ["Power BI", "Tableau", "Looker Studio", "Excel", "Pandas", "NumPy"] },
    { group: "Tools", items: ["Git", "GitHub", "Figma"] },
  ],
};

/* ---------- 10. FAQ ---------- */
export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on the number of pages and features. A simple business website starts from KES 25,000 (about USD 250), and larger sites or custom applications cost more. After a short chat about your needs, I send a clear written quote.",
  },
  {
    q: "How long does a website take?",
    a: "A simple website usually takes 1 to 2 weeks, and larger projects take 3 to 6 weeks. The biggest factor is how quickly we can get your text and photos together.",
  },
  {
    q: "Do you build websites for small businesses?",
    a: "Yes. Small businesses, startups and individual professionals are exactly who I build for. You do not need a big budget to look professional online.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. I can modernise the design, make it work well on phones, speed it up and improve how easily customers can contact you.",
  },
  {
    q: "Will my website work on phones?",
    a: "Yes. Every website I build is designed for phones first and tested on phones, tablets and computers.",
  },
  {
    q: "Can you help me with domain and hosting?",
    a: "Yes. I help you choose and register a domain (such as .co.ke or .com) and set up reliable hosting. You own the domain, and I do not lock you in.",
  },
  {
    q: "Can you add payments?",
    a: "Yes. I can connect payment options such as M-Pesa and card payments, depending on the provider you choose.",
  },
  {
    q: "Do you build Android apps?",
    a: "Yes. I build native Android apps in Kotlin, together with the backend and database behind them.",
  },
  {
    q: "Can you integrate M-Pesa STK Push?",
    a: "Yes. I integrate Safaricom's Daraja API with checks on every payment confirmation, so only verified payments are marked as paid.",
  },
  {
    q: "Can you maintain the website after launch?",
    a: "Yes. I offer maintenance for updates, backups, security checks and small content changes, so you do not have to worry about it.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes, if you want to. I can set the site up so you can change text, prices and photos easily, and I will show you how.",
  },
  {
    q: "Do you work with clients outside Kenya?",
    a: "Yes. I work with clients worldwide, communicate by email, WhatsApp and video call, and can quote in US dollars.",
  },
];

/* ---------- 11. Quote form options ---------- */
export const websiteTypes = [
  "Business website",
  "E-commerce website",
  "Landing page",
  "Booking system",
  "Real estate website",
  "Custom web application",
  "Website redesign",
  "Website maintenance",
  "Not sure yet",
];

export const budgetRanges = [
  "Under KES 25,000",
  "KES 25,000 - 60,000",
  "KES 60,000 - 150,000",
  "Above KES 150,000",
  "International (USD) project",
  "Not sure yet",
];

/* ---------- Helpers ---------- */
export const whatsappLink = (text = "Hello, I would like to discuss a website project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
