import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { TestimonialCard } from "@/components/blocks/TestimonialCard";

export const metadata: Metadata = {
  title: "For Institutions",
  description:
    "The Off-Switch Method has been applied at scale — 7,000 participants in active conflict conditions. For HR directors, crisis-response teams, and institutions managing workforce emotional load.",
};

export default function ForInstitutions() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 grain">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-deep-text leading-tight tracking-display mb-6">
              For Institutions
            </h1>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl mb-4">
              The Off-Switch Method has been applied at scale. In 2022, it ran as a
              six-month program for 7,000 Ukrainians experiencing active war trauma — 80%
              inside Ukraine during active hostilities. The results are documented on the
              Evidence page.
            </p>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl">
              The method is designed for structural problems — sustained emotional load,
              burnout, trauma exposure, high-pressure conditions affecting teams and
              workforces, not only individuals.
            </p>
          </div>
        </div>
      </section>

      {/* WHERE IT APPLIES */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-8">
            Where this applies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {[
              "Organizations in humanitarian, emergency response, frontline, and medical settings — where high pressure and crisis exposure are built into the work, not temporary.",
              "Leadership and senior teams where chronic load has affected how clearly people think, how they respond under pressure, and how much capacity they actually have.",
              "Organizations going through or recovering from a significant period of sustained difficulty — where the immediate situation has passed but people are still carrying the weight of it.",
              "Institutions considering structured group delivery as a systematic response to emotional load at the team or workforce level.",
            ].map((item, i) => (
              <div key={i} className="bg-ground border border-border p-6">
                <p className="text-base text-ink-light leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMATS */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-8">
            Formats
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl">
            <div className="border border-border p-8">
              <p className="text-xs uppercase tracking-widest text-accent mb-4">
                Group delivery
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                A structured cohort program — six sessions over approximately four weeks.
                Participants learn and apply the primary tool independently between
                sessions. This is the format used in the Ukraine program.
              </p>
            </div>
            <div className="border border-border p-8">
              <p className="text-xs uppercase tracking-widest text-accent mb-4">
                Individual work within an organizational context
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                1:1 engagements with specific individuals — leaders, key personnel, or
                people in high-exposure roles — commissioned by the organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UKRAINE PROOF */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              Applied at scale: Ukraine 2022
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              In March 2022, the Off-Switch Method was launched as a free online program
              for Ukrainians experiencing active war trauma. Six cohorts. Six months.
              Approximately 7,000 participants — 80% inside Ukraine during active
              hostilities.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              Average PTSD symptom reduction of 42–60% at program completion, measured on
              a structured 105-point scale. Results sustained at one-month follow-up.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-6">
              Twenty Ukrainian therapists, psychologists, and medical doctors participated
              in the program, requested training in the method, and joined the delivery
              team.
            </p>
            <p className="text-sm text-muted italic mb-8">
              This is field data — pre/post measurement across multiple cohorts, not a
              controlled trial. Full methodology is on the Evidence page.
            </p>
            <Button href="/ukraine-project" variant="ghost" size="sm">
              Full project documentation → Ukraine Project
            </Button>
          </div>
        </div>
      </section>

      {/* WHAT INSTITUTIONS FIND RELEVANT */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-8">
            What institutions find relevant
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mb-10">
            {[
              {
                label: "Measurable",
                body: "Progress is tracked on a structured scale at each session. Outcomes are specific numbers, not general impressions.",
              },
              {
                label: "Finite",
                body: "The engagement has a defined structure and a clear endpoint. It is not an ongoing attendance model.",
              },
              {
                label: "Transferable",
                body: "Participants own and apply the primary tool independently from Session 1. Delivery does not depend on continuous practitioner involvement.",
              },
              {
                label: "Field-tested",
                body: "The Ukraine program produced documented outcomes across thousands of participants in serious conditions.",
              },
            ].map((item) => (
              <div key={item.label} className="bg-surface border border-border p-8">
                <p className="text-base font-medium text-ink mb-3">{item.label}</p>
                <p className="text-sm text-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl">
            <TestimonialCard
              quote="I have been working with trauma for many years and currently have a large number of refugee clients with whom many standard methods do not produce results. This approach works and brings real benefit."
              attribution="Tatiana Dobrezmeny"
              context="trauma professional working with refugees"
            />
          </div>
        </div>
      </section>

      {/* PRACTITIONERS DOORWAY */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-light text-ink mb-4">
              For practitioners and professionals
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Therapists, psychologists, and mental health professionals with a serious
              interest in referral or professional collaboration are welcome to use the
              inquiry form below. Select &ldquo;Professional referral or
              collaboration&rdquo; from the inquiry type options.
            </p>
          </div>
        </div>
      </section>

      {/* STARTING AN INQUIRY */}
      <section className="py-20 lg:py-24 bg-deep">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-accent-dim mb-4">
              Next step
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-deep-text mb-4 tracking-display">
              Starting an institutional conversation
            </h2>
            <p className="text-base text-deep-muted leading-relaxed mb-4">
              The first step is a conversation about the organization&rsquo;s context —
              what is present, what has been tried, and what kind of application may be
              relevant. The conversation establishes whether there is a fit; it is not a
              proposal.
            </p>
            <p className="text-sm text-deep-muted leading-relaxed mb-10">
              What to bring: a description of the environment and the nature of the problem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/institutional-inquiry" variant="primary" size="lg">
                Begin an institutional inquiry
              </Button>
              <Button href="/evidence" variant="ghost-light" size="lg">
                See the Evidence →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
