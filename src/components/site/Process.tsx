import { MapPin, PencilRuler, Hammer, Sun, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { processSteps } from "@/lib/site-data";

const icons: Record<string, LucideIcon> = { MapPin, PencilRuler, Hammer, Sun };

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden py-24 text-white"
      style={{ background: "var(--gradient-navy)" }}
    >
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-peach/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              How It Works
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              From sunlight to savings in 4 simple steps
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/15 md:block" />
          {processSteps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <Reveal key={step.title} delay={i * 0.12} className="relative">
                <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[image:var(--gradient-sky)] text-navy shadow-[var(--shadow-glow)]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 font-display text-sm font-bold text-peach">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
