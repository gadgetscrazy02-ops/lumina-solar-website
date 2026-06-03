import { motion } from "framer-motion";
import { Sun, Calculator, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-solar.jpg";
import { stats } from "@/lib/site-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pt-28 pb-16"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* glow + floating elements */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -right-32 -top-24 h-[36rem] w-[36rem] rounded-full opacity-70 blur-3xl"
          style={{ background: "var(--gradient-glow)" }}
        />
        <div className="animate-float-slow absolute left-[6%] top-[28%] h-16 w-16 rounded-2xl bg-white/50 backdrop-blur-md" />
        <div className="animate-float-soft absolute right-[10%] top-[60%] h-10 w-10 rounded-full bg-peach/60 blur-[1px]" />
        <Sun className="animate-spin-slow absolute right-[14%] top-[16%] h-24 w-24 text-peach/50" />
        {/* particles */}
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-primary/40"
            style={{ left: `${(i * 7 + 5) % 95}%`, top: `${(i * 13 + 10) % 90}%` }}
            animate={{ y: [0, -28, 0], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-sm font-medium text-navy shadow-[var(--shadow-soft)] backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-primary" /> Mumbai's Premium Solar Provider
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] text-navy sm:text-5xl lg:text-6xl"
          >
            Power Your Future With{" "}
            <span className="text-gradient">Smart Solar Energy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg text-muted-foreground"
          >
            Reduce electricity costs, increase sustainability, and switch to clean energy with
            premium solar solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-elegant)] transition-transform hover:scale-105"
            >
              Get Free Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/70 px-7 py-3.5 text-sm font-semibold text-navy backdrop-blur-md transition-transform hover:scale-105"
            >
              <Calculator className="h-4 w-4" /> Calculate Savings
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-4">
                <p className="font-display text-2xl font-bold text-navy">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="animate-float-soft overflow-hidden rounded-[2rem] border border-white/50 shadow-[var(--shadow-elegant)]">
            <img
              src={heroImage}
              alt="Luxury Mumbai home with rooftop solar panels at sunrise"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="glass-card absolute -bottom-6 -left-4 hidden rounded-2xl px-5 py-4 sm:block">
            <p className="text-xs text-muted-foreground">Live generation</p>
            <p className="font-display text-xl font-bold text-navy">42.6 MWh today</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
