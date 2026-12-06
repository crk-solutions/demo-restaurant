import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Hours from "@/components/Hours";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Signature from "@/components/Signature";
import FamilyHall from "@/components/FamilyHall";
import Delivery from "@/components/Delivery";
import FloatingButtons from "@/components/FloatingButtons";
import { schemaType, site } from "@/lib/site";

/** Google "LocalBusiness" structured data, built from site.config.ts */
function StructuredData() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: site.name,
    description: site.seo.description,
    url: site.url,
    image: site.hero.image,
    telephone: site.contact.phone,
    ...(site.contact.email && { email: site.contact.email }),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address,
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    priceRange: "Rs",
    currenciesAccepted: "PKR",
    ...(sameAs.length && { sameAs }),
    ...(site.type !== "salon" && site.sections.menu && { hasMenu: `${site.url}/#menu` }),
    ...(site.reviews.length && !site.demoNotice && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (site.reviews.reduce((s, r) => s + r.rating, 0) / site.reviews.length).toFixed(1),
        reviewCount: site.reviews.length,
      },
    }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function Home() {
  const s = site.sections;
  return (
    <>
      <StructuredData />
      <Navbar />
      <main>
        <Hero />
        <Signature />
        {s.about && <About />}
        {s.menu && <Menu />}
        <FamilyHall />
        <Delivery />
        {s.gallery && site.gallery.length > 0 && <Gallery />}
        {s.reviews && site.reviews.length > 0 && <Reviews />}
        {s.hours && <Hours />}
        {s.contact && <ContactForm />}
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
