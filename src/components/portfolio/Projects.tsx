import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowRight, ArrowUpRight, Clock, Images } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import {
  projectFilterTabs,
  projects,
  type FeaturedProject,
  type ProjectFilterTab,
} from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(96, 165, 250, 0.12), transparent 58%)`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.2), ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        glareX.set(((e.clientX - r.left) / r.width) * 100);
        glareY.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_18px_42px_rgba(11,27,66,0.75)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glare }}
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-primary/12 pb-3.5">
        <span className="inline-flex items-center gap-2 rounded border border-primary/20 bg-surface-2/80 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-primary/95 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-primary/80" />
          {project.company}
        </span>
        <span className="font-mono text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
          #{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-4 text-lg font-semibold leading-snug text-foreground transition-colors duration-200 group-hover:text-primary sm:text-xl">
        {project.title}
      </h3>

      <div className="relative mt-2 flex flex-wrap items-center gap-2">
        <p className="font-mono text-xs text-primary/85">{project.role}</p>
        {project.status ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-surface-2/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-primary">
            <Clock className="h-3 w-3" />
            {project.status}
          </span>
        ) : null}
      </div>

      <p className="relative mt-3.5 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.cardDescription}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-primary/12 pt-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-primary/15 bg-surface-2/65 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 group-hover:border-primary/30 group-hover:text-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="relative mt-5 flex flex-wrap items-center gap-3 pt-1">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-[0_0_22px_rgba(96,165,250,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/35 bg-surface-2/50 px-4 py-2 font-mono text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/70 hover:bg-surface-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Live Site
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-surface-2/45 px-3 py-1.5 font-mono text-[11px] text-primary/90">
            <Images className="h-3.5 w-3.5" />
            Screenshots available
          </span>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectFilterTab>("All");

  const filteredProjects = useMemo(
    () =>
      activeTab === "All" ? projects : projects.filter((project) => project.company === activeTab),
    [activeTab],
  );

  return (
    <section id="projects" className="relative overflow-hidden border-t border-primary/15 py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-bg opacity-75" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 circuit-bg opacity-55 [mask-image:radial-gradient(85%_75%_at_50%_50%,black,transparent)]"
      />
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 90H240L300 150H900L960 90H1200" stroke="#60A5FA" strokeWidth="1" />
        <path d="M0 510H380L440 450H1200" stroke="#60A5FA" strokeWidth="1" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          index="03"
          title="Featured Projects"
          subtitle="Production marketplaces, multi-subdomain storefronts, scheduling systems, custom CMS platforms, and B2B portals shipped across XpertBid and Acusync Technologies."
        />

        <Reveal>
          <div
            className="mb-10 inline-flex flex-wrap gap-1.5 rounded-lg border border-primary/15 bg-surface-1/55 p-1.5 backdrop-blur-sm"
            role="group"
            aria-label="Filter projects by company"
          >
            {projectFilterTabs.map((tab) => {
              const isSelected = activeTab === tab;
              const count =
                tab === "All"
                  ? projects.length
                  : projects.filter((project) => project.company === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 font-mono text-xs transition-colors",
                    isSelected
                      ? "font-semibold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-tab"
                      className="absolute inset-0 rounded-md bg-primary shadow-[0_0_18px_rgba(96,165,250,0.3)]"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  ) : null}
                  <span className="relative inline-flex items-center gap-2">
                    <span>{tab}</span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[10px]",
                        isSelected
                          ? "bg-primary-foreground/15 text-primary-foreground"
                          : "bg-surface-2 text-primary/90",
                      )}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
