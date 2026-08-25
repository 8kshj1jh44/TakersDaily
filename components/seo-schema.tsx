const schema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": "https://takersdaily.com/#business",
  name: "Takers Daily",
  slogan: "We let the drinks do the talking.",
  description:
    "We let the drinks do the talking. Artisanal matcha specials, cold brews, and salted foam creations. Open until 9 PM.",
  url: "https://takersdaily.com",
  telephone: "+63-2-555-0100",
  priceRange: "₱₱",
  currenciesAccepted: "PHP",
  hasMap: "https://www.google.com/maps/place/Sanol+Eatery/@8.492635,123.8004581",
  paymentAccepted: "Cash, Credit Card, Debit Card, GCash",
  servesCuisine: ["Matcha", "Cold Brew Coffee"],
  image: [
    "https://takersdaily.com/og-image.jpg",
    "https://takersdaily.com/og-image-square.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Loboc Lower",
    addressLocality: "Oroquieta City",
    addressRegion: "Misamis Occidental",
    addressCountry: "PH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 8.492635,
    longitude: 123.8004581,
  },
  hasMenu: {
    "@type": "Menu",
    url: "https://takersdaily.com/#menu",
    name: "Takers Daily Menu",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Matcha Classics",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Matcha Latte", offers: { "@type": "Offer", price: "140", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Spanish Matcha Latte", offers: { "@type": "Offer", price: "150", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Vanilla Matcha Latte", offers: { "@type": "Offer", price: "160", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Coconut Matcha Americano", offers: { "@type": "Offer", price: "160", priceCurrency: "PHP" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Matcha Specials (Cloud Series)",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Purple Ube Cloud", offers: { "@type": "Offer", price: "170", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Salted Vanilla Cloud", offers: { "@type": "Offer", price: "170", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Yellow Mango Cloud", offers: { "@type": "Offer", price: "175", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Red Strawberry Cloud", offers: { "@type": "Offer", price: "175", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Green Coconut Matcha Cloud", offers: { "@type": "Offer", price: "185", priceCurrency: "PHP" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Cold Brew Coffee",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Americano", offers: { "@type": "Offer", price: "90", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Vanilla Americano", offers: { "@type": "Offer", price: "110", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Vanilla Latte", offers: { "@type": "Offer", price: "120", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Spanish Latte", offers: { "@type": "Offer", price: "125", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Salted Vanilla Cloud Americano", offers: { "@type": "Offer", price: "145", priceCurrency: "PHP" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "No Caffeine Specials",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Strawberry Milk Salted Foam", offers: { "@type": "Offer", price: "140", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Mango Milk Salted Foam", offers: { "@type": "Offer", price: "140", priceCurrency: "PHP" } },
          { "@type": "MenuItem", name: "Ube Milk Salted Foam", offers: { "@type": "Offer", price: "130", priceCurrency: "PHP" } },
        ],
      },
    ],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/takersdaily/",
    "https://www.facebook.com/profile.php?id=61589194859283",
  ],
};

export function SeoSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}