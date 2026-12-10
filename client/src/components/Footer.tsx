import { Link } from "wouter";
import { MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import logoImage from "@assets/Kandle_digital_logo_1767365587879.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const services = [
    "Digital Strategy",
    "Paid Advertising",
    "Social Media",
    "Photo & Video",
    "Podcasts",
    "3D Visualizations",
    "Websites",
    "Software & Apps",
    "Analytics",
  ];

  return (
    <footer className="relative bg-slate-50 border-t border-border">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" data-testid="link-footer-logo" className="inline-block mb-6">
              <img 
                src={logoImage} 
                alt="Kandle Digital" 
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6">
              Transforming businesses worldwide through strategic digital marketing. 
              Less noise, more results.
            </p>
            <div className="flex items-center gap-2 text-cyan-600">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Nairobi, Kenya</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-foreground/60 transition-colors text-sm flex items-center gap-1 group" 
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-4">
              {services.map((service, i) => (
                <li key={i}>
                  <Link 
                    href="/services" 
                    className="text-foreground/60 transition-colors text-sm"
                    data-testid={`link-footer-service-${i}`}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Get in Touch</h4>
            <div className="space-y-4">
              <a 
                href="https://wa.me/254748668285" 
                className="flex items-center gap-3 text-foreground/60 transition-colors group"
                data-testid="link-footer-whatsapp"
              >
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 group-hover:bg-emerald-500/20 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <span className="text-sm">WhatsApp Us</span>
              </a>
              
              <a 
                href="mailto:info@kandledigital.com" 
                className="flex items-center gap-3 text-foreground/60 transition-colors group"
                data-testid="link-footer-email"
              >
                <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-500 group-hover:bg-orange-500/20 transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-sm">info@kandledigital.com</span>
              </a>
              
              <a 
                href="tel:+254748668285" 
                className="flex items-center gap-3 text-foreground/60 transition-colors group"
                data-testid="link-footer-phone"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-600 group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm">+254 748 668 285</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/40">
            &copy; {currentYear} Kandle Digital. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-foreground/30">Crafted with precision in Nairobi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
