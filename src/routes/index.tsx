import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Categories } from "@/components/landing/Categories";
import { ProductsByCategory } from "@/components/landing/ProductsByCategory";
import { BridalBanner } from "@/components/landing/BridalBanner";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { BrandStory } from "@/components/landing/BrandStory";
import { Testimonials } from "@/components/landing/Testimonials";
import { FestiveBanner } from "@/components/landing/FestiveBanner";
import { InstagramGrid } from "@/components/landing/InstagramGrid";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { MobileBottomNav } from "@/components/landing/MobileBottomNav";
import { ImagePreviewModal } from "@/components/landing/ImagePreviewModal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-ivory pb-16 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <ProductsByCategory />
        <BridalBanner />
        <WhyChooseUs />
        <BrandStory />
        <Testimonials />
        <FestiveBanner />
        <InstagramGrid />
        <Contact />
      </main>
      <Footer />
      <MobileBottomNav />
      {/* Global modals */}
      <ImagePreviewModal />
    </div>
  );
}
