import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Bot } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { advisorQuestions } from "@/lib/site-data";

export function SolarAdvisor() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Solar Advisor"
          title={
            <>
              Ask our <span className="text-gradient">Solar Advisor</span>
            </>
          }
          subtitle="Instant answers to the questions we hear most. Tap a question to learn more."
        />

        <Reveal className="mt-14">
          <div className="grid gap-6 rounded-[2rem] border border-border bg-card p-6 shadow-[var(--shadow-elegant)] lg:grid-cols-[1fr_1.3fr] lg:p-8">
            {/* Question list */}
            <div className="space-y-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" /> Popular questions
              </div>
              {advisorQuestions.map((item, i) => (
                <button
                  key={item.q}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                    active === i
                      ? "border-primary bg-primary/10 text-navy shadow-[var(--shadow-soft)]"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  <Send className="h-4 w-4 shrink-0 text-primary" />
                  {item.q}
                </button>
              ))}
            </div>

            {/* Answer panel */}
            <div
              className="relative flex flex-col overflow-hidden rounded-3xl p-7 text-white"
              style={{ background: "var(--gradient-navy)" }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-sky)] text-navy">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold">Lumina Advisor</p>
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Online
                  </p>
                </div>
              </div>

              <div className="mt-6 flex-1 space-y-4">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-white/10 px-4 py-3 text-sm backdrop-blur-md">
                  {advisorQuestions[active].q}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[image:var(--gradient-sunrise)] px-4 py-3 text-sm leading-relaxed text-navy"
                  >
                    {advisorQuestions[active].a}
                  </motion.div>
                </AnimatePresence>
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Talk to a human expert
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
