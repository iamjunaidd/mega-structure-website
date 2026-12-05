/* ==========================================================================
   SITE CONFIGURATION
   --------------------------------------------------------------------------
   ►► EDIT THIS FILE to update business details across the whole website. ◄◄

   Every phone link, WhatsApp button, email link, address, map, social icon,
   the enquiry-form service list, the project gallery and the structured
   data for Google (JSON-LD) are generated from the values below.

   Things you MUST update before going live are marked:  // TODO
   ========================================================================== */

window.SITE_CONFIG = {

  /* ---------- Business identity ---------- */
  businessName: "Mega Structure and Engineering Works",
  shortName: "Mega Structure",
  tagline: "Engineering Strength. Building Structures.",
  description:
    "Industrial and commercial metal fabrication in Kashipur, Uttarakhand: industrial sheds, prefabricated structures, factory and warehouse steel structures, MS gates, grills, rolling shutters, railings, staircases and custom fabrication.",

  /* Your live website address (no trailing slash). Used in structured data. */
  website: "https://www.your-domain.com", // TODO

  /* ---------- Contact ---------- */
  /* Shown on the website exactly as typed here. */
  phoneDisplay: "+91 98374 02412",
  /* Used for click-to-call. Country code + number, no spaces. */
  phone: "+919837402412",
  /* WhatsApp number: country code + number, digits only (no +, no spaces). */
  whatsapp: "919837402412",
  /* Leave empty ("") to hide email everywhere on the site. */
  email: "", // TODO (optional), e.g. "info@your-domain.com"
  /* Leave empty ("") to hide working hours. Example: "Mon – Sat: 9:00 AM – 7:00 PM" */
  hours: "", // TODO (optional)

  /* Default message pre-filled when someone taps a WhatsApp button. */
  whatsappMessage:
    "Hello Mega Structure and Engineering Works, I would like to enquire about a fabrication project.",

  /* ---------- Address ---------- */
  address: {
    line1: "Arya Nagar, Shop, Telephone Exchange Road",
    landmark: "Near Shankar Sweet",
    city: "Kashipur",
    district: "Udham Singh Nagar",
    state: "Uttarakhand",
    postalCode: "244713",
    country: "India",
    countryCode: "IN"
  },

  /* Areas you serve (used for Google structured data). Edit as needed. */
  areaServed: ["Kashipur", "Udham Singh Nagar", "Uttarakhand"],

  /* ---------- Google Maps ---------- */
  /* Text Google Maps searches for. Works without an API key. */
  mapQuery:
    "Telephone Exchange Road, Arya Nagar, Kashipur, Uttarakhand 244713",
  /* OPTIONAL, for an exact pin: open your business on Google Maps → Share →
     "Embed a map" → copy only the src="..." URL and paste it here. */
  mapEmbedUrl: "",
  /* OPTIONAL: your Google Business Profile link (maps.app.goo.gl/...). */
  mapsProfileUrl: "",

  /* ---------- Social media ---------- */
  /* Paste full profile URLs. Set any value to "" to hide that icon. */
  social: {
    facebook: "https://www.facebook.com/your-page", // TODO
    instagram: "https://www.instagram.com/your-profile", // TODO
    youtube: "", // e.g. "https://www.youtube.com/@your-channel"
    linkedin: "", // e.g. "https://www.linkedin.com/company/your-company"
    x: "" // e.g. "https://x.com/your-handle"
  },

  /* ---------- Enquiry form ---------- */
  /* EMPTY (default): the form opens WhatsApp with the enquiry pre-filled.
     OR paste a form-service endpoint (e.g. Formspree: https://formspree.io/f/xxxxxxx)
     to receive enquiries by email instead. See README.md. */
  formEndpoint: "",

  /* Services listed in the enquiry form drop-down and in structured data.
     Keep these names identical to the data-enquire attributes in index.html. */
  services: [
    "Industrial Shed Fabrication",
    "Prefabricated Industrial Structures",
    "Factory & Warehouse Steel Structures",
    "Industrial Machinery Fabrication",
    "Industrial Platforms & Structural Steel",
    "Racks & Storage Systems",
    "MS Gates & Designer Gates",
    "Metal Grills & Safety Grills",
    "Rolling Shutters",
    "Steel Railings & Staircases",
    "Steel & Iron Windows",
    "Aluminium Doors",
    "Pergolas & Outdoor Structures",
    "Metal Furniture",
    "Brass & Decorative Metal Work",
    "Custom Metal Fabrication",
    "Welding, Cutting, Fitting & Assembly",
    "Repair, Installation & Maintenance"
  ],

  /* ---------- Project gallery ---------- */
  /* Gallery filter categories: key → label + placeholder icon. */
  projectCategories: {
    sheds:    { label: "Industrial Sheds",         icon: "shed" },
    prefab:   { label: "Prefabricated Structures", icon: "prefab" },
    gates:    { label: "Gates & Grills",           icon: "gate" },
    shutters: { label: "Rolling Shutters",         icon: "shutter" },
    railings: { label: "Railings & Staircases",    icon: "stairs" },
    architectural: { label: "Windows, Pergolas & Furniture", icon: "pergola" },
    custom:   { label: "Custom Fabrication",       icon: "custom" }
  },

  /* Your project photos. To add a real photo:
       1. Put the image in assets/images/projects/
       2. Point "image" at it, and set a title and category.
     size: "wide" (2 columns), "tall" (2 rows) or leave it out.
     A missing image shows a styled placeholder automatically. */
  projects: [
    { title: "Industrial Shed Structure",      category: "sheds",    image: "assets/images/projects/industrial-shed-1.jpg", size: "wide" },
    { title: "Prefabricated Steel Structure",  category: "prefab",   image: "assets/images/projects/prefab-structure-1.jpg", size: "tall" },
    { title: "MS Designer Gate",               category: "gates",    image: "assets/images/projects/ms-gate-1.jpg" },
    { title: "Rolling Shutter Installation",   category: "shutters", image: "assets/images/projects/rolling-shutter-1.jpg" },
    { title: "Steel Staircase & Railing",      category: "railings", image: "assets/images/projects/staircase-railing-1.jpg", size: "tall" },
    { title: "Custom Fabricated Frame",        category: "custom",   image: "assets/images/projects/custom-fabrication-1.jpg" },
    { title: "Factory Shed Trusses & Roofing", category: "sheds",    image: "assets/images/projects/industrial-shed-2.jpg" },
    { title: "Safety Grill Fabrication",       category: "gates",    image: "assets/images/projects/safety-grill-1.jpg" },
    { title: "Prefabricated Site Structure",   category: "prefab",   image: "assets/images/projects/prefab-structure-2.jpg", size: "wide" },
    { title: "Commercial Rolling Shutter",     category: "shutters", image: "assets/images/projects/rolling-shutter-2.jpg" },
    { title: "Steel Balcony Railing",          category: "railings", image: "assets/images/projects/railing-2.jpg" },
    { title: "Machinery Base Fabrication",     category: "custom",   image: "assets/images/projects/custom-fabrication-2.jpg" },
    { title: "Steel Pergola",                  category: "architectural", image: "assets/images/projects/pergola-1.jpg", size: "wide" },
    { title: "Steel & Iron Window",            category: "architectural", image: "assets/images/projects/steel-window-1.jpg" },
    { title: "Metal Outdoor Furniture",        category: "architectural", image: "assets/images/projects/metal-furniture-1.jpg" }
  ]
};
