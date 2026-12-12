import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target, Users, Lightbulb, CheckCircle } from "lucide-react";
import logoImage from "@assets/Kandle_digital_logo_1767365587879.png";

const values = [
  { 
    icon: Target, 
    title: "Results-First", 
    desc: "We focus on metrics that matter to your bottom line: leads, sales, and growth. No vanity metrics.",
    gradient: "from-orange-500/10 to-amber-500/10",
    iconBg: "bg-orange-500/10 text-orange-500",
  },
  { 
    icon: Users, 
    title: "Transparency", 
    desc: "No hidden fees, no jargon. We keep you informed every step of the way with clear communication.",
    gradient: "from-cyan-500/10 to-blue-500/10",
    iconBg: "bg-cyan-500/10 text-cyan-600",
  },
  { 
    icon: Lightbulb, 
    title: "Innovation", 
    desc: "We stay ahead of digital trends so your business never falls behind. Fresh strategies, proven results.",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconBg: "bg-violet-500/10 text-violet-600",
  },
];

const differentiators = [
  "Local expertise with global standards",
  "MPESA-friendly payment options",
  "WhatsApp-first communication",
  "Dedicated account manager",
  "Monthly performance reports",
  "No long-term contracts",
];

export default function About() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shrink-0" />
              <span className="text-cyan-600 text-sm font-medium">Our Story</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 leading-tight">
              Empowering Businesses to{" "}
              <span className="gradient-text">Thrive Online</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/50 leading-relaxed max-w-3xl">
              Kandle Digital is a mission-driven agency dedicated to helping businesses worldwide bridge the digital divide and unlock their full potential.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Logo Feature Section */}
      <section className="py-20 md:py-24 border-y border-border bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-orange-500/20 rounded-3xl blur-3xl" />
              <div className="relative flex items-center justify-center p-12 rounded-2xl border border-border bg-white shadow-lg">
                <img 
                  src={logoImage} 
                  alt="Kandle Digital" 
                  className="h-32 md:h-40 w-auto object-contain"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
                The Kandle Way
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                We light the path to digital success
              </h2>
              <p className="text-lg text-foreground/60 leading-relaxed mb-6">
                Like a candle illuminating the darkness, we guide businesses through the complex digital landscape. Our name represents clarity, warmth, and the steady light we bring to your marketing journey.
              </p>
              <p className="text-lg text-foreground/60 leading-relaxed">
                Based in Nairobi, we understand the unique challenges and opportunities of the African market, combining local insight with global best practices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-border bg-white p-8 md:p-10 shadow-sm"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 to-transparent" />
              <div className="relative">
                <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">Mission</span>
                <h3 className="text-3xl font-bold text-foreground mt-4 mb-6">
                  Making World-Class Marketing Accessible
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  To provide accessible, high-impact digital marketing solutions that transform local businesses into recognized brands. We believe that every business, regardless of size, deserves a world-class online presence.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl border border-border bg-white p-8 md:p-10 shadow-sm"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 to-transparent" />
              <div className="relative">
                <span className="text-violet-600 font-bold text-sm uppercase tracking-widest">Vision</span>
                <h3 className="text-3xl font-bold text-foreground mt-4 mb-6">
                  Leading Digital Excellence in Africa
                </h3>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  To be the most trusted digital growth partner in East Africa, known for integrity, innovation, and measurable results. We aim to set a new standard for digital excellence in the region.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-24 bg-slate-50 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
              What We Stand For
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Core Values</h2>
            <p className="text-foreground/50 text-lg">The principles that guide every decision we make.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl border border-border bg-white p-8 text-center hover:border-cyan-500/30 transition-all duration-500 shadow-sm hover:shadow-md"
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className={`${value.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6`}>
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                  <p className="text-foreground/60">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest mb-4 block">
                Why Kandle Digital
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Built for Growing Businesses
              </h2>
              <p className="text-lg text-foreground/60 leading-relaxed mb-8">
                Based in Nairobi and serving clients worldwide, we help businesses compete and win in the digital space with strategies that deliver real results.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-4"
            >
              {differentiators.map((item, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-4 p-4 rounded-xl bg-white border border-border shadow-sm"
                  data-testid={`differentiator-${i}`}
                >
                  <CheckCircle className="h-5 w-5 text-cyan-600 shrink-0" />
                  <span className="text-foreground/70">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to work with a team that cares about your growth?
            </h2>
            <p className="text-xl text-foreground/50 max-w-xl mx-auto mb-10">
              Let's have a conversation about your business goals and how we can help you achieve them.
            </p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-10 py-6 text-lg rounded-md shadow-lg shadow-cyan-500/25"
                data-testid="button-lets-talk"
              >
                Let's Talk
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
