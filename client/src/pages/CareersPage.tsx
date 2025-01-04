import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Users, Heart, Trophy, GraduationCap } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive medical, dental, and vision coverage for you and your family"
  },
  {
    icon: Trophy,
    title: "Career Growth",
    description: "Professional development opportunities and clear career advancement paths"
  },
  {
    icon: Users,
    title: "Team Culture",
    description: "Collaborative work environment with a focus on mentorship and support"
  },
  {
    icon: GraduationCap,
    title: "Training Programs",
    description: "Ongoing education and certification support for skill development"
  }
];

export default function CareersPage() {
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["/api/jobs"],
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Careers at DET</h1>
          <p className="text-lg max-w-2xl">
            Join our team of skilled professionals and build a rewarding career in
            electrical contracting.
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Work With Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <Card key={benefit.title}>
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

      {/* Open Positions */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Open Positions</h2>
          
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-4">
              {jobs?.map((job: any) => (
                <AccordionItem key={job.id} value={`job-${job.id}`}>
                  <Card>
                    <CardHeader className="cursor-pointer">
                      <AccordionTrigger>
                        <div className="text-left">
                          <CardTitle>{job.title}</CardTitle>
                          <CardDescription>
                            {job.location} • {job.type}
                          </CardDescription>
                        </div>
                      </AccordionTrigger>
                    </CardHeader>
                    <AccordionContent>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Description</h4>
                            <p className="text-sm text-gray-600">{job.description}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Requirements</h4>
                            <p className="text-sm text-gray-600">{job.requirements}</p>
                          </div>
                          <Button className="w-full sm:w-auto">
                            Apply Now
                          </Button>
                        </div>
                      </CardContent>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              ))}
            </Accordion>
          )}

          {jobs?.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600">No open positions at this time. Please check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
