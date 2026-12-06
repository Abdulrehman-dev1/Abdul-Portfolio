import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { MagneticButton, Reveal, SectionHeading } from "./primitives";
import { profile } from "@/data/portfolio";

export function Contact() {
  const contactItems = [
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      Icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { Icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-primary/15 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_32rem_at_50%_20%,rgba(23,37,84,0.6),transparent_65%),radial-gradient(36rem_24rem_at_85%_85%,rgba(96,165,250,0.09),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dot-bg opacity-60 [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]"
      />
      <svg
        aria-hidden
        viewBox="0 0 1200 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 390H420L490 320H1200" stroke="#60A5FA" strokeWidth="1" />
        <circle cx="490" cy="320" r="3" fill="#60A5FA" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          index="04"
          title="Contact"
          subtitle="Have a system to build or scale? Reach out directly — I'll get back to you."
        />

        <Reveal>
          <div className="glass relative mb-6 overflow-hidden rounded-xl border-l-2 border-l-primary/65 p-6 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 circuit-bg opacity-35 [mask-image:radial-gradient(60%_80%_at_90%_50%,black,transparent)]"
            />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-2/80 px-3 py-1 font-mono text-[11px] text-primary">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-primary"
                    style={{ animation: "pulse-dot 2.2s ease-in-out infinite" }}
                  />
                  {profile.location} · Remote Ready
                </span>
                <h3 className="mt-4 text-xl font-semibold text-foreground sm:text-2xl">
                  Let&apos;s build something reliable together.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Open to full-stack engineering roles, long-term product teams, and architecture
                  work across Laravel, Next.js, and React.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" />
                  Send an Email
                </MagneticButton>
                <MagneticButton href={profile.linkedin} variant="outline" external>
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </MagneticButton>
                <MagneticButton href={profile.github} variant="outline" external>
                  <Github className="h-4 w-4" />
                  GitHub
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactItems.map(({ Icon, label, value, href }, i) => {
            const content = (
              <>
                <span className="rounded-md border border-primary/25 bg-surface-2/85 p-2.5 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-primary/85 uppercase">
                    {label}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-foreground">{value}</p>
                </div>
                {href ? (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                ) : null}
              </>
            );

            return (
              <Reveal key={label} delay={i * 0.06}>
                {href ? (
                  <a
                    href={href}
                    className="group glass flex h-full items-center gap-4 rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_12px_30px_rgba(11,27,66,0.65)]"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="glass flex h-full items-center gap-4 rounded-xl p-5">
                    {content}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
