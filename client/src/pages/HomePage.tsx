import HeroSection from "@/components/sections/HeroSection";
import ServiceCards from "@/components/sections/ServiceCards";
import ProjectShowcase from "@/components/sections/ProjectShowcase";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServiceCards />
      <ProjectShowcase />
    </div>
  );
}
