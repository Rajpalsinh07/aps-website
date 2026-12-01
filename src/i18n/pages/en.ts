/**
 * Page text for the translated pages (Home, Products, division and product
 * pages, Become a Dealer, Contact). Server-only: never sent to the browser
 * as a dictionary. Gujarati and Hindi mirror these keys in gu.ts / hi.ts.
 * Placeholders like {name} are filled by `fmt()`.
 */
export const pagesEn = {
  meta: {
    homeTitle: "APS – Adhesive Tapes, Packaging & Electrical Accessories",
    homeDescription:
      "APS makes adhesive tapes, packaging film and electrical accessories in Ahmedabad, Gujarat. Explore APS Enterprises and APS Industries and request a quote.",
    productsTitle: "All Products – Tapes, Packaging & Electrical",
    productsDescription:
      "Browse all APS products: masking, packing, foam, safety and PVC tapes, stretch film, plugs, bulb holders, gang boxes, cable clamps and conduit pipes.",
    dealerTitle: "Become an APS Dealer or Distributor",
    dealerDescription:
      "Partner with APS as a dealer, distributor, wholesaler or retailer for adhesive tapes, packaging film and electrical accessories. Send your enquiry on WhatsApp.",
    contactTitle: "Contact APS – Nava Naroda, Ahmedabad",
    contactDescription:
      "Call, WhatsApp or visit APS at Amarnath Estate, Dehgam Road, Nava Naroda, Ahmedabad 382330. Send a product or bulk enquiry.",
  },
  home: {
    eyebrow: "Manufacturer · Ahmedabad, Gujarat",
    titleLine1: "Reliable Products.",
    titleLine2: "Stronger Connections.",
    intro:
      "Discover adhesive tapes, packaging solutions and electrical accessories for everyday, commercial and industrial applications.",
    exploreProducts: "Explore Products",
    divisionsEyebrow: "Our business divisions",
    divisionsTitle: "Two divisions. One trusted name.",
    divisionsDescription:
      "APS works through two focused divisions, each with its own product range, brand and catalogue.",
    divisionCategories: "{division} categories",
    exploreFrom: "from {division}",
    featuredEyebrow: "Featured products",
    featuredTitle: "Products businesses rely on every day",
    featuredDescription: "A selection from our adhesive tape, packaging and electrical ranges.",
    viewAllProducts: "View all products",
    seeAllProducts: "See all products",
    aboutEyebrow: "About APS",
    aboutTitle: "Made in Ahmedabad for everyday business needs",
    readMore: "Read More",
    readMoreSr: "about APS",
    aboutImageAlt:
      "APS Self Adhesive Tape logo above the APS Enterprises and APS Industries division logos",
    industriesEyebrow: "Applications & industries",
    industriesTitle: "Where APS products are used",
    industriesDescription:
      "From sealing cartons to wiring buildings, our products support packaging, construction, electrical and industrial work.",
    whyEyebrow: "Why choose APS",
    whyTitle: "A dependable partner for your business",
    cataloguesEyebrow: "Product catalogues",
    cataloguesTitle: "Download the full range as PDF",
    viewAllCatalogues: "View all catalogues",
    ctaEyebrow: "Let's talk",
    ctaTitle: "Need tapes, packaging or electrical accessories?",
    ctaText:
      "Tell us the products and quantities you need. Our team will share product details and a quotation on WhatsApp or by phone.",
    whatsappUs: "WhatsApp Us",
    dealerLine: "Wholesaler, retailer or distributor?",
    dealerLink: "Become an APS dealer",
    callUs: "Call us",
    visitUs: "Visit us",
    getDirections: "Get directions",
  },
  products: {
    eyebrow: "Our products",
    title: "Products",
    description:
      "Adhesive tapes and packaging from APS Enterprises, and electrical products and accessories from APS Industries. Search the full range or filter by division and category.",
    browseByDivision: "Browse by division",
    listingLabel: "products",
  },
  division: {
    catalogueButton: "Product catalogue",
    listingLabel: "{division} products",
    catalogueEyebrow: "Catalogue",
    catalogueTitle: "The full {division} range in one PDF",
    catalogueText:
      "Open the catalogue in your browser, or download it to share with your purchase team.",
    otherDivision: "Other division",
    alsoFrom: "Also from APS",
    explore: "Explore {division}",
  },
  product: {
    keyFeatures: "Key features",
    whatsapp: "WhatsApp",
    bulkNote: "Wholesale, dealer and bulk enquiries welcome. Prices are shared on request.",
    downloadCatalogue: "Download the {division} catalogue ({size})",
    overview: "Product overview",
    whyChooseIt: "Why choose it",
    specifications: "Specifications",
    specificationsCaption: "{name} specifications",
    specsSource: "As listed in the APS product catalogue.",
    colours: "Colours",
    sizes: "Sizes",
    applications: "Applications",
    needSizeTitle: "Need a specific size or quantity?",
    needSizeText:
      "Tell us what you need and our team will confirm availability, packing and pricing.",
    relatedEyebrow: "You may also need",
    relatedTitle: "Related products",
    allDivisionProducts: "All {division} products",
    specLabels: {
      Length: "Length",
      Width: "Width",
      Thickness: "Thickness",
    } as Record<string, string>,
  },
  catalogue: {
    pages: "{pages} pages · {size}",
    view: "View Catalogue",
    viewSr: "(PDF, opens in a new tab)",
    download: "Download PDF",
  },
  dealer: {
    eyebrow: "Partner with us",
    title: "Become an APS Dealer",
    description:
      "We welcome wholesalers, retailers, distributors and dealers who want to offer APS adhesive tapes, packaging and electrical products to their customers.",
    sendEnquiry: "Send a dealer enquiry",
    portfolioEyebrow: "Product portfolio",
    portfolioTitle: "Two ranges for your customers",
    portfolioDescription: "Partner for one division or both.",
    viewDivisionProducts: "View {division} products",
    opportunitiesEyebrow: "Opportunities",
    opportunitiesTitle: "Who we work with",
    partners: [
      {
        title: "Wholesalers",
        text: "Stock fast-moving tapes, film and electrical accessories for your trade customers.",
      },
      { title: "Distributors", text: "Represent APS products in your city or region." },
      {
        title: "Retailers",
        text: "Offer APS packaging, tape and electrical products in your shop.",
      },
      { title: "Dealers", text: "Supply APS products to contractors, workshops and businesses." },
    ],
    processEyebrow: "How it works",
    processTitle: "Four simple steps",
    step: "Step {n}: ",
    steps: [
      {
        title: "Send your enquiry",
        text: "Fill in the form below. It opens WhatsApp with your details ready to send.",
      },
      {
        title: "Talk to our team",
        text: "We call or message you to understand your business and area.",
      },
      {
        title: "Product and terms details",
        text: "We share the product range, pricing and partnership terms.",
      },
      { title: "Start the partnership", text: "Place your first order and grow with APS." },
    ],
    formEyebrow: "Dealer enquiry",
    formTitle: "Tell us about your business",
    formDescription:
      "Fields marked * are required. Your details go straight to our WhatsApp; nothing is stored on this website.",
    preferToTalk: "Prefer to talk?",
    call: "Call {phone}",
  },
  contact: {
    eyebrow: "Contact us",
    title: "Contact APS",
    description: "Call, WhatsApp or send us a message about products, quotations or dealership.",
    detailsLabel: "Contact details and form",
    callUs: "Call us",
    whatsapp: "WhatsApp",
    chat: "Chat with our team",
    email: "Email",
    address: "Our address",
    getDirections: "Get directions",
    hours: "Business hours",
    formEyebrow: "Send a message",
    formTitle: "How can we help?",
  },
};
