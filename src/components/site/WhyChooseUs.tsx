import {
  Sun,
  HardHat,
  Zap,
  ShieldCheck,
  Activity,
  Headphones,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { whyChooseUs } from "@/lib/site-data";

const icons: Record<string, LucideIcon> = {
  Sun,
  HardHat,
  Zap,
  ShieldCheck,
  Activity,
  Headphones,
};

export function WhyChooseUs() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Built for <span className="text-gradient-sunrise">performance &amp; peace of mind</span>
            </>
          }
          subtitle="Premium hardware, certified expertise and a partner that stays with you for the long haul."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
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
