import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, Target, Share2, Camera, Mic, Box, Globe, BarChart, CheckCircle, Sparkles, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/Kandle_digital_logo_1767365587879.png";

const services = [
  { 
    icon: Lightbulb, 
    title: "Digital Strategy", 
    desc: "Smart planning and brand positioning that turns your goals into actionable campaigns.",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconBg: "bg-violet-500/10 text-violet-600",
  },
  { 
    icon: Target, 
    title: "Paid Advertising", 
    desc: "Google & Meta ads that deliver real leads and measurable ROI for your business.",
    gradient: "from-orange-500/10 to-amber-500/10",
    iconBg: "bg-orange-500/10 text-orange-500",
  },
  { 
    icon: Share2, 
    title: "Social Media Management", 
    desc: "Build an engaged community with strategic content that converts followers to customers.",
    gradient: "from-pink-500/10 to-rose-500/10",
    iconBg: "bg-pink-500/10 text-pink-600",
  },
  { 
    icon: Camera, 
    title: "Photo & Video Production", 
    desc: "Stunning visuals including reels, ads, and promotional content that stop the scroll.",
    gradient: "from-cyan-500/10 to-blue-500/10",
    iconBg: "bg-cyan-500/10 text-cyan-600",
  },
  { 
    icon: Mic, 
    title: "Podcast Production", 
    desc: "End-to-end podcast services from recording to publishing and distribution.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10 text-emerald-600",
  },
  { 
    icon: Box, 
    title: "3D & 2D Visualizations", 
    desc: "Immersive walkthroughs and renders for real estate and commercial spaces.",
    gradient: "from-indigo-500/10 to-blue-500/10",
    iconBg: "bg-indigo-500/10 text-indigo-600",
  },
  { 
    icon: Globe, 
    title: "Website & Landing Pages", 
    desc: "Fast, mobile-responsive sites designed to convert visitors into paying clients.",
    gradient: "from-sky-500/10 to-cyan-500/10",
    iconBg: "bg-sky-500/10 text-sky-600",
  },
  { 
    icon: BarChart, 
    title: "Analytics & Reporting", 
    desc: "Clear insights and monthly reports so you always know what's working.",
    gradient: "from-amber-500/10 to-yellow-500/10",
    iconBg: "bg-amber-500/10 text-amber-600",
  },
];

const stats = [
  { value: "17+", label: "Projects Delivered", icon: Sparkles },
  { value: "85%", label: "Avg. Growth Rate", icon: TrendingUp },
  { value: "12+", label: "Happy Clients", icon: Users },
  { value: "24/7", label: "Support", icon: Zap },
];

const trustPoints = [
  "Transparent pricing with no hidden fees",
  "MPESA-friendly payment options",
  "Results you can measure, not just promises",
  "Dedicated support via WhatsApp",
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-32 md:py-40">
          <div className="text-center max-w-5xl mx-auto">
            {/* Logo showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-14"
            >
              <img 
                src={logoImage} 
                alt="Kandle Digital" 
                className="h-40 md:h-56 lg:h-64 w-auto object-contain"
              />
            </motion.div>

            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
            >
              <Sparkles className="h-4 w-4 text-cyan-600" />
              <span className="text-cyan-600 text-sm font-medium">Digital Marketing Agency</span>
            </motion.div>
            
            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-8"
              data-testid="text-hero-headline"
            >
              <span className="text-foreground">Less Noise.</span>
              <br />
              <span className="gradient-text">More Results.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-foreground/60 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              We help businesses worldwide grow using data-driven marketing, 
              paid advertising, and smart digital strategy.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-6 text-lg rounded-md shadow-lg shadow-cyan-500/25" 
                  data-testid="button-hero-cta"
                >
                  Get a Free Growth Plan
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link 
                href="/services" 
                className="text-foreground/70 font-medium px-4 py-3 transition-colors flex items-center gap-2 group hover-underline"
                data-testid="link-hero-services"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-cyan-500 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
                data-testid={`stat-${i}`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 mb-4">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-foreground/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
                About Kandle Digital
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                We don't do fluff.
                <br />
                <span className="text-foreground/40">We do results.</span>
              </h2>
              <div className="space-y-6 text-lg text-foreground/60 leading-relaxed">
                <p>
                  Founded with one belief: marketing should make money, not waste it.
                </p>
                <p>
                  We've seen businesses burn cash on agencies that deliver reports instead of revenue. 
                  That's not us. Every strategy, every ad, every page we optimize is designed for 
                  <span className="text-foreground font-medium"> growth you can see in your bottom line.</span>
                </p>
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="outline" className="border-cyan-500/30 text-cyan-600 rounded-md px-6" data-testid="button-learn-story">
                    Learn Our Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/10 rounded-2xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden border border-border bg-white shadow-lg p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-cyan-500/20 rounded-xl blur-lg" />
                    <img 
                      src={logoImage} 
                      alt="Kandle Digital" 
                      className="relative h-16 w-auto object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <div className="text-foreground font-bold text-xl">Kandle Digital</div>
                    <div className="text-cyan-600 text-sm">Nairobi, Kenya</div>
                  </div>
                </div>
                <div className="space-y-4">
                  {trustPoints.map((point, i) => (
                    <div key={i} className="flex items-center gap-3" data-testid={`trust-point-${i}`}>
                      <CheckCircle className="h-5 w-5 text-cyan-600 shrink-0" />
                      <span className="text-foreground/70 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-slate-50 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Services Built for <span className="gradient-text">Growth</span>
            </h2>
            <p className="text-xl text-foreground/50 max-w-2xl mx-auto">
              We focus on what actually moves the needle for your business.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl border border-border bg-white p-8 hover:border-cyan-500/30 transition-all duration-500 shadow-sm hover:shadow-md"
                data-testid={`card-service-${i}`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className={`${service.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button variant="outline" className="border-cyan-500/30 text-cyan-600 rounded-md px-8" data-testid="button-view-services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-orange-500/10" />
          <div className="absolute inset-0 dot-pattern opacity-10" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Ready to grow?
              <br />
              <span className="gradient-text">Let's talk.</span>
            </h2>
            <p className="text-xl text-foreground/50 max-w-xl mx-auto mb-10">
              Get a free audit of your digital presence and a custom growth plan — no strings attached.
            </p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-10 py-6 text-lg rounded-md shadow-lg shadow-cyan-500/25" 
                data-testid="button-cta-contact"
              >
                Get Your Free Growth Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
