import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { TestimonialCard, TestimonialGrid } from "@/components/blocks/TestimonialCard";
import CTABand from "@/components/blocks/CTABand";

export const metadata: Metadata = {
  title: "Evidence",
  description:
    "Four categories of evidence for the Off-Switch Method: field application data, individual case outcomes, testimonials, and practitioner validation.",
};

export default function Evidence() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 grain">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-deep-text leading-tight tracking-display mb-6">
              Evidence
            </h1>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl">
              Four categories of evidence for the Off-Switch Method: a field application
              study, individual case outcomes, testimonials from people who came here after
              other approaches had not produced lasting results, and validation from
              clinical and therapeutic professionals.
            </p>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl mt-4">
              The field application data is real and documented. It is not a peer-reviewed
              trial. That distinction is stated clearly here and should inform how you read
              what follows.
            </p>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl mt-4">
              The evidence is presented as it is.
            </p>
          </div>
        </div>
      </section>

      {/* PROOF HIERARCHY */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <p className="text-xs uppercase tracking-widest text-accent mb-10">
            How the evidence is structured
          </p>

          {/* Ukraine — primary proof tier, visually dominant */}
          <div className="border-2 border-accent bg-deep max-w-4xl mb-px">
            <div className="p-8 lg:p-10">
              <div className="flex items-start justify-between mb-6">
                <p className="text-xs uppercase tracking-widest text-accent">Primary field evidence</p>
                <p className="text-xs uppercase tracking-widest text-deep-muted">III</p>
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl font-light text-deep-text mb-4 tracking-display">
                Ukraine field application — 2022
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
                {[
                  { value: "7,000+", label: "participants" },
                  { value: "6", label: "cohort groups" },
                  { value: "42–60%", label: "PTSD symptom reduction" },
                  { value: "20", label: "clinicians trained" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-serif text-3xl lg:text-4xl font-light text-accent-dim tracking-display mb-1">
                      {s.value}
                    </p>
                    <p className="text-sm text-deep-muted leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-deep-muted leading-relaxed">
                Pre/post measurement across multiple cohorts. Results sustained at one-month follow-up.
                Field data — not a controlled trial.
              </p>
            </div>
          </div>

          {/* Secondary tiers — smaller, flanking */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border max-w-4xl">
            {[
              {
                rank: "I",
                label: "Individual outcomes",
                detail: "First-person reports from people who completed the full engagement. Named where permission was given.",
              },
              {
                rank: "II",
                label: "Case studies",
                detail: "Anonymized practitioner records. What the work addressed and what measurably changed.",
              },
              {
                rank: "IV",
                label: "Practitioner uptake",
                detail: "20 Ukrainian clinicians — therapists, psychologists, medical doctors — who trained in the method after experiencing it themselves.",
              },
            ].map((item) => (
              <div key={item.rank} className="bg-ground p-8">
                <p className="text-xs uppercase tracking-widest text-accent mb-3">{item.rank}</p>
                <p className="text-base font-medium text-ink mb-2">{item.label}</p>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UKRAINE FIELD APPLICATION */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-3">
            Field Application: Ukraine 2022
          </h2>
          <p className="text-base text-muted-light mb-8">
            The Off-Switch Method was deployed under active war conditions, at scale, with
            measured outcomes.
          </p>

          <div className="max-w-3xl space-y-4 mb-10">
            <p className="text-base text-ink-light leading-relaxed">
              In March 2022, two weeks after Russia&rsquo;s full invasion of Ukraine, a
              free online program was launched for Ukrainians experiencing war trauma. It
              ran for six months across six cohort groups — entirely online, in Russian, at
              no cost.
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              Total enrollment: approximately 7,000 participants.
              <br />
              80% were inside Ukraine during active hostilities. 20% were refugees abroad.
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              Format: six live sessions over approximately four weeks per cohort. Recordings
              available. Optional small-group mentoring delivered by trained Ukrainian
              practitioners.
            </p>
          </div>

          {/* Data table */}
          <div className="mb-6 overflow-x-auto">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">
              The data
            </p>
            <p className="text-sm text-muted leading-relaxed mb-5 max-w-2xl">
              PTSD symptoms were measured using a structured 21-item scale (maximum score
              105) before, at the end of, and four weeks after the program.
            </p>
            <table className="w-full text-sm border-collapse max-w-3xl">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 pr-6 text-xs uppercase tracking-widest text-muted-light font-normal">
                    Cohort
                  </th>
                  <th className="text-right py-3 pr-6 text-xs uppercase tracking-widest text-muted-light font-normal">
                    Pre-course
                  </th>
                  <th className="text-right py-3 pr-6 text-xs uppercase tracking-widest text-muted-light font-normal">
                    End of program
                  </th>
                  <th className="text-right py-3 pr-6 text-xs uppercase tracking-widest text-muted-light font-normal">
                    Reduction
                  </th>
                  <th className="text-right py-3 pr-6 text-xs uppercase tracking-widest text-muted-light font-normal">
                    4-week follow-up
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cohort: "Group 3", pre: "53.1", end: "21.5", reduction: "60%", followUp: "—" },
                  { cohort: "Group 4", pre: "62.7", end: "36.4", reduction: "42%", followUp: "34.9 (44%)" },
                  { cohort: "Group 5", pre: "69.2", end: "39.6", reduction: "43%", followUp: "37.2 (46%)" },
                ].map((row) => (
                  <tr key={row.cohort} className="border-b border-border-light">
                    <td className="py-3 pr-6 text-ink-light">{row.cohort}</td>
                    <td className="py-3 pr-6 text-right text-muted">{row.pre}</td>
                    <td className="py-3 pr-6 text-right text-muted">{row.end}</td>
                    <td className="py-3 pr-6 text-right font-medium text-accent">
                      {row.reduction}
                    </td>
                    <td className="py-3 pr-6 text-right text-muted">{row.followUp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-ground border border-border p-6 max-w-3xl mb-8">
            <p className="text-sm text-muted leading-relaxed">
              <em>The study population was participants who completed all six sessions —
              approximately 30% of each cohort&rsquo;s enrollment, representing roughly
              300–500 individuals across the measured groups. The 7,000 figure is total
              enrollment across all six cohorts. Results were consistent across Groups 3,
              4, and 5 and were sustained at one-month follow-up. This is field data, not
              a controlled trial. There was no control group.</em>
            </p>
          </div>

          <div className="max-w-3xl mb-6">
            <p className="text-xs uppercase tracking-widest text-accent mb-3">
              Professional uptake
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              As the program progressed, Ukrainian therapists, psychologists, and medical
              doctors who were participating in the sessions requested training in the
              Off-Switch Method. Twenty joined the delivery team.
            </p>
          </div>

          <Button href="/ukraine-project" variant="ghost" size="md">
            Full project documentation → Ukraine Project
          </Button>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-4">
            Individual outcomes
          </h2>
          <p className="text-base text-muted leading-relaxed max-w-2xl mb-10">
            These cases show what sustained 1:1 work produces across different presenting
            situations.
          </p>

          <div className="space-y-10 max-w-3xl">
            {[
              {
                title: "Post-Stroke Programmer",
                tag: "anonymized",
                presenting:
                  "32-year-old programmer. Three young children. Primary earner. Recovered physically from a stroke, but internally organized around the fixed belief he had approximately one year left to live — not a medical prognosis, but a deep conviction. High anxiety, catastrophic thinking, a reactive response to criticism creating ongoing professional difficulty, and a history of school bullying that had not been cleared.",
                addressed:
                  "Full foundational protocol. Systematic clearing of emotional history — completed in approximately one month through high-volume daily practice. Stress response to criticism reprogrammed. Internal time horizon extended from one year to ninety years through timeline work and direct belief-change conversation. Structural redesign of work and home arrangements.",
                changed:
                  "Cleared his full emotional history unusually fast. Internal time horizon shifted. During the final phase of the engagement, two major disruptions occurred — his employer ended his position, and he was diagnosed with a cardiac condition requiring surgery. He navigated both without breakdown or depressive episode.",
                shows:
                  "The method changes the underlying system. A real-world stress test — unplanned, mid-engagement — confirmed it.",
              },
              {
                title: "Grief Before a Funeral",
                tag: "anonymized",
                presenting:
                  "Client's father died four days before the session. Funeral three days away. Pattern after previous losses: function outwardly, carry the weight unprocessed for years.",
                addressed:
                  "Distinguished between grief — appropriate, not touched — and the destabilizing layers on top of it: the shock of the phone call, the hospital period. Those were cleared. A backward timeline walk allowed internal completion with his father. A forward walk rehearsed the upcoming funeral with the technique applied to each point of anticipated dread.",
                changed:
                  "Substantially calmer by the end of the session. The grief was present. The shock and anticipatory flooding were not.",
                shows:
                  "A single session, acute circumstances. The method distinguishes between what serves a function and what destabilizes without serving one.",
              },
              {
                title: "Three Simultaneous Crises",
                tag: "anonymized",
                presenting:
                  "Senior academic and institutional leader. Unexpected divorce. Terminal diagnosis of a parent she was caring for at home. Complete functional collapse at work. On antidepressants, sleeping poorly, considering long-term psychotherapy.",
                addressed:
                  "Full foundational protocol. Three months, seven to eight sessions. Stabilization, systematic clearing, future work, gradual reduction in external supports as her own regulation capacity grew.",
                changed:
                  "Sleep restored. Functional capacity at work recovered. The ongoing family situation — her parent's terminal illness, still present throughout the engagement — was being navigated from a stable baseline instead of from collapse.",
                shows:
                  "The standard protocol holds under simultaneous multi-layered crisis. Three major stressors, none of which resolved during the engagement.",
              },
            ].map((c, i) => (
              <div key={i} className="border border-border p-8">
                <div className="flex items-center gap-3 mb-5">
                  <h3 className="font-serif text-2xl font-light text-ink">{c.title}</h3>
                  <span className="text-xs text-muted-light border border-border-light px-2 py-0.5">
                    {c.tag}
                  </span>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-light mb-1">
                      Presenting situation
                    </p>
                    <p className="text-ink-light leading-relaxed">{c.presenting}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-light mb-1">
                      What the work addressed
                    </p>
                    <p className="text-ink-light leading-relaxed">{c.addressed}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-light mb-1">
                      What changed
                    </p>
                    <p className="text-ink-light leading-relaxed">{c.changed}</p>
                  </div>
                  <div className="border-t border-border-light pt-4">
                    <p className="text-xs uppercase tracking-widest text-muted-light mb-1">
                      What this shows
                    </p>
                    <p className="text-muted leading-relaxed italic">{c.shows}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-4">
            What participants report
          </h2>
          <p className="text-base text-muted leading-relaxed max-w-2xl mb-10">
            From people who came here after other approaches had not produced lasting
            results, or who came in conditions where standard approaches could not reach
            them.
          </p>
          <TestimonialGrid
            columns={2}
            testimonials={[
              {
                quote: "Panic attacks I had suffered from for more than 40 years disappeared. Not a single doctor had been able to help me with this.",
                attribution: "Nargiz Huseynzade",
              },
              {
                quote: "Not only did I get rid of the phantom siren in my head — in just three weeks I also resolved issues I had been working on for years in psychotherapy.",
                attribution: "Svetlana Valerievna",
                context: "Ukraine",
              },
              {
                quote: "My sleep has normalized. I am in a stable calm state despite war and daily bomb threats. Once again I have the desire to live and create.",
                attribution: "Elena Kopychenko",
                context: "Ukraine",
              },
              {
                quote: "For four years they could not find the right antidepressants for my anxiety-phobic disorder. Thanks to this method I began to feel better.",
                attribution: "Anna Zabara",
              },
              {
                quote: "I almost didn't try this. The method sounded too simple to do anything real. I expected placebo. What changed my mind wasn't the explanation — it was that situations which normally triggered a strong reaction just stopped hitting with the same intensity. I believed it because something shifted, not because it sounded impressive.",
                attribution: "Matt Hayes",
              },
            ]}
          />
        </div>
      </section>

      {/* PRACTITIONER VALIDATION */}
      <section className="py-16 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              Practitioner uptake
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The most significant professional signal from the Ukraine program was not the
              number of participants. It was what happened with the clinicians.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-8">
              Twenty Ukrainian therapists, psychologists, and medical doctors joined the
              delivery team — not through recruitment, but after experiencing the program
              themselves during active hostilities and concluding they needed to learn it
              for their own patients.
            </p>
            <TestimonialCard
              quote="I have been working with trauma for many years and currently have a large number of refugee clients with whom many standard methods do not produce results. This approach works and brings real benefit."
              attribution="Tatiana Dobrezmeny"
              context="trauma professional working with refugees"
            />
          </div>
        </div>
      </section>

      {/* ON THE EVIDENCE */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-ink mb-6">
              What this evidence is and is not
            </h2>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The Ukraine data is field evidence. Structured symptom measurement, three
              time points, multiple cohort groups, consistent results, sustained at
              follow-up. Not a randomized controlled trial. No control group. Study
              population was self-selected completers.
            </p>
            <p className="text-base text-ink-light leading-relaxed mb-4">
              The individual cases above come from practitioner records, presented
              anonymized. They represent range, not a selection of the most dramatic
              available.
            </p>
            <p className="text-base text-ink-light leading-relaxed">
              No independent peer-reviewed study has been published on this method. The
              evidence here is what currently exists — documented and honestly described.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        dark
        primary={{ label: "Book a first conversation", href: "/book" }}
        secondary={{ label: "See how 1:1 work is structured", href: "/one-to-one" }}
        tertiary={{ label: "Ukraine Project — full documentation", href: "/ukraine-project" }}
      />
    </>
  );
}
