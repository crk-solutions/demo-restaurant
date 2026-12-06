import type { SiteConfig } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  CRK Solutions DEMO: restaurant.
 *  "Spice Route Kitchen" is a FICTIONAL restaurant used as a sales demo.
 *  All names, reviews, phone numbers and the address are made up.
 * ─────────────────────────────────────────────────────────────
 */

const img = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const siteConfig: SiteConfig = {
  type: "restaurant",
  name: "Spice Route Kitchen",
  tagline: "Charcoal BBQ, karahi & dum biryani in Bahadurabad",
  url: "https://crk-demo-restaurant.vercel.app",
  locality: "Bahadurabad, Karachi",

  colors: {
    primary: "#d9481c", // ember orange-red
    primaryText: "#ffffff",
    accent: "#f2a93b", // saffron gold
    background: "#140d0a", // charcoal
    surface: "#1e1410",
    text: "#f6ebdf",
  },

  seo: {
    title: "Spice Route Kitchen | BBQ, Karahi & Biryani in Bahadurabad, Karachi",
    description:
      "Charcoal BBQ, desi karahi and dum biryani in Bahadurabad, Karachi. Air-conditioned family hall, private dining and home delivery. See the full menu with prices.",
    keywords: [
      "BBQ restaurant Bahadurabad",
      "karahi Karachi",
      "biryani Bahadurabad",
      "family restaurant Karachi",
      "desi food delivery Karachi",
    ],
  },

  hero: {
    kicker: "Bahadurabad · Karachi",
    heading: "Fire, smoke & the flavours of Karachi",
    subheading:
      "Tikka and seekh straight off the coals, karahi cooked to order and slow dum biryani. Dine in our family hall or get it delivered hot to your door.",
    image: img("1632158930341-46604b637a0f", 2000),
    primaryButton: "Explore the menu",
    secondaryButton: "Order on WhatsApp",
    stats: [
      { value: "Charcoal", label: "BBQ, never gas" },
      { value: "120 seats", label: "Family hall" },
      { value: "35–50 min", label: "Home delivery" },
    ],
  },

  signature: {
    heading: "House favourites",
    intro: "The three dishes our regulars order every single time.",
    dishes: [
      {
        name: "Chicken Malai Boti",
        description: "Cream, cheese and green chilli marinade, grilled slowly over charcoal until smoky and soft.",
        price: 1450,
        image: img("1599487488170-d11ec9c172f0", 900),
      },
      {
        name: "Mutton Karahi",
        description: "Fresh mutton in tomato, ginger and green chilli, cooked to order in a sizzling iron karahi.",
        price: 3600,
        image: img("1742599361539-f096753d1100", 900),
      },
      {
        name: "Spice Route Dum Biryani",
        description: "Long-grain sella rice layered with spicy chicken, aloo and plum, sealed and slow cooked on dum.",
        price: 750,
        image: img("1631515242808-497c3fbd3972", 900),
      },
    ],
  },

  about: {
    heading: "A Karachi kitchen built around the fire",
    paragraphs: [
      "Spice Route Kitchen began with one rule: real charcoal, fresh meat every morning, and masalas ground in our own kitchen. No shortcuts, no frozen kebabs.",
      "Our karigars have spent years on Burns Road and Boat Basin grills. Today they cook for families, friends and late-night food lovers in the heart of Bahadurabad.",
    ],
    image: img("1705359573325-f2006d5e459f", 1200),
    highlights: ["Fresh halal meat daily", "Masalas ground in-house", "Family hall & private room", "Free parking"],
  },

  menu: {
    heading: "Our menu",
    intro: "All prices in PKR, inclusive of tax. Bread is served separately.",
    categories: [
      {
        name: "BBQ",
        items: [
          { name: "Chicken Tikka", price: 650, priceNote: "per piece", description: "Leg or chest, classic red masala", tag: "Popular" },
          { name: "Chicken Malai Boti", price: 1450, description: "10 pieces, creamy and mild" },
          { name: "Chicken Seekh Kabab", price: 1050, description: "4 skewers, with mint chutney" },
          { name: "Beef Seekh Kabab", price: 1150, description: "4 skewers, hand-minced" },
          { name: "Beef Behari Boti", price: 1550, description: "Thin-cut, papaya-tenderised, smoky", tag: "Spicy" },
          { name: "Reshmi Kabab", price: 1350, description: "Silky chicken mince with cream" },
          { name: "Mutton Chops", price: 2950, description: "4 pieces, marinated overnight" },
          { name: "Fish Tikka", price: 1850, description: "Boneless, with lemon & ajwain" },
          { name: "Spice Route BBQ Platter", price: 5950, description: "Tikka, malai boti, seekh, behari & chops. Serves 4", tag: "Best value" },
        ],
      },
      {
        name: "Karahi & Handi",
        items: [
          { name: "Chicken Karahi", price: 1950, variants: [{ label: "Half", price: 1950 }, { label: "Full", price: 3700 }], description: "Tomato, ginger, green chilli", tag: "Popular" },
          { name: "Chicken White Karahi", price: 2150, variants: [{ label: "Half", price: 2150 }, { label: "Full", price: 4100 }], description: "Yoghurt, cream & black pepper" },
          { name: "Mutton Karahi", price: 3600, variants: [{ label: "Half", price: 3600 }, { label: "Full", price: 6900 }], description: "Fresh mutton, cooked to order" },
          { name: "Mutton Namkeen Karahi", price: 6500, priceNote: "per kg", description: "Peshawari style, salt & pepper only" },
          { name: "Chicken Makhni Handi", price: 1850, description: "Boneless, rich butter & tomato gravy" },
          { name: "Daal Makhni", price: 950, description: "Slow-cooked overnight" },
        ],
      },
      {
        name: "Biryani & Rice",
        items: [
          { name: "Spice Route Dum Biryani", price: 750, description: "Single serving, chicken", tag: "Signature" },
          { name: "Family Biryani", price: 2600, description: "Chicken, serves 4, with raita & salad" },
          { name: "Mutton Biryani", price: 1150, description: "Single serving" },
          { name: "Beef Yakhni Pulao", price: 950, description: "Mild, aromatic, with shami kabab" },
          { name: "Zeera Rice", price: 450 },
        ],
      },
      {
        name: "Breads",
        items: [
          { name: "Plain Naan", price: 80 },
          { name: "Tandoori Roti", price: 50 },
          { name: "Roghni Naan", price: 150 },
          { name: "Kalonji Naan", price: 120 },
          { name: "Garlic Naan", price: 200, tag: "Popular" },
          { name: "Cheese Naan", price: 450 },
        ],
      },
      {
        name: "Drinks",
        items: [
          { name: "Mint Margarita", price: 450, tag: "Popular" },
          { name: "Fresh Lime", price: 350, description: "Sweet or salted" },
          { name: "Lassi", price: 400, description: "Sweet, salted or mango" },
          { name: "Peach Iced Tea", price: 450 },
          { name: "Doodh Patti Chai", price: 200 },
          { name: "Kashmiri Chai", price: 300 },
          { name: "Soft Drink (1.5 L)", price: 350 },
          { name: "Mineral Water (1.5 L)", price: 150 },
        ],
      },
      {
        name: "Desserts",
        items: [
          { name: "Gulab Jamun", price: 350, description: "2 pieces, served warm" },
          { name: "Shahi Kheer", price: 450, description: "In a clay pot" },
          { name: "Gajar ka Halwa", price: 550, description: "Winter special", tag: "Seasonal" },
          { name: "Kulfi Falooda", price: 500 },
        ],
      },
    ],
    footnote: "Large orders and dawat catering: message us at least 24 hours in advance.",
  },

  familyHall: {
    heading: "A family hall made for long dinners",
    intro:
      "Our first-floor family hall is fully air-conditioned and kept separate from the main dining area, so families can relax, take their time and enjoy the evening.",
    image: img("1766832255363-c9f060ade8b0", 1400),
    features: [
      { title: "120 seats", text: "Separate, air-conditioned family hall" },
      { title: "Private room", text: "Up to 25 guests for birthdays and dawats" },
      { title: "Kids welcome", text: "High chairs and a kids' menu" },
      { title: "Prayer area", text: "Clean, separate space for namaz" },
    ],
    cta: "Book a table or event",
    ctaMessage: "Hi Spice Route Kitchen! I'd like to book a table in the family hall.",
  },

  delivery: {
    heading: "Hot food, delivered fast",
    intro: "Our own riders deliver across central Karachi. Food is packed in sealed, insulated boxes so it arrives hot.",
    details: [
      { label: "Delivery time", value: "35–50 minutes" },
      { label: "Minimum order", value: "Rs 1,500" },
      { label: "Delivery fee", value: "Rs 150 (free above Rs 5,000)" },
      { label: "Payment", value: "Cash, card on delivery or bank transfer" },
    ],
    areas: [
      "Bahadurabad",
      "PECHS",
      "Tariq Road",
      "Shaheed-e-Millat",
      "KDA Scheme 1",
      "Dhoraji",
      "Jamshed Road",
      "Gulshan-e-Iqbal (Blocks 1–7)",
    ],
    note: "Delivery runs from 1:00 PM until 30 minutes before closing.",
  },

  gallery: [
    { src: img("1599487488170-d11ec9c172f0", 900), alt: "Chicken tikka skewers on the charcoal grill" },
    { src: img("1742599361539-f096753d1100", 900), alt: "Karahi with fresh green chilli" },
    { src: img("1756821752957-00bfcadc3748", 900), alt: "Fresh naan from the tandoor" },
    { src: img("1766832255363-c9f060ade8b0", 900), alt: "The family hall dining area" },
    { src: img("1656936632107-0bfa69ea06de", 900), alt: "Mint margarita and fresh lime" },
    { src: img("1716816211590-c15a328a5ff0", 900), alt: "Whole spices ground in our kitchen" },
  ],

  reviews: [
    { name: "Hira A. (sample)", rating: 5, text: "The malai boti was the softest I've had in Karachi. Family hall was clean and quiet, and the staff were very welcoming with the kids.", source: "Demo review" },
    { name: "Bilal S. (sample)", rating: 5, text: "Ordered the BBQ platter for six people. It arrived hot in 40 minutes and everything still tasted fresh off the grill.", source: "Demo review" },
    { name: "Mehwish R. (sample)", rating: 4, text: "Mutton karahi is excellent and properly spicy. It gets busy on weekends, so book ahead if you're coming with family.", source: "Demo review" },
    { name: "Fahad K. (sample)", rating: 5, text: "Celebrated my father's birthday in the private room. They set it up nicely and the dum biryani was a hit with everyone.", source: "Demo review" },
    { name: "Sana T. (sample)", rating: 5, text: "Garlic naan and behari boti is my go-to late-night order. Prices are fair for the portion size.", source: "Demo review" },
    { name: "Owais M. (sample)", rating: 4, text: "Great charcoal flavour on the seekh kababs. Parking was easy, which is rare in Bahadurabad.", source: "Demo review" },
  ],
  reviewsNote: "These are sample reviews written for this demo. The names and reviews are fictional.",

  hours: [
    { day: "Monday", hours: "12:30 PM – 1:00 AM" },
    { day: "Tuesday", hours: "12:30 PM – 1:00 AM" },
    { day: "Wednesday", hours: "12:30 PM – 1:00 AM" },
    { day: "Thursday", hours: "12:30 PM – 1:00 AM" },
    { day: "Friday", hours: "2:30 PM – 1:30 AM" },
    { day: "Saturday", hours: "12:30 PM – 2:00 AM" },
    { day: "Sunday", hours: "12:30 PM – 2:00 AM" },
  ],

  contact: {
    phone: "+92 300 1234567",
    whatsapp: "923001234567",
    whatsappMessage: "Hi Spice Route Kitchen! I'd like to place an order.",
    email: "hello@spiceroutekitchen.pk",
    address: "Ground floor, Alamgir Road, Block 3, Bahadurabad, Karachi",
    mapQuery: "Bahadurabad, Karachi",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
    googleReviews: "",
  },

  sections: {
    about: true,
    menu: true,
    gallery: true,
    reviews: true,
    hours: true,
    contact: true,
  },

  demoNotice: "Demo website. Spice Route Kitchen is a fictional restaurant created by CRK Solutions to show what we can build.",
  credit: true,
};

export default siteConfig;
