import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { IndustryCards } from "@/components/home/IndustryCards";
import { StatsSection } from "@/components/home/StatsSection";
import { FeaturedExporters } from "@/components/home/FeaturedExporters";
import { HowItWorks } from "@/components/home/HowItWorks";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <IndustryCards />
        <FeaturedExporters />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
