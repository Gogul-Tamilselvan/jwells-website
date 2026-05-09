import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Categories } from "@/components/landing/Categories";
import { NewArrivals } from "@/components/landing/NewArrivals";
import { BridalBanner } from "@/components/landing/BridalBanner";
import { BestSellers } from "@/components/landing/BestSellers";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { BrandStory } from "@/components/landing/BrandStory";
import { Testimonials } from "@/components/landing/Testimonials";
import { FestiveBanner } from "@/components/landing/FestiveBanner";
import { InstagramGrid } from "@/components/landing/InstagramGrid";
import { Newsletter } from "@/components/landing/Newsletter";
import { Footer } from "@/components/landing/Footer";
import { MobileBottomNav } from "@/components/landing/MobileBottomNav";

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
        <NewArrivals />
        <BridalBanner />
        <BestSellers />
        <WhyChooseUs />
        <BrandStory />
        <Testimonials />
        <FestiveBanner />
        <InstagramGrid />
        <Newsletter />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
