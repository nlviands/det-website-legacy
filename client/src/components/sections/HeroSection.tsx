import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gray-900">
      {/* Background Pattern */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="circuit-pattern"
            x="0"
            y="0"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M10 10h30v30h-30z"
              fill="none"
              stroke="rgb(148,224,252)"
              strokeWidth="0.5"
            />
            <circle cx="25" cy="25" r="3" fill="rgb(148,224,252)" />
            <path
              d="M25 10v12M10 25h12"
              stroke="rgb(148,224,252)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>

      <div className="relative container mx-auto px-4 py-24 sm:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            Powering Innovation Through Expert Electrical Solutions
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 mb-8">
            Diversified Electrical Technologies delivers comprehensive electrical contracting services
            for commercial, industrial, and retail projects. Our expertise in Design/Build services
            ensures innovative, efficient, and reliable solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto">
                Get a Quote
              </Button>
            </Link>
            <Link href="/projects">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-white hover:text-white border-[rgb(148,224,252)] hover:border-[rgb(148,224,252)]"
              >
                View Our Projects
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}