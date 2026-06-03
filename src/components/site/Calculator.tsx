import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator as CalcIcon, IndianRupee, Sun, Clock, Leaf, Gauge } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { propertyTypes, locations } from "@/lib/site-data";

const propertyFactor: Record<string, number> = {
  Residential: 1,
  Commercial: 1.15,
  Industrial: 1.3,
};

// Higher irradiance regions generate slightly more per kW.
const locationFactor: Record<string, number> = {
  Mumbai: 1,
  "Navi Mumbai": 1.02,
  Thane: 1.03,
  Pune: 1.08,
};

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

export function Calculator() {
  const [bill, setBill] = useState(5000);
  const [property, setProperty] = useState<string>("Residential");
  const [location, setLocation] = useState<string>("Mumbai");

  const result = useMemo(() => {
    const tariff = 9; // ₹ per unit
    const monthlyUnits = bill / tariff;
    const dailyUnits = monthlyUnits / 30;
    const sunHours = 4.5 * locationFactor[location];
    // System size in kW needed to cover consumption
    const systemSize = Math.max(1, dailyUnits / sunHours);
    const annualSavings = bill * 12 * 0.9 * propertyFactor[property];
    const systemCost = systemSize * 62000; // ~₹62k per kW installed
    const payback = systemCost / annualSavings;
    const carbon = systemSize * 1.4; // tonnes CO2 / year approx
    return {
      annualSavings,
      systemSize,
      payback,
      carbon,
    };
  }, [bill, property, location]);

  const outputs = [
    {
      icon: IndianRupee,
      label: "Estimated Annual Savings",
      value: `₹${formatINR(result.annualSavings)}`,
    },
    { icon: Gauge, label: "Recommended System Size", value: `${result.systemSize.toFixed(1)} kW` },
    { icon: Clock, label: "Payback Period", value: `${result.payback.toFixed(1)} years` },
    {
      icon: Leaf,
      label: "Carbon Reduction",
      value: `${result.carbon.toFixed(1)} t CO₂ / yr`,
    },
  ];

  return (
    <section id="calculator" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Solar Savings Calculator"
          title={
            <>
              See your savings in <span className="text-gradient">seconds</span>
            </>
          }
          subtitle="Adjust the details below for an instant, no-obligation estimate. All calculated right in your browser."
        />

        <Reveal className="mt-14">
          <div className="grid gap-8 rounded-[2rem] border border-border bg-card p-6 shadow-[var(--shadow-elegant)] lg:grid-cols-2 lg:p-10">
            {/* Inputs */}
            <div className="space-y-8">
              <div className="flex items-center gap-3 text-navy">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-sky)]">
                  <CalcIcon className="h-5 w-5" />
                </span>
                <p className="font-display text-lg font-semibold">Your details</p>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-navy">Monthly Electricity Bill</label>
                  <span className="font-display text-lg font-bold text-primary">
                    ₹{formatINR(bill)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={100000}
                  step={500}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-[oklch(0.78_0.115_234)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>₹1,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-navy">Property Type</label>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {propertyTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setProperty(t)}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                        property === t
                          ? "border-primary bg-primary/15 text-navy"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-navy">Location</label>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {locations.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLocation(l)}
                      className={`rounded-xl border px-2.5 py-2.5 text-sm font-medium transition-all ${
                        location === l
                          ? "border-primary bg-primary/15 text-navy"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div
              className="relative overflow-hidden rounded-3xl p-7 text-white"
              style={{ background: "var(--gradient-navy)" }}
            >
              <Sun className="animate-spin-slow absolute -right-6 -top-6 h-28 w-28 text-peach/30" />
              <p className="relative text-sm text-white/70">Your personalised estimate</p>
              <p className="relative mt-1 font-display text-2xl font-bold">
                Switch to solar &amp; save
              </p>

              <div className="relative mt-6 grid grid-cols-2 gap-4">
                {outputs.map((o) => (
                  <motion.div
                    key={o.label}
                    initial={false}
                    className="rounded-2xl bg-white/10 p-4 backdrop-blur-md"
                  >
                    <o.icon className="h-5 w-5 text-peach" />
                    <motion.p
                      key={o.value}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 font-display text-xl font-bold"
                    >
                      {o.value}
                    </motion.p>
                    <p className="mt-1 text-xs text-white/60">{o.label}</p>
                  </motion.div>
                ))}
              </div>

              <a
                href="#contact"
                className="relative mt-6 inline-flex w-full items-center justify-center rounded-full bg-[image:var(--gradient-sunrise)] px-6 py-3 text-sm font-semibold text-navy transition-transform hover:scale-[1.02]"
              >
                Claim these savings
              </a>
              <p className="relative mt-3 text-center text-xs text-white/50">
                * Indicative estimate. A free site survey gives exact figures.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
