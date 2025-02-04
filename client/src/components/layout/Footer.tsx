import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">DET</h3>
            <p className="text-sm">
              Leading electrical contractor specializing in commercial, industrial, and retail projects.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services">
                  <span className="hover:text-white transition-colors cursor-pointer">Services</span>
                </Link>
              </li>
              <li>
                <Link href="/projects">
                  <span className="hover:text-white transition-colors cursor-pointer">Projects</span>
                </Link>
              </li>
              <li>
                <Link href="/careers">
                  <span className="hover:text-white transition-colors cursor-pointer">Careers</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-white transition-colors cursor-pointer">Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>Commercial Electrical</li>
              <li>Industrial Solutions</li>
              <li>Design/Build Services</li>
              <li>Maintenance & Repairs</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(336) 922-6351</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@detech.org</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>8200 Depot St.<br />Rural Hall, NC 27045</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Diversified Electrical Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}