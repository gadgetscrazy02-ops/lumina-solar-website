import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { blogPosts } from "@/lib/site-data";

const tagColors: Record<string, string> = {
  Subsidy: "bg-primary/15 text-primary",
  Guide: "bg-peach/40 text-navy",
  Finance: "bg-navy/10 text-navy",
  Benefits: "bg-secondary text-primary",
};

export function Blog() {
  return (
    <section id="blog" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="From the Blog"
          title={
            <>
              Learn before you <span className="text-gradient">switch</span>
            </>
          }
          subtitle="Guides and insights to help you make a confident, informed solar decision."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.07}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1.5 hover:shadow-[var(--shadow-elegant)]">
                <span
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                    tagColors[post.tag] ?? "bg-secondary text-primary"
                  }`}
                >
                  {post.tag}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-primary transition-transform group-hover:translate-x-0.5">
                    Read <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
