import { SiteProvider } from "@/components/site-provider";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Story } from "@/components/story";
import { MenuShowcase } from "@/components/menu-showcase";
import { FeaturedSpotlight } from "@/components/featured-spotlight";
import { LocationSection } from "@/components/location-section";
import { Newsletter } from "@/components/newsletter";
import { Footer } from "@/components/footer";
import { DiscountModal } from "@/components/discount-modal";
import { ContactModal } from "@/components/contact-modal";
import { OrderModal } from "@/components/order-modal";
import { CartDrawer } from "@/components/cart-drawer";

export default function Home() {
  return (
    <SiteProvider>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <section id="menu" className="scroll-mt-24 py-24">
          <MenuShowcase />
        </section>
        <FeaturedSpotlight />
        <LocationSection />
        <Newsletter />
      </main>
      <Footer />
      <DiscountModal />
      <ContactModal />
      <OrderModal />
      <CartDrawer />
    </SiteProvider>
  );
}