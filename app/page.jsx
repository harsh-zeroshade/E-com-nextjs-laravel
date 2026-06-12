import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { ProductRail } from "@/components/home/ProductRail";
import { BrandStory } from "@/components/home/BrandStory";
import { ValueProps } from "@/components/home/ValueProps";
import { EditorialShowcase } from "@/components/home/EditorialShowcase";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <FeaturedCollections />
        <ProductRail />
        <BrandStory />
        <ValueProps />
        <EditorialShowcase />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

