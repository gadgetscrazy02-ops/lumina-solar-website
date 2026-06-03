import { BadgeCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { trustBadges } from "@/lib/site-data";

export function TrustBar() {
  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="flex items-center justify-center gap-2 rounded-xl bg-white/60 px-4 py-3 text-center text-sm font-semibold text-navy shadow-[var(--shadow-soft)] backdrop-blur-md"
              >
                <BadgeCheck className="h-5 w-5 shrink-0 text-primary" />
                {badge}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
