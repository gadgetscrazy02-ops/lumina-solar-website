import { motion } from "framer-motion";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="relative px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-center shadow-[var(--shadow-elegant)] sm:px-12 lg:py-20"
            style={{ background: "var(--gradient-navy)" }}
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-peach/20 blur-3xl" />
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-peach"
            >
              <Sparkles className="h-3.5 w-3.5" /> Limited-time subsidy assistance
            </motion.span>

            <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Ready to cut your power bill by up to{" "}
              <span className="text-gradient">90%?</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/70">
              Book a free, no-obligation site survey today. Our experts design a tailored solar
              proposal with exact savings — delivered within 24 hours.
            </p>

            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-sunrise)] px-8 py-3.5 text-sm font-semibold text-navy shadow-[var(--shadow-peach)] transition-transform hover:scale-105"
              >
                Get Free Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> +91 98765 43210
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
