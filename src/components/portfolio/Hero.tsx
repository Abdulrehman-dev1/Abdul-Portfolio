import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { HeroConsole } from "./HeroConsole";
import { MagneticButton } from "./primitives";
import { profile, stats } from "@/data/portfolio";

function TypewriterTitle({ titles }: { titles: string[] }) {
  const initialTitle = titles[0] ?? "";
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(initialTitle);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(initialTitle);
      return;
    }

    const current = titles[index] ?? "";
    const doneTyping = text === current;
    const doneDeleting = text.length === 0;

    let delay = deleting ? 36 : 78;
    if (paused) delay = 1600;
    else if (doneTyping && !deleting) delay = 1600;
    else if (doneDeleting && deleting) delay = 320;

    const timer = window.setTimeout(() => {
      if (paused) {
        setPaused(false);
        setDeleting(true);
        return;
      }

      if (!deleting && !doneTyping) {
        setText(current.slice(0, text.length + 1));
        return;
      }

      if (!deleting && doneTyping) {
        setDeleting(true);
        return;
      }

      if (deleting && !doneDeleting) {
        setText(current.slice(0, text.length - 1));
        return;
      }

      setDeleting(false);
      setIndex((i) => (i + 1) % titles.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, index, initialTitle, paused, text, titles]);

  return (
    <span className="block min-h-[1.15em] text-primary glow-text">
      <span className="sr-only">{initialTitle}</span>
      <span aria-hidden="true">
        {text}
        <span
          className="ml-0.5 inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] bg-primary align-baseline"
          style={{ animation: "pulse-dot 1s steps(1) infinite" }}
        />
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-bg" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(75%_65%_at_50%_38%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 circuit-bg opacity-75 [mask-image:radial-gradient(65%_55%_at_72%_40%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[8%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.14),transparent_65%)] blur-3xl animate-[ambient-drift_14s_ease-in-out_infinite]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 grain opacity-[0.04]" />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-surface-1/75 px-4 py-1.5 backdrop-blur-md"
            >
              <span
                className="h-2 w-2 rounded-full bg-primary"
                style={{ animation: "pulse-dot 2.2s ease-in-out infinite" }}
              />
              <span className="font-mono text-xs tracking-wide text-primary">
                Available for Full-Stack Opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]"
            >
              {profile.name}
              <TypewriterTitle titles={profile.titles} />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton href="#projects">Explore Projects</MagneticButton>
              <MagneticButton href="#contact" variant="outline">
                Get in Touch
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-11 grid gap-3.5 sm:grid-cols-3"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass rounded-lg border-l-2 border-l-primary/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_8px_24px_rgba(96,165,250,0.12)]"
                >
                  <p className="font-mono text-2xl font-bold text-primary glow-text">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-9 flex items-center gap-3"
            >
              {[
                { href: profile.github, Icon: Github, label: "GitHub" },
                { href: profile.linkedin, Icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${profile.email}`, Icon: Mail, label: "Email" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="rounded-md border border-primary/20 bg-surface-1/60 p-2.5 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/55 hover:bg-surface-2/80 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </div>

          <HeroConsole />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="mt-10 hidden justify-end sm:flex"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            scroll to explore
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
