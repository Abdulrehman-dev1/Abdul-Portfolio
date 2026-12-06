import {
  Briefcase,
  CreditCard,
  Globe,
  GraduationCap,
  History,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import { experience, profile } from "@/data/portfolio";

const focusAreas = [
  {
    Icon: Globe,
    label: "Marketplaces & Portals",
    detail: "Live bidding, multi-role property platforms, and custom CMS builds",
  },
  {
    Icon: CreditCard,
    label: "Payments & Subscriptions",
    detail: "Stripe webhooks, PayFast, Google Pay, subscriptions, and wallet ledgers",
  },
  {
    Icon: ShieldCheck,
    label: "Auth & Architecture",
    detail: "Cross-domain SSO, RBAC permissions, real-time Firestore, and REST APIs",
  },
];

export function About() {
  const infoCards = [
    ...experience.map((item) => ({
      Icon: item.current ? Briefcase : History,
      label: item.current ? "Current Role" : "Previous Role",
      value: `${item.role} · ${item.company}`,
      meta: item.details ? `${item.period} · ${item.details}` : item.period,
    })),
    {
      Icon: GraduationCap,
      label: "Education",
      value: profile.education,
      meta: undefined,
    },
    {
      Icon: MapPin,
      label: "Based in",
      value: profile.location,
      meta: undefined,
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden border-t border-primary/15 py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(52rem_32rem_at_15%_30%,rgba(23,37,84,0.6),transparent_65%),radial-gradient(38rem_26rem_at_88%_75%,rgba(96,165,250,0.09),transparent_62%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dot-bg opacity-70 [mask-image:radial-gradient(80%_70%_at_35%_45%,black,transparent)]"
      />
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 120H340L410 190H1200" stroke="#60A5FA" strokeWidth="1" />
        <path d="M0 470H760L830 400H1200" stroke="#60A5FA" strokeWidth="1" />
        <circle cx="340" cy="120" r="3" fill="#60A5FA" />
        <circle cx="830" cy="400" r="3" fill="#60A5FA" />
        <rect x="920" y="75" width="160" height="160" rx="12" stroke="#60A5FA" strokeWidth="1" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          index="01"
          title="About"
          subtitle="Engineering reliable full-stack systems with clean architecture and measurable production impact."
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="h-full">
            <article className="glass relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-xl p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-primary">~/whoami</p>
                  <span className="rounded border border-primary/20 bg-surface-2/75 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-primary/90 uppercase">
                    Full Stack Engineer
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {profile.bio}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I focus on backend architecture that holds up under load and frontends that feel
                  instant — auctions, subscriptions, checkout flows, and the APIs that tie them
                  together.
                </p>
              </div>

              <div className="border-t border-primary/15 pt-4">
                <p className="font-mono text-[11px] tracking-[0.2em] text-primary/85 uppercase">
                  Core Focus
                </p>
                <div className="mt-3 space-y-2.5">
                  {focusAreas.map(({ Icon, label, detail }) => (
                    <div
                      key={label}
                      className="flex items-start gap-3 rounded-lg border border-primary/15 bg-background/55 px-3.5 py-2.5 transition-colors duration-200 hover:border-primary/35"
                    >
                      <span className="mt-0.5 rounded-md border border-primary/20 bg-surface-2/80 p-1.5 text-primary">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-foreground">{label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid auto-rows-fr gap-3.5">
            {infoCards.map(({ Icon, label, value, meta }, i) => (
              <Reveal key={`${label}-${value}`} delay={i * 0.06} className="h-full">
                <div className="glass flex h-full items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(96,165,250,0.1)]">
                  <span className="h-fit shrink-0 rounded-md border border-primary/25 bg-surface-2/85 p-2 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-primary/85 uppercase">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
                    {meta ? (
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{meta}</p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
