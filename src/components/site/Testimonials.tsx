import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = testimonials.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count],
  );

  useEffect(() => {
    const id = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => clearInterval(id);
  }, [count]);

  const t = testimonials[index];

  return (
    <section className="relative bg-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Loved by <span className="text-gradient">homeowners &amp; businesses</span>
            </>
          }
          subtitle="Real stories from customers who made the switch to clean energy."
        />

        <Reveal className="mt-14">
          <div className="relative mx-auto max-w-3xl">
            <div className="relative min-h-[20rem] overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-[var(--shadow-elegant)] sm:p-12">
              <Quote className="absolute right-8 top-8 h-14 w-14 text-primary/10" />
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} className="h-5 w-5 fill-peach text-peach" />
                    ))}
                  </div>
                  <p className="mt-6 font-display text-lg leading-relaxed text-navy sm:text-xl">
                    "{t.quote}"
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[image:var(--gradient-sky)] font-display text-sm font-bold text-navy">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-navy">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(index - 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-navy shadow-[var(--shadow-soft)] transition-transform hover:scale-110"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => go(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index ? "w-7 bg-primary" : "w-2.5 bg-border"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(index + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-navy shadow-[var(--shadow-soft)] transition-transform hover:scale-110"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
