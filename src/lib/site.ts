import site from "@site";

export { site };

/** "Rs 1,250" */
export function formatPKR(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function whatsappLink(message = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function phoneLink() {
  return `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
}

export const labels = {
  menu: site.type === "salon" ? "Services" : "Menu",
  menuCta: site.type === "salon" ? "See services" : "See the menu",
  order: site.type === "salon" ? "Book on WhatsApp" : "Order on WhatsApp",
};

/** Navbar links for the sections that are switched on. */
export function navLinks() {
  const links: { href: string; label: string }[] = [];
  if (site.sections.about) links.push({ href: "#about", label: "Our story" });
  if (site.sections.menu) links.push({ href: "#menu", label: labels.menu });
  if (site.familyHall) links.push({ href: "#family-hall", label: "Family hall" });
  if (site.delivery) links.push({ href: "#delivery", label: "Delivery" });
  if (site.sections.reviews && site.reviews.length) links.push({ href: "#reviews", label: "Reviews" });
  if (site.sections.hours) links.push({ href: "#visit", label: "Visit us" });
  return links;
}

export const schemaType = {
  restaurant: "Restaurant",
  cafe: "CafeOrCoffeeShop",
  salon: "BeautySalon",
}[site.type];
