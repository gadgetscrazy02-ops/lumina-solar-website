import { Sun, Facebook, Instagram, Linkedin, Twitter, Phone, Mail, MapPin } from "lucide-react";

const columns = [
  {
    title: "Services",
    links: [
      "Residential Solar",
      "Commercial Solar",
      "Industrial Solar",
      "Battery Storage",
      "Solar Financing",
    ],
  },
  {
    title: "Projects",
    links: ["Mumbai", "Navi Mumbai", "Thane", "Pune", "All Case Studies"],
  },
];

const socials = [Facebook, Instagram, Linkedin, Twitter];

export function Footer() {
  return (
    <footer className="relative overflow-hidden text-white" style={{ background: "var(--gradient-navy)" }}>
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-sunrise)] text-navy">
                <Sun className="h-5 w-5" />
              </span>
              Lumina<span className="text-primary">Solar</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Mumbai's premium solar solutions provider — engineering a cleaner, brighter and more
              affordable energy future.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-primary hover:text-navy"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-peach">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/60 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-peach">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary" /> hello@luminasolar.in
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Bandra Kurla Complex,
                Mumbai 400051
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumina Solar. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
