import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import CTABand from "@/components/blocks/CTABand";

export const metadata: Metadata = {
  title: "About — Ugis Strauss",
  description:
    "Ugis Strauss built and led a major simulation-based management training organization for over two decades, working across the EU and international markets.",
};

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-20 grain">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-deep-text leading-tight tracking-display mb-6">
              Ugis Strauss
            </h1>
          </div>
        </div>
      </section>

      {/* CREDIBILITY TIMELINE */}
      <section className="pb-16 lg:pb-20 pt-16">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-accent mb-10">
            Background
          </p>
          <div className="max-w-3xl space-y-0">
            {[
              {
                period: "30+ years",
                label: "Applied work in high-stakes individual and organizational contexts",
                body: "Sustained practice across individual and group settings — developing and refining what became the Off-Switch Method.",
              },
              {
                period: "2 decades",
                label: "Simulation-based management training — EU and international",
                body: "Built and led a major training organization serving corporate, institutional, and executive education clients. Designed consequence-driven simulations that made leadership, negotiation, and execution behavior visible under pressure.",
              },
              {
                period: "Development",
                label: "The Off-Switch Method",
                body: "The method's phase structure, measurable completion criteria, and client-autonomy design emerged from sustained practice — not academic derivation. Defined architecture. Measurable scale. Clear endpoint.",
              },
              {
                period: "2022",
                label: "Ukraine field application",
                body: "Free online program for Ukrainians experiencing active war trauma. Six cohorts, six months, approximately 7,000 participants — 80% inside Ukraine during active hostilities. 42–60% average PTSD symptom reduction.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex gap-8 pb-10 relative ${i < 3 ? "border-l border-border ml-3" : "ml-3"}`}
              >
                <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-accent shrink-0" />
                <div className="ml-8">
                  <p className="text-xs uppercase tracking-widest text-accent mb-1">{item.period}</p>
                  <p className="font-serif text-lg font-light text-ink mb-2">{item.label}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD DEVELOPMENT */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              How the method developed
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The Off-Switch Method grew from the gap between what the standard approaches
              offered and what the problems actually required. Thirty years of applied
              individual and organizational work. The method&rsquo;s phase structure,
              measurable completion criteria, and autonomy design — the principle that the
              client owns the primary tool from Session 1 — came from sustained practice,
              not from academic derivation.
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              It is not a personal style. It has a defined architecture, a measurable scale,
              and a clear endpoint.
            </p>
          </div>
        </div>
      </section>

      {/* UKRAINE */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              Ukraine 2022
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              In 2022, following Russia&rsquo;s full invasion of Ukraine, the method was
              applied as a free online program for Ukrainians experiencing active war
              trauma. It ran for six months, across six cohort groups, with approximately
              7,000 participants — 80% of them inside Ukraine during active hostilities.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-6">
              Twenty Ukrainian therapists, psychologists, and medical doctors participated
              in the program, requested training in the method, and joined the delivery
              team.
            </p>
            <Button href="/ukraine-project" variant="ghost" size="sm">
              Full documentation on the Ukraine Project page →
            </Button>
          </div>
        </div>
      </section>

      {/* WHY THE METHOD IS STRUCTURED AS IT IS */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              Why the method is structured as it is
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The three-phase sequence came from what the work required. Accumulated
              emotional load has to be reduced before deeper material can be addressed
              without destabilizing. That sequencing is a practical requirement.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The measurable scale — 0 to 5 — is in the method because the work needed a
              completion criterion the client could observe directly. Not interpret. Not
              estimate. Observe.
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              The engagement ends when the work is done. &ldquo;Done&rdquo; is a real
              state: the presenting issues no longer activate, the symptom score has reached
              its completion range, the client is self-directed. That is the endpoint the
              method is built toward.
            </p>
          </div>
        </div>
      </section>

      {/* THE WORK NOW */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              The work now
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              Ugis delivers the method personally in 1:1 engagements. He has applied it in
              group settings, trained practitioners in it, and consulted on institutional
              applications.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Practitioners and professionals with a serious interest in referral or
              collaboration are welcome to use the institutional inquiry form on the For
              Institutions page.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-base text-ink-light leading-relaxed mb-8">
              1:1 work with Ugis begins with a 45-minute conversation — a clear description
              of the situation, a clear picture of what the engagement involves, and an
              honest assessment of fit.
            </p>
            <Button href="/book" variant="primary" size="lg">
              Book a first conversation
            </Button>
            <div className="mt-4">
              <Button href="/for-institutions" variant="ghost" size="sm">
                For Institutions →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
