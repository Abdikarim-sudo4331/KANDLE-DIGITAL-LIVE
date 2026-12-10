import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/Magnetic";
import { ProjectFeature } from "@/components/ProjectCard";
import { projects } from "@/lib/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Portfolio() {
  return (
    <div className="bg-background text-foreground">
      {/* Header */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
          >
            <Briefcase className="h-4 w-4 text-cyan-600" />
            <span className="text-cyan-600 text-sm font-medium">Our Work</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] mb-6"
            data-testid="text-portfolio-headline"
          >
            Work that's <span className="gradient-text">live</span>
            <br />and working.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
            className="text-xl text-foreground/60 max-w-2xl mx-auto"
          >
            Websites, brand campaigns and business software we've delivered for
            companies across Kenya. Click through, they're all live.
          </motion.p>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-24 md:space-y-32">
          {projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-orange-500/10" />
        <div className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Your project could be <span className="gradient-text">next.</span>
          </h2>
          <p className="text-xl text-foreground/50 max-w-xl mx-auto mb-10">
            Tell us what you're building and we'll show you how we'd approach it.
          </p>
          <Magnetic>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-10 py-6 text-lg rounded-md shadow-lg shadow-cyan-500/25"
                data-testid="button-portfolio-cta"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </Magnetic>
        </div>
      </section>
    </div>
  );
}
