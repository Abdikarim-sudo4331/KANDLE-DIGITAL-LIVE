import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle, MapPin, Building2, Users, Wallet, CalendarCheck } from "lucide-react";
import type { Project } from "@/lib/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** Client logo on a white chip; falls back to a gradient monogram if the image fails or is absent. */
export function ClientLogo({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const [failed, setFailed] = useState(false);
  const box = size === "sm" ? "h-12 px-3" : "h-14 px-4";
  if (project.logo && !failed) {
    return (
      <div className={`${box} inline-flex items-center rounded-xl bg-white/95 shadow-md border border-white/60 backdrop-blur`}>
        <img
          src={project.logo}
          alt={`${project.client} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-8 w-auto max-w-[140px] object-contain"
        />
      </div>
    );
  }
  return (
    <div className={`${box} inline-flex items-center gap-2 rounded-xl bg-white/95 shadow-md border border-white/60`}>
      <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${project.accent} text-white text-xs font-bold`}>
        {initials(project.client)}
      </span>
      <span className="font-bold text-slate-900 text-sm tracking-tight">{project.shortName}</span>
    </div>
  );
}

/** Stylised dashboard for software projects that have no public screenshots. */
function SystemMockup({ project }: { project: Project }) {
  const kpis = [
    { icon: Building2, label: "Projects" },
    { icon: Users, label: "Clients" },
    { icon: Wallet, label: "Payments" },
    { icon: CalendarCheck, label: "Tasks" },
  ];
  const bars = [40, 65, 52, 80, 70, 92, 60, 85];
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 p-5 md:p-7">
      <div className="absolute inset-0 dot-pattern opacity-10" />
      <div className="relative h-full rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden flex">
        {/* sidebar */}
        <div className="hidden sm:flex w-14 flex-col items-center gap-3 py-4 border-r border-white/10 bg-white/5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`h-2.5 w-6 rounded-full ${i === 0 ? "bg-cyan-400" : "bg-white/15"}`} />
          ))}
        </div>
        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-28 rounded-full bg-white/30" />
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-lg bg-white/10 border border-white/10 p-2.5">
                <k.icon className="h-3.5 w-3.5 text-cyan-300 mb-1" />
                <div className="h-2.5 w-8 rounded-full bg-white/40" />
                <div className="text-white/50 text-[10px] mt-1">{k.label}</div>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-lg bg-white/10 border border-white/10 p-3 flex items-end gap-1.5 min-h-[70px]">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease: EASE }}
                className="flex-1 rounded-t bg-gradient-to-t from-cyan-500 to-blue-400"
              />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">{project.client} management system</span>
    </div>
  );
}

function CoverVisual({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (project.visual === "system") {
    return <SystemMockup project={project} />;
  }
  if (!project.cover || failed) {
    return (
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} p-6 md:p-8`}>
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative h-full rounded-xl bg-white/95 shadow-xl overflow-hidden flex flex-col mt-10">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-200">
            <span className="h-2 w-2 rounded-full bg-red-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="ml-3 text-[10px] text-slate-500 truncate">{project.domain}</span>
          </div>
          <div className="flex-1 p-4 space-y-2">
            <div className="h-3 w-2/3 rounded-full bg-slate-300" />
            <div className="h-2 w-1/2 rounded-full bg-slate-200" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[0, 1, 2].map((i) => <div key={i} className="h-12 rounded-lg bg-slate-100" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      <img
        src={project.cover}
        alt={`${project.client} website`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
    </>
  );
}

/** Compact card for the Home page strip. */
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: EASE }}
      className="group flex flex-col rounded-2xl border border-border bg-white overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-cyan-500/30 transition-all duration-500"
      data-testid={`card-project-${project.slug}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CoverVisual project={project} />
        <div className="absolute top-4 left-4">
          <ClientLogo project={project} size="sm" />
        </div>
      </div>
      <div className="flex flex-col flex-1 p-6">
        <span className="text-cyan-600 text-xs font-semibold uppercase tracking-widest mb-2">{project.category}</span>
        <h3 className="text-xl font-bold text-foreground mb-2">{project.client}</h3>
        <p className="text-foreground/60 text-sm leading-relaxed line-clamp-3 mb-5">{project.summary}</p>
        <div className="mt-auto flex items-center justify-between text-sm">
          <span className="flex items-center gap-1.5 text-foreground/50">
            <MapPin className="h-3.5 w-3.5" />
            {project.location}
          </span>
          <span className="flex items-center gap-1 font-semibold text-cyan-600">
            Visit site
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

/** Full-width case-study row for the Portfolio page. */
export function ProjectFeature({ project, index = 0 }: { project: Project; index?: number }) {
  const flip = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="group grid lg:grid-cols-2 gap-8 lg:gap-14 items-center"
      id={project.slug}
      data-testid={`feature-project-${project.slug}`}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block aspect-[16/11] rounded-2xl overflow-hidden border border-border shadow-lg ${flip ? "lg:order-2" : ""}`}
      >
        <div className={`absolute -inset-4 bg-gradient-to-r ${project.accent} opacity-20 blur-2xl -z-10`} />
        <CoverVisual project={project} />
        <div className="absolute top-5 left-5">
          <ClientLogo project={project} />
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">{project.domain}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow transition-transform group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </a>

      <div className={flip ? "lg:order-1" : ""}>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-cyan-600 font-medium text-sm uppercase tracking-widest">{project.category}</span>
          <span className="text-foreground/30">•</span>
          <span className="text-foreground/50 text-sm">{project.industry}</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 leading-tight">{project.client}</h2>
        <div className="flex items-center gap-1.5 text-foreground/50 text-sm mb-6">
          <MapPin className="h-4 w-4" />
          {project.location}
        </div>
        <p className="text-lg text-foreground/60 leading-relaxed mb-6">{project.summary}</p>
        <ul className="space-y-3 mb-7">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
              <span className="text-foreground/70">{h}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.delivered.map((d) => (
            <span key={d} className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700">
              {d}
            </span>
          ))}
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-foreground hover:text-cyan-600 transition-colors"
          data-testid={`link-visit-${project.slug}`}
        >
          Visit {project.domain}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}
