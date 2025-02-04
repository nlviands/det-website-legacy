import HeroSection from "@/components/sections/HeroSection";
import ServiceCards from "@/components/sections/ServiceCards";
import ProjectShowcase from "@/components/sections/ProjectShowcase";

export default function HomePage() {
  return (
    <div id="home-page" className="min-h-screen">
      <div id="home-hero">
        <HeroSection />
      </div>
      <div id="home-services">
        <ServiceCards />
      </div>
      <div id="home-projects">
        <ProjectShowcase />
      </div>
    </div>
  );
}