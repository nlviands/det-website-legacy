import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2, Factory, Wrench, Lightbulb } from "lucide-react";

const services = [
  {
    title: "Commercial Electrical",
    description: "Complete electrical solutions for office buildings, retail spaces, and commercial facilities.",
    icon: Building2,
  },
  {
    title: "Industrial Solutions",
    description: "Specialized electrical systems for manufacturing plants and industrial facilities.",
    icon: Factory,
  },
  {
    title: "Design/Build Services",
    description: "Comprehensive electrical design and implementation from concept to completion.",
    icon: Lightbulb,
  },
  {
    title: "Maintenance & Repair",
    description: "24/7 emergency services and preventive maintenance programs.",
    icon: Wrench,
  },
];

export default function ServiceCards() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We provide comprehensive electrical solutions for commercial and industrial clients,
          backed by years of expertise and a commitment to excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <Card 
            key={service.title} 
            className="h-full transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg group"
          >
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300 ease-in-out group-hover:bg-[rgb(148,224,252)]/20">
                <service.icon className="h-6 w-6 text-primary transition-colors duration-300 ease-in-out group-hover:text-[rgb(148,224,252)]" />
              </div>
              <CardTitle className="transition-colors duration-300 ease-in-out group-hover:text-primary">
                {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}