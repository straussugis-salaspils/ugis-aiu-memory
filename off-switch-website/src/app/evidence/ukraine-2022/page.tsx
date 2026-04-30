import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Ukraine Field Application — 2022 | Evidence",
  description:
    "The Off-Switch Method was delivered online to approximately 7,000 Ukrainians experiencing war-related trauma in 2022. PTSD symptom reduction of 42–60% across measured cohorts. Field evidence, not a controlled trial.",
};

export default function Ukraine2022() {
  return (
    <>
      {/* HERO */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 grain">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-deep-muted mb-4">
              <Link href="/evidence" className="hover:text-deep-text transition-colors">
                Evidence
              </Link>
              <span className="mx-2 text-deep-muted/40">·</span>
              <span>Field Application</span>
            </p>
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-deep-text leading-tight tracking-display mb-6">
              Ukraine Field Application — 2022
            </h1>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl mb-4">
              In March 2022, the Off-Switch Method was delivered online to Ukrainians
              experiencing war-related trauma, at scale, with structured symptom tracking
              across multiple cohorts.
            </p>
            <p className="text-sm text-deep-muted/70 leading-relaxed max-w-2xl">
              Field application data. Not a controlled clinical trial. No control group.
              Results reflect participants who completed all six sessions of the measured
              program.
            </p>
          </div>
        </div>
      </section>

      {/* EVIDENCE CARD */}
      <section className="py-14 lg:py-16 bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <p className="text-xs uppercase tracking-widest text-accent mb-6">Evidence card</p>
          <div className="max-w-3xl overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  ["Evidence type", "Field application data across multiple online cohorts. Not a randomized controlled trial."],
                  ["Program context", "Free online trauma-support program launched after Russia's full-scale invasion of Ukraine in March 2022. Delivered in Russian, at no cost to participants."],
                  ["Total enrollment", "Approximately 7,000 participants across six cohort groups."],
                  ["Geographic distribution", "Approximately 80% inside Ukraine during active hostilities. Approximately 20% refugees abroad."],
                  ["Completion rate", "Approximately 30% of each cohort completed all six sessions. Public measurement data reflects completers only."],
                  ["Measurement", "Structured 21-item PTSD symptom scale, maximum score 105. Measured before the program, at the end of the program, and at one-month follow-up where conducted."],
                  ["Primary outcome", "Among completing participants in the publicly shown measured cohorts, PTSD symptom scores reduced by approximately 42–60% by the end of the program."],
                  ["Follow-up", "Where one-month follow-up was conducted, reductions were sustained."],
                  ["Practitioner uptake", "Twenty Ukrainian therapists, psychologists, and medical doctors joined the delivery team after experiencing the method during active hostilities."],
                  ["Key limitation", "Self-selected participants. No control group. Not peer-reviewed. Field data, not a clinical trial. Results based on completers, not total enrollment."],
                ].map(([label, value]) => (
                  <tr key={label as string} className="border-b border-border-light">
                    <td className="py-3 pr-6 text-xs uppercase tracking-widest text-muted-light align-top w-44">
                      {label}
                    </td>
                    <td className="py-3 text-ink-light leading-relaxed">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* METRIC BAND */}
      <section className="py-10 lg:py-12">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl border border-border p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "7,000+", label: "participants enrolled" },
                { value: "6", label: "cohort groups" },
                { value: "42–60%", label: "PTSD symptom reduction" },
                { value: "20", label: "clinicians trained" },
              ].map((m) => (
                <div key={m.label}>
                  <p className="font-serif text-3xl font-light text-ink tracking-display mb-1">
                    {m.value}
                  </p>
                  <p className="text-xs text-muted leading-snug">{m.label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-light leading-relaxed mt-5 pt-4 border-t border-border-light">
              Enrollment is total across all six cohorts. Reduction figures reflect
              completing participants in the publicly shown measured cohorts only.
            </p>
          </div>
        </div>
      </section>

      {/* SUMMARY */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Summary</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                In March 2022, two weeks after Russia's full-scale invasion of Ukraine,
                a free online program was launched to support Ukrainians experiencing
                war-related trauma. It ran for six months across six cohort groups.
                Delivery was entirely online, in Russian, and free of charge. The program
                was funded through advertising.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                Total enrollment was approximately 7,000 participants. Around 80% were
                inside Ukraine during active hostilities; around 20% were refugees abroad.
                Approximately 30% of each cohort completed all six sessions — the group
                reflected in the public measurement data.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                PTSD symptoms were measured using a structured 21-item scale before the
                program, at the end of the program, and in some cohorts at one-month
                follow-up. Among completing participants in the three publicly shown
                measured cohorts, end-of-program reductions ranged from approximately 42%
                to 60%. Where one-month follow-up was conducted, reductions were sustained.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                This was not a controlled clinical trial. There was no control group and
                no randomization. It was a structured field application under emergency
                conditions — the strongest form of real-world test available, and also the
                furthest from a controlled experimental design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM CONTEXT */}
      <section className="py-14 lg:py-16 bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Program context</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                The program began in March 2022, two weeks after the full-scale invasion.
                It was designed for practical stabilisation and trauma-pattern reduction
                — not for theoretical education. Six live online sessions were delivered
                per cohort over approximately four weeks, with recordings available between
                sessions. Optional small-group mentoring was available from Ukrainian
                practitioners who had joined the delivery team.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                Participants included people under active bombardment, people who had been
                displaced inside Ukraine, and refugees who had left the country. The
                program was delivered in Russian, the language in which it could reach the
                widest population across the region.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                The primary self-applied technique was taught in the first session and
                owned by participants from that point. The program was structured so that
                participants could continue using it independently — the outcome did not
                depend on ongoing access to a practitioner. This was a design requirement
                for field conditions, not a theoretical preference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MEASUREMENT METHOD */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Measurement method</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                Symptom measurement used a structured 21-item PTSD symptom scale. Each
                item is scored 0–5; the maximum total score is 105. Participants completed
                the scale before the program began, at the end of the program, and in some
                cohorts at one-month follow-up.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                The public results presented here reflect participants who completed all
                six sessions — approximately 30% of each cohort's enrollment. This is
                the most methodologically coherent population for measuring the program's
                effect, and also the most optimistic reading of the data. Participants
                who did not complete all six sessions are not reflected in the reduction
                figures.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                This distinction matters. The 7,000 figure is total enrollment. The
                reduction figures apply to the completing population — roughly 300–500
                individuals across the measured cohorts. Both numbers are relevant;
                neither should be used to inflate the other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOME TABLE */}
      <section className="py-14 lg:py-16 bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Measured outcomes</p>
            <p className="text-sm text-muted leading-relaxed mb-6">
              21-item PTSD symptom scale, maximum score 105. Completing participants only.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-5 text-xs uppercase tracking-widest text-muted-light font-normal">Cohort</th>
                    <th className="text-right py-3 pr-5 text-xs uppercase tracking-widest text-muted-light font-normal">Pre-program</th>
                    <th className="text-right py-3 pr-5 text-xs uppercase tracking-widest text-muted-light font-normal">End of program</th>
                    <th className="text-right py-3 pr-5 text-xs uppercase tracking-widest text-muted-light font-normal">Reduction</th>
                    <th className="text-right py-3 text-xs uppercase tracking-widest text-muted-light font-normal">1-month follow-up</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { cohort: "Group 3", pre: "53.1", end: "21.5", reduction: "60%", followUp: "—" },
                    { cohort: "Group 4", pre: "62.7", end: "36.4", reduction: "42%", followUp: "34.9 (44%)" },
                    { cohort: "Group 5", pre: "69.2", end: "39.8", reduction: "43%", followUp: "37.2 (48%)" },
                  ].map((row) => (
                    <tr key={row.cohort} className="border-b border-border-light">
                      <td className="py-3 pr-5 text-ink-light">{row.cohort}</td>
                      <td className="py-3 pr-5 text-right text-muted">{row.pre}</td>
                      <td className="py-3 pr-5 text-right text-muted">{row.end}</td>
                      <td className="py-3 pr-5 text-right font-medium text-accent">{row.reduction}</td>
                      <td className="py-3 text-right text-muted">{row.followUp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border border-border p-5">
              <p className="text-sm text-muted leading-relaxed italic">
                This is field data, not a controlled trial. There was no control group.
                The study population was self-selected completers. The method did not
                remove war, bombardment, displacement, or external threat. It worked on
                the trauma and stress activation patterns produced by those events.
                External conditions remained what they were.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT CHANGED */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">What changed</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                The measured change was a reduction in reported PTSD symptom scores among
                completing participants. Across the three publicly shown cohorts, reductions
                at program end ranged from 42% to 60%. The pre-program scores were high —
                62.7 and 69.2 in the two cohorts where follow-up was available — and the
                reductions brought scores to 36.4 and 39.8, indicating meaningful
                symptom reduction while acknowledging these were not zero.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                The strongest signal in the data is not the end-of-program reduction but
                what happened afterward. In Groups 4 and 5, the one-month follow-up scores
                were lower than the end-of-program scores — 34.9 against 36.4, and 37.2
                against 39.8. This suggests the reduction was not immediately reversed
                when the structured program ended. The external conditions — active war,
                bombardment, displacement — had not improved. The symptom scores had.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTITIONER UPTAKE */}
      <section className="py-14 lg:py-16 bg-deep">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent-dim mb-4">Practitioner uptake</p>
            <div className="space-y-4 mb-8">
              <p className="text-base text-deep-muted leading-relaxed">
                As the program progressed, twenty Ukrainian therapists, psychologists, and
                medical doctors who were participating in the sessions requested training
                in the Off-Switch Method and joined the delivery team.
              </p>
              <p className="text-base text-deep-muted leading-relaxed">
                They did not arrive through recruitment. They had experienced the method
                themselves during active hostilities, observed the effect, and concluded
                they needed to learn it for their own clients. The significant point is
                not that the method gained endorsement — it is that clinicians under
                wartime conditions chose to become practitioners of it. This is
                professional behaviour, not a testimonial.
              </p>
            </div>
            <div className="border-l-2 border-accent-dim pl-6 py-1">
              <blockquote className="text-base text-deep-text/80 leading-relaxed italic mb-3">
                &ldquo;I have been working with trauma for many years and currently have
                a large number of refugee clients with whom many standard methods do not
                produce results. This approach works and brings real benefit.&rdquo;
              </blockquote>
              <cite className="not-italic text-sm text-deep-muted">
                — Trauma professional working with refugees, Ukraine program
              </cite>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THIS EVIDENCE SUGGESTS */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">What this evidence suggests</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                This evidence suggests that the method can be delivered at scale, online,
                under severe real-world conditions, and produce measurable symptom
                reduction among completing participants. It also suggests that the
                reductions were not immediately reversed when structured program support
                ended.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                It also suggests that practitioners who experienced the work firsthand —
                under the same conditions as the participants — saw enough operational
                value to train in it and begin delivering it to their own clients. That
                is a different category of signal from participant self-report.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                It does not prove the method is universally effective. It does not prove
                superiority over other approaches. It does not replace controlled research.
                It shows what was observed in one structured field application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THIS EVIDENCE DOES NOT PROVE */}
      <section className="py-14 lg:py-16 bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-6">What this evidence does not prove</p>
            <div className="space-y-3">
              {[
                "It does not prove the method works for everyone.",
                "It does not prove superiority over other trauma approaches. No comparison condition existed.",
                "The study was not randomized. Participants self-selected into the program.",
                "There was no control group.",
                "The results were not peer-reviewed.",
                "The strongest public data is from completing participants — approximately 30% of total enrollment.",
                "The method did not treat the war, the bombardment, the displacement, or any external event. External conditions remained what they were.",
                "It is not a substitute for medical or psychiatric care. Where clinical or psychiatric care is needed, it takes precedence.",
                "No guarantee of similar outcomes in other contexts. Results vary across individuals and conditions.",
              ].map((item, i) => (
                <div key={i} className="border-b border-border-light pb-3">
                  <p className="text-base text-ink-light leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS PAGE MATTERS */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Why this evidence matters</p>
            <div className="space-y-4">
              <p className="text-base text-ink-light leading-relaxed">
                The Ukraine field application is the primary scale evidence behind the
                Off-Switch Method. It does not have the purity of a clinical trial. It
                has the messiness of real life: war, displacement, fear, unstable
                conditions, and participants joining because they needed help, not because
                they were recruited into a study.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                That is also why it matters. It is not a testimonial. It is not a single
                case. It is structured measurement across real-world cohorts under extreme
                conditions, with results that were consistent across three measured groups
                and that held at one-month follow-up where measured.
              </p>
              <p className="text-base text-ink-light leading-relaxed">
                The individual case records on this site — tracked outcomes, practitioner
                estimates, functional changes — extend the picture. But the Ukraine
                application is where the method was tested at scale, in conditions where
                the method had to work without ideal circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NAV */}
      <section className="py-12 lg:py-14 bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-base text-ink-light leading-relaxed mb-8">
              If you want to understand whether this work is relevant to your situation,
              start with a first conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Button href="https://calendly.com/ugisstrauss/private-1to1-fit-conversation" variant="primary" size="md">
                Book a first conversation
              </Button>
              <Button href="/evidence" variant="ghost" size="md">
                ← Back to Evidence
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
