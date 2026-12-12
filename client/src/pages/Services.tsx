import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, Target, Share2, Camera, Mic, Box, Globe, Smartphone, BarChart, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const services = [
  {
    icon: Lightbulb,
    title: "Digital Strategy & Consulting",
    desc: "We build the roadmap for your digital success with clear, actionable plans.",
    features: ["Marketing Strategy", "Brand Positioning", "Customer Journey Mapping", "Campaign Planning"],
    gradient: "from-violet-500/10 to-purple-500/10",
    iconBg: "bg-violet-500/10 text-violet-600",
    iconHover: "group-hover:bg-violet-500 group-hover:text-white",
  },
  {
    icon: Target,
    title: "Paid Advertising (PPC)",
    desc: "High-converting ad campaigns on Google, Meta, TikTok, and LinkedIn.",
    features: ["Google Ads", "Meta (Facebook & Instagram)", "TikTok & LinkedIn Ads", "Retargeting Campaigns"],
    gradient: "from-orange-500/10 to-amber-500/10",
    iconBg: "bg-orange-500/10 text-orange-500",
    iconHover: "group-hover:bg-orange-500 group-hover:text-white",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "Build brand loyalty with consistent, engaging content across all platforms.",
    features: ["Content Planning", "Community Management", "Paid Social Campaigns", "Influencer Collaborations"],
    gradient: "from-pink-500/10 to-rose-500/10",
    iconBg: "bg-pink-500/10 text-pink-600",
    iconHover: "group-hover:bg-pink-500 group-hover:text-white",
  },
  {
    icon: Camera,
    title: "Photo & Video Production",
    desc: "Stunning visuals that capture attention and tell your brand story.",
    features: ["Professional Photography", "Reels & Short-Form Videos", "Motion Graphics", "Ad Creatives"],
    gradient: "from-cyan-500/10 to-blue-500/10",
    iconBg: "bg-cyan-500/10 text-cyan-600",
    iconHover: "group-hover:bg-cyan-500 group-hover:text-white",
  },
  {
    icon: Mic,
    title: "Podcast Production",
    desc: "From concept to publishing — we handle everything for your brand's podcast.",
    features: ["Setup & Branding", "Recording & Editing", "Distribution & Publishing", "Video Podcasts"],
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10 text-emerald-600",
    iconHover: "group-hover:bg-emerald-500 group-hover:text-white",
  },
  {
    icon: Box,
    title: "3D & 2D Visualizations",
    desc: "Immersive virtual experiences for real estate and commercial properties.",
    features: ["Architectural Walkthroughs", "Product 3D Renders", "Virtual Tours", "Business Space Visuals"],
    gradient: "from-indigo-500/10 to-blue-500/10",
    iconBg: "bg-indigo-500/10 text-indigo-600",
    iconHover: "group-hover:bg-indigo-500 group-hover:text-white",
  },
  {
    icon: Globe,
    title: "Website & Landing Pages",
    desc: "Fast, conversion-optimized websites that work as your 24/7 salesperson.",
    features: ["Business Websites", "Landing Pages", "E-commerce Sites", "Conversion Optimization"],
    gradient: "from-sky-500/10 to-cyan-500/10",
    iconBg: "bg-sky-500/10 text-sky-600",
    iconHover: "group-hover:bg-sky-500 group-hover:text-white",
  },
  {
    icon: Smartphone,
    title: "Software & App Development",
    desc: "Mobile apps, custom software and business systems that make your operations run smoother.",
    features: ["Mobile Apps (Android & iOS)", "Custom Business Software", "POS & Management Systems", "Web Apps & Dashboards"],
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconBg: "bg-blue-500/10 text-blue-600",
    iconHover: "group-hover:bg-blue-500 group-hover:text-white",
  },
  {
    icon: BarChart,
    title: "Analytics & Reporting",
    desc: "Data-driven insights so you always know what's working and what's not.",
    features: ["Google Analytics Setup", "Conversion Tracking", "Monthly Reports", "ROI Analysis"],
    gradient: "from-amber-500/10 to-yellow-500/10",
    iconBg: "bg-amber-500/10 text-amber-600",
    iconHover: "group-hover:bg-amber-500 group-hover:text-white",
  },
];

const stats = [
  { value: "12+", label: "Happy Clients" },
  { value: "85%", label: "Avg. Growth" },
  { value: "2+", label: "Years Experience" },
  { value: "24/7", label: "Support" },
];

export default function Services() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shrink-0" />
            <span className="text-cyan-600 text-sm font-medium">Our Expertise</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6"
          >
            Services Built for <span className="gradient-text">Growth</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-foreground/50 max-w-2xl mx-auto"
          >
            Comprehensive digital marketing solutions designed to help businesses worldwide grow, scale, and succeed online.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl border border-border bg-white p-8 hover:border-cyan-500/30 transition-all duration-500 shadow-sm hover:shadow-md"
                data-testid={`card-service-${index}`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`${service.iconBg} ${service.iconHover} w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300`}>
                    <service.icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-foreground/60 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-sm text-foreground/60">
                        <CheckCircle className="h-4 w-4 text-cyan-600 mr-3 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button 
                      variant="outline" 
                      className="w-full border-cyan-500/30 text-cyan-600 rounded-md"
                      data-testid={`button-service-${index}`}
                    >
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-24 bg-slate-50 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Ideal for SMEs & Growing Brands
              </h2>
              <p className="text-lg text-foreground/60 leading-relaxed mb-8">
                We understand the unique challenges businesses face today. Our services are tailored to maximize your budget and deliver tangible growth, whether you're a startup or an established enterprise.
              </p>
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-md px-8 py-6 text-lg shadow-lg shadow-cyan-500/25" data-testid="button-schedule-audit">
                  Schedule Your Free Audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="relative rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
                  data-testid={`stat-card-${i}`}
                >
                  <h3 className="text-4xl font-bold gradient-text mb-2">{stat.value}</h3>
                  <p className="text-foreground/50 text-sm">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-orange-500/10" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Not sure which service fits?
            </h2>
            <p className="text-xl text-foreground/50 max-w-xl mx-auto mb-10">
              Let's chat. We'll audit your current digital presence and recommend the best approach for your business.
            </p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-10 py-6 text-lg rounded-md shadow-lg shadow-cyan-500/25"
                data-testid="button-consultation"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
