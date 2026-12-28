// English copy (default locale, served at /). Arrays are lines: components join them with <br>.

const en = {
  titles: {
    home: 'Rasa Group Global - The Future of Gastronomy',
    about: 'About - Rasa Group Global',
    contact: 'Contact - Rasa Group Global',
    imprint: 'Imprint - Rasa Group Global',
    fallback: 'Rasa Group Global',
  },
  descriptions: {
    home: "We don't build cafés. We build the future of gastronomy—combining Indonesian heritage, German engineering precision, and a scalable tech ecosystem.",
    about: 'Learn about Rasa Group Global, a flagship brand of Rasa Global Investment L.L.C., our brands and intellectual property, and our core leadership team.',
    contact: 'Get in touch with Rasa Group Global to learn more about franchise partnerships, locations, and our scalable gastronomy ecosystem.',
    imprint: 'Legal notice (imprint) of Rasa Group Global.',
    fallback: "We don't build cafés. We build the future of gastronomy.",
  },
  nav: {
    pages: ['Home', 'About', 'Contact'],
    menu: 'Menu',
    close: 'Close',
    homeAria: 'Rasa Group Global home',
  },
  hero: {
    headline: ['We don’t build cafés.', 'We build the future', 'of gastronomy.'],
  },
  intro: {
    /** "{pre}<b>{brand}</b>{post}" */
    text: {
      pre: '',
      brand: 'Rasa Group Global',
      post: ' combines Indonesian coffee origins, precision brewing equipment, and connected hospitality software in one scalable concept.',
    },
    cta: 'Become a Partner',
  },
  brands: {
    heading: 'Our Brands',
    moreInfo: 'more info',
    showFront: 'show front',
    items: [
      {
        tagline: 'Signature Crafted',
        text: 'Our matcha is finely milled to preserve its natural vibrant green color, smooth aroma, and clean umami taste. Crafted for repeatable preparation in every cup.',
      },
      {
        tagline: 'Addicted to Quality',
        text: 'Rasa Kopi is built on uncompromising bean quality, precise brewing, and honest flavor expression. Every origin is carefully curated, processed to high standards, and roasted to highlight its natural character.',
      },
      {
        tagline: 'Taste of Authenticity',
        text: 'Rasa Indonesia brings home-style Indonesian comfort dishes to an international audience, inspired by authentic regional recipes.',
      },
    ],
  },
  story: {
    heading: ['Not just another franchise.', 'A scalable infrastructure.'],
    text: [
      'Structured planning and clear workflows for every café.',
      'We invest your entry fee in your café: in planning, design and opening.',
      'Strong partners make a strong network.',
    ],
  },
  heritage: {
    heading: 'Coffees from Indonesia, sourced directly',
    text: 'While the market is flooded with concepts from Vietnam or Thailand, Rasa holds the keys to the "Hidden Jewel" : Indonesia.',
    features: [
      {
        title: 'Exclusive Access',
        text: 'We hold exclusive distribution rights for Europe, Türkiye and the GCC for the products of the partner plantations we work with.',
      },
    ],
  },
  ecosystem: {
    heading: ['The Digital Ecosystem', 'Connected by Design'],
    /** The break only shows on desktop. */
    text: [
      'We are a hospitality concept powered by our own software ecosystem',
      ' that connects operations, ordering, and customer loyalty in one platform.',
    ],
    cards: [
      {
        title: 'Rasa Wallet',
        text: 'Your guests pay with their wallet in the Rasa App.',
      },
      {
        title: 'Connected Promotions (Planned)',
        text: 'Rundum connects seasonal offers and menu updates with the café’s ordering app, with AI-assisted promotions planned for 2027.',
      },
      {
        title: 'The Subscription Model',
        text: 'With digital memberships and prepaid passes in the Rasa App, guests come back regularly and build lasting loyalty.',
      },
      {
        title: 'App-First Ordering',
        text: 'Guests can order and pay directly on their smartphone, reducing counter hardware complexity alongside dedicated self-order terminals (POS with TSE planned for Q1 2027).',
      },
    ],
  },
  retail: {
    heading: ['Retail Innovation', 'Beyond the Café Counter'],
    text: 'Guests can take Rasa flavors home alongside their café visit.',
    boxes: [
      {
        title: 'Home Brewing',
        text: 'Single-origin coffee beans and brew formats in our online shop extend the café experience into everyday home brewing.',
      },
      { title: 'In-Store Retail', text: 'Glassware, tumblers, and retail coffee complement daily hospitality service.' },
    ],
  },
  process: {
    heading: ['Engineered Consistency', 'Clear Bar Workflows'],
    text: 'Consistent café quality depends on clear workflows. Standardized equipment and documented recipes make onboarding straightforward.',
    steps: [
      { title: 'THE UNICA PRO', text: 'Commercial espresso technology engineered for stable, repeatable extraction parameters.' },
      { title: 'DOCUMENTED CONSISTENCY', text: 'Saved extraction parameters keep pressure and temperature steady (cloud recipe sync planned).' },
      {
        title: 'RESULT',
        text: 'Clear recipes and documented preparation help partner cafés serve consistent quality.',
      },
    ],
    cta: 'Become a Partner',
    showPhoto: 'Show photo',
  },
  school: {
    /** The break is hidden on phone. */
    heading: ['Gastro Business School ', 'Structured Onboarding'],
    /** The break only shows on desktop. */
    text: ['Structured training and shared playbooks guide partner teams ', 'through café launch and everyday operations.'],
    cards: [
      { title: 'Onboarding & Exchange', text: 'Guided preparation on operations, marketing, and store management (partner sessions in preparation).' },
      { title: 'Community', text: 'You are never alone. Shared playbooks and planned partner exchange help prevent avoidable mistakes.' },
      { title: 'Effect', text: 'Structured onboarding gives career changers clear processes from day one.' },
    ],
  },
  strategic: {
    heading: ['Strategic Capital', 'Reinvestment'],
    /** The break only shows on desktop. */
    text: [
      'A significant portion of your entrance fee is immediately reinvested into your location to ensure a seamless launch. This includes:',
    ],
  },
  receive: {
    items: [
      { title: 'Bespoke Interior Design.', text: 'Individualized spatial planning for your location.' },
      { title: 'Premium Launch Kit.', text: 'Initial stock of coffee, matcha, cacao, and tea, plus branded staff apparel.' },
      { title: 'Operational Support.', text: 'Onsite onboarding and launch marketing support during opening week.' },
    ],
    /** Scroll Text Distortion words on each panel image. */
    words: [
      { phone: ['Bespoke', ' Interior', 'Design.'], other: ['Bespoke', ' Interior', 'Design.'] },
      { phone: ['Premium', 'Launch Kit'], other: ['Premium', 'Launch Kit.'] },
      { phone: ['Operational', 'Support.'], other: ['Operational', 'Support.'] },
    ],
  },
  unica: {
    heading: 'Precision Requires the Right Equipment',
    text: 'Powered by the Unica Pro, a professional espresso machine built for precision and consistency in commercial environments. The machine supports stable extraction parameters, helping each cup deliver a reliable flavor profile.',
    tiles: [
      'Thermal stability for consistent brewing',
      'Balanced pressure delivery',
      'Commercial-grade durability',
      'Optimized workflow for professional teams',
      'Precise extraction control',
    ],
    cta: 'View Machine',
  },
  pourOver: {
    badge: ['Repeatable Profiles.', 'Clear Recipes.'],
    heading: 'Precision Pour-Over. Aimed at Consistency.',
    text: 'Instead of guesswork, we rely on documented brew profiles. Controlling temperature, flow rate, and bloom parameters helps teams aim for consistent cup quality.',
    cta: 'Become a Partner',
  },
  team: {
    heading: ['The Core Team', 'Expertise & Ownership'],
    text: 'Behind Rasa, there is no anonymous board.',
    cta: 'See about us',
    readMore: 'Read more about',
    close: 'Close',
  },
  cta: {
    chip: 'Get started today',
    title: 'Discover the Rasa Group Experience',
    button: 'Become a Franchise Partner',
  },
  footer: {
    columns: ['Main Pages', 'Social media', 'Contact & other'],
    pages: ['Homepage', 'Our brand', 'story', 'start kit', 'Team'],
    contact: 'Contact',
    imprint: 'Imprint',
    privacy: 'Privacy Policy',
    copyright: '© 2026 Rasa Group Global. All rights reserved. Rasa Group Global is a brand of Rasa Global Investment L.L.C.',
  },
  about: {
    eyebrow: 'About us',
    title: 'Ownership & Intellectual Property',
    company: 'Rasa Global Investment',
    /** "{pre}<b>{company}</b>{mid}<b>{owner}</b>{post}" */
    ownership: {
      pre: 'Rasa Group Global is the flagship brand of ',
      company: 'Rasa Global Investment L.L.C',
      mid: '., a company solely owned and led by ',
      owner: 'Osman Gedik.',
      post: '',
    },
    ip: 'We protect our brand identity through trademark filings with the European Union Intellectual Property Office (EUIPO). Some of our marks are registered; others are still in examination. We use the word “registered” only for a mark that is registered.',
    cta: 'Become a Partner',
    /** Framer keeps the trailing space of the first line, which nudges it left. */
    firstYearNote: 'What a café earns depends on its location, its size and the partner’s own work. We talk about figures only in a personal conversation, with the full context.',
    stats: ['Flagship Café · Maxvorstadt', 'Partner Plantations · Indonesia'],
    ownCreations: 'Single-Origin Beans & Matcha',
    teamHeading: ['The Core Team', 'Expertise & Ownership'],
    teamText: 'Behind Rasa, there is no anonymous board.',
  },
  contact: {
    eyebrow: 'Contact us',
    title: 'Get in touch',
    heading: 'We’re here to help you',
    /** Name, Email, Phone, Subject. */
    fields: [
      { label: 'Name*', placeholder: 'Your name' },
      { label: 'Email*', placeholder: 'Email address' },
      { label: 'Phone*', placeholder: 'Phone number' },
      { label: 'Subject*', placeholder: 'Subject' },
    ],
    message: { label: 'How we can help?', placeholder: 'Type your message here...' },
    submit: 'Submit',
    sent: 'Thank you',
    error: 'Something went wrong',
  },
  imprint: {
    title: 'Imprint',
    phone: 'Phone',
    email: 'Email',
    vatId: 'VAT ID',
    authority: 'Competent supervisory authority for audiovisual media services',
    dispute: 'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
  },
  notFound: {
    title: 'Page not found',
    back: 'Back to home',
  },
}

export type Dict = typeof en
export default en
