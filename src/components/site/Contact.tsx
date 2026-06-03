import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Phone, Mail, MapPin, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { propertyTypes } from "@/lib/site-data";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    bill: "",
    property: "Residential",
  });

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Frontend-only: simulate submission with local state.
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", email: "", bill: "", property: "Residential" });
    }, 4500);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              Get In Touch
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
              Get your free <span className="text-gradient">solar consultation</span>
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Share a few details and our energy experts will design a tailored proposal — no cost,
              no obligation.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: Phone, label: "Call us", value: "+91 98765 43210" },
                { icon: Mail, label: "Email", value: "hello@luminasolar.in" },
                { icon: MapPin, label: "Office", value: "Bandra Kurla Complex, Mumbai 400051" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="font-display font-semibold text-navy">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15}>
            <div className="relative rounded-[2rem] border border-border bg-card p-7 shadow-[var(--shadow-elegant)] lg:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <CheckCircle2 className="h-16 w-16 text-primary" />
                    <h3 className="mt-5 font-display text-2xl font-bold text-navy">Thank you!</h3>
                    <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                      Your request has been received. Our team will reach out within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Full Name"
                        value={form.name}
                        onChange={(v) => update("name", v)}
                        placeholder="Rohan Mehta"
                        required
                      />
                      <Field
                        label="Phone"
                        type="tel"
                        value={form.phone}
                        onChange={(v) => update("phone", v)}
                        placeholder="+91 ..."
                        required
                      />
                    </div>
                    <Field
                      label="Email"
                      type="email"
                      value={form.email}
                      onChange={(v) => update("email", v)}
                      placeholder="you@email.com"
                      required
                    />
                    <Field
                      label="Monthly Bill Amount (₹)"
                      type="number"
                      value={form.bill}
                      onChange={(v) => update("bill", v)}
                      placeholder="5000"
                    />
                    <div>
                      <label className="text-sm font-medium text-navy">Property Type</label>
                      <select
                        value={form.property}
                        onChange={(e) => update("property", e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary"
                      >
                        {propertyTypes.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-elegant)] transition-transform hover:scale-[1.02]"
                    >
                      Request Free Consultation <Send className="h-4 w-4" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-navy">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  );
}
