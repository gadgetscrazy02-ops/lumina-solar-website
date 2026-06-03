import {
  Home,
  Building2,
  Factory,
  BatteryCharging,
  Wrench,
  Wallet,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { services } from "@/lib/site-data";

const icons: Record<string, LucideIcon> = {
  Home,
  Building2,
  Factory,
  BatteryCharging,
  Wrench,
  Wallet,
};

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              End-to-end <span className="text-gradient">solar solutions</span>
            </>
          }
          subtitle="From a single rooftop to megawatt industrial plants — engineered, installed and supported by one trusted team."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-elegant)]">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[image:var(--gradient-sky)] text-navy shadow-[var(--shadow-glow)]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-muted-foreground/40 transition-all group-hover:right-5 group-hover:top-5 group-hover:text-primary" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
