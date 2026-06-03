import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Zap, Leaf, Smile, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { counterStats } from "@/lib/site-data";

const icons: Record<string, LucideIcon> = { Building2, Zap, Leaf, Smile };

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  return (
    <section
      className="relative overflow-hidden py-24 text-white"
      style={{ background: "var(--gradient-navy)" }}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-peach/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-peach">
            Our Impact
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Numbers that power our <span className="text-gradient">reputation</span>
          </h2>
          <p className="mt-3 text-white/60">
            A decade of clean-energy excellence across Mumbai and beyond.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {counterStats.map((s, i) => {
            const Icon = icons[s.icon] ?? Building2;
            return (
              <Reveal key={s.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-md transition-colors hover:bg-white/10"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[image:var(--gradient-sunrise)] text-navy">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-white/60">{s.label}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
