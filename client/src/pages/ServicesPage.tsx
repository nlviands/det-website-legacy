import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Building2,
  Factory,
  Wrench,
  Lightbulb,
  Shield,
  Zap,
  Timer,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    title: "Commercial Electrical",
    description: "Full-service electrical solutions for commercial buildings, retail spaces, and offices. We handle everything from initial design to installation and maintenance.",
    icon: Building2,
    features: [
      "New Construction Wiring",
      "Lighting Systems",
      "Power Distribution",
      "Energy Management Systems"
    ]
  },
  {
    title: "Industrial Solutions",
    description: "Specialized electrical systems and automation solutions for manufacturing and industrial facilities, focusing on efficiency and reliability.",
    icon: Factory,
    features: [
      "Machine Power Systems",
      "Industrial Controls",
      "Motor Control Centers",
      "Power Factor Correction"
    ]
  },
  {
    title: "Design/Build Services",
    description: "End-to-end electrical design and implementation services that take your project from concept to completion with expert guidance.",
    icon: Lightbulb,
    features: [
      "Custom System Design",
      "Value Engineering",
      "CAD Documentation",
      "Project Management"
    ]
  },
  {
    title: "Maintenance & Repair",
    description: "Comprehensive maintenance programs and emergency repair services to keep your electrical systems running smoothly.",
    icon: Wrench,
    features: [
      "24/7 Emergency Service",
      "Preventive Maintenance",
      "System Upgrades",
      "Safety Inspections"
    ]
  }
];

const benefits = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed electrical contractors with comprehensive insurance coverage"
  },
  {
    icon: Zap,
    title: "Expert Team",
    description: "Highly trained and certified electrical professionals"
  },
  {
    icon: Timer,
    title: "Rapid Response",
    description: "24/7 emergency services with quick response times"
  },
  {
    icon: CheckCircle,
    title: "Quality Guaranteed",
    description: "Workmanship warranty on all installations and repairs"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg max-w-2xl">
            Comprehensive electrical solutions for commercial and industrial clients,
            delivered with expertise and precision.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{service.description}</CardDescription>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose DET</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="bg-white">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Contact us today to discuss your electrical project needs and receive a
          detailed quote from our team of experts.
        </p>
        <Link href="/contact">
          <Button size="lg">Request a Quote</Button>
        </Link>
      </div>
    </div>
  );
}
