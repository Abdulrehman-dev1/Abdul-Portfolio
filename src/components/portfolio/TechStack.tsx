import { useState } from "react";
import { motion } from "motion/react";
import { Database, Layers, Plug, Server, Wrench } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import { techStack } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ALL_CATEGORIES = "All";

const categoryIcons: Record<string, typeof Server> = {
  Backend: Server,
  Frontend: Layers,
  Databases: Database,
  Integrations: Plug,
  Tools: Wrench,
};

export function TechStack() {
  const [active, setActive] = useState<string>(ALL_CATEGORIES);
  const categories = [ALL_CATEGORIES, ...techStack.map((group) => group.category)];
  const visibleGroups =
    active === ALL_CATEGORIES ? techStack : techStack.filter((group) => group.category === active);

  return (
    <section id="stack" className="relative overflow-hidden border-t border-primary/15 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(52rem_30rem_at_82%_28%,rgba(23,37,84,0.58),transparent_65%),radial-gradient(36rem_24rem_at_15%_75%,rgba(96,165,250,0.08),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(75%_65%_at_72%_45%,black,transparent)]"
      />
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="980" cy="140" r="190" stroke="#60A5FA" strokeWidth="1" />
        <circle cx="980" cy="140" r="115" stroke="#60A5FA" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M0 440H260L330 510H720" stroke="#60A5FA" strokeWidth="1" />
        <circle cx="260" cy="440" r="3" fill="#60A5FA" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          index="02"
          title="Core Tech Stack"
          subtitle="The tools I reach for when shipping production systems."
        />

        <Reveal>
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-primary/15 bg-surface-1/55 p-1.5 backdrop-blur-sm"
            role="group"
            aria-label="Filter tech stack"
          >
            {categories.map((category) => {
              const isSelected = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActive(category)}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 font-mono text-xs transition-colors",
                    isSelected
                      ? "font-semibold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="stack-tab"
                      className="absolute inset-0 rounded-md bg-primary shadow-[0_0_18px_rgba(96,165,250,0.3)]"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  ) : null}
                  <span className="relative">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          className={cn(
            "mt-8 grid gap-5",
            active === ALL_CATEGORIES ? "md:grid-cols-2 lg:grid-cols-6" : "md:grid-cols-1",
          )}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = categoryIcons[group.category] ?? Layers;
            const spanClass =
              active === ALL_CATEGORIES ? (idx < 2 ? "lg:col-span-3" : "lg:col-span-2") : "";

            return (
              <Reveal key={group.category} delay={idx * 0.05} className={spanClass}>
                <div className="group glass relative flex h-full flex-col overflow-hidden rounded-xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_14px_34px_rgba(11,27,66,0.65)]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between border-b border-primary/15 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md border border-primary/25 bg-surface-2/85 p-1.5 text-primary">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                        {group.category}
                      </p>
                    </div>
                    <span className="rounded border border-primary/15 bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-primary/20 bg-background/65 px-3 py-1.5 font-mono text-xs text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface-2 hover:text-primary hover:shadow-[0_4px_16px_rgba(96,165,250,0.18)] sm:text-[13px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
