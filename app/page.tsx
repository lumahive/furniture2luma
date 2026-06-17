import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import CollectionSection from "./components/CollectionSection";
import AdvantagesSection from "./components/AdvantagesSection";
import CustomSection from "./components/CustomSection";
import GallerySection from "./components/GallerySection";
import CTASection from "./components/CTASection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import StickyWA from "./components/StickyWA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionSection />
        <AdvantagesSection />
        <CustomSection />
        <GallerySection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <StickyWA />
    </>
  );
}
