import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function MapSection() {
  return (
    <section className="relative pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title={
            <>
              Serving <span className="text-gradient">Mumbai &amp; beyond</span>
            </>
          }
          subtitle="Visit our experience centre or book an on-site survey across the MMR region."
        />
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-elegant)]">
            <iframe
              title="Lumina Solar office location in Mumbai"
              src="https://www.google.com/maps?q=Bandra+Kurla+Complex,+Mumbai&output=embed"
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[420px] w-full border-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
