import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { projects } from "@/lib/site-data";

const filters = ["All", "Residential", "Commercial", "Industrial"] as const;
type Filter = (typeof filters)[number];

export function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.type === active)),
    [active],
  );

  return (
    <section id="projects" className="relative bg-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Powering homes &amp; businesses <span className="text-gradient">across the region</span>
            </>
          }
          subtitle="A selection of installations delivering real savings every single day."
        />

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active === f
                  ? "bg-navy text-white shadow-[var(--shadow-soft)]"
                  : "border border-border bg-card text-muted-foreground hover:text-navy"
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-elegant)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} solar installation in ${p.location}`}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-navy backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-primary" /> {p.location}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    {p.type}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-navy">{p.title}</h3>
                  <div className="mt-4 flex items-center gap-6">
                    <div>
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="font-display text-lg font-bold text-navy">{p.capacity}</p>
                    </div>
                    <div className="h-8 w-px bg-border" />
                    <div>
                      <p className="text-xs text-muted-foreground">Annual Savings</p>
                      <p className="font-display text-lg font-bold text-primary">{p.savings}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
