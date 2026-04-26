import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Who This Is For",
  description:
    "The Off-Switch Method applies to anxiety, PTSD, burnout, panic attacks, emotional triggers, trauma, sleep disruption, emotional overload, and overthinking.",
};

const clusters = [
  {
    group: "Acute activation",
    description:
      "The reaction arrives fast and strong — before control is available. The understanding of why it happens doesn't stop it.",
    issues: [
      {
        label: "Panic Attacks",
        href: "/issues/panic-attacks",
        recognition:
          "The conviction is absolute: something is seriously wrong. The knowing doesn't stop it.",
        detail: "40+ years of panic attacks cleared in documented cases.",
      },
      {
        label: "Anxiety",
        href: "/issues/anxiety",
        recognition:
          "The anxiety is already there when you wake up. Before the day has given it a reason.",
        detail: "Persistent background activation — not situational, not rational.",
      },
      {
        label: "Sleep and Night Anxiety",
        href: "/issues/sleep",
        recognition:
          "Not tired-3am. Activated-3am. The body exhausted. The mind already running something.",
        detail: "Night removes what the day was covering. What remains is the activation.",
      },
    ],
  },
  {
    group: "Accumulated load",
    description:
      "Weight that built over time. The immediate situation has passed or been understood. The body is still carrying it.",
    issues: [
      {
        label: "Burnout and Chronic Stress",
        href: "/issues/burnout",
        recognition:
          "You rested. It didn't return you to yourself. The recovery did not work.",
        detail: "Accumulated load that doesn't clear through rest or understanding.",
      },
      {
        label: "Emotional Overload",
        href: "/issues/emotional-overload",
        recognition:
          "The reaction is already happening before you've decided to have it.",
        detail: "Intensity that outruns control. The awareness is present. The loop continues.",
      },
      {
        label: "Overthinking",
        href: "/issues/overthinking",
        recognition:
          "The thinking has kept going past the point where it was useful. The loop continues anyway.",
        detail: "Not a thinking problem. An activation problem the mind is trying to solve.",
      },
    ],
  },
  {
    group: "Stored response patterns",
    description:
      "Past experience still shaping present response. The narrative is complete — the nervous system hasn't followed.",
    issues: [
      {
        label: "PTSD",
        href: "/issues/ptsd",
        recognition:
          "You know you are safe. The body doesn't agree.",
        detail: "The event is history. The body's response to it is present.",
      },
      {
        label: "Emotional Triggers",
        href: "/issues/emotional-triggers",
        recognition:
          "You know the pattern. You know exactly where it comes from. It still fires.",
        detail: "Insight is real and complete. The pattern persists regardless.",
      },
      {
        label: "When the Past Won't Stay in the Past",
        href: "/issues/trauma",
        recognition:
          "\"I've dealt with this\" and \"this is still present\" are not contradictions.",
        detail: "Understanding what happened doesn't change what the memory still does in the body.",
      },
    ],
  },
];

export default function WhoThisIsFor() {
  return (
    <>
      {/* HERO */}
      <section className="grain pt-20 pb-16 lg:pt-28 lg:pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-5xl lg:text-6xl font-light text-deep-text leading-tight tracking-display mb-6">
              Who This Is For
            </h1>
            <p className="text-base text-deep-muted leading-relaxed max-w-2xl">
              The Off-Switch Method works directly on the activation — not on the
              understanding of where it came from. These pages describe how the method
              applies to specific patterns.
            </p>
          </div>
        </div>
      </section>

      {/* CLUSTER GRID */}
      <section className="py-20 lg:py-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="space-y-20">
            {clusters.map((cluster, ci) => (
              <div key={cluster.group}>
                {/* Cluster header */}
                <div className="flex items-start gap-6 mb-8 pb-6 border-b border-border">
                  <span className="font-serif text-4xl font-light text-accent/30 shrink-0 leading-none mt-1">
                    {String(ci + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-accent mb-1">
                      {cluster.group}
                    </p>
                    <p className="text-sm text-muted leading-relaxed max-w-xl">
                      {cluster.description}
                    </p>
                  </div>
                </div>

                {/* Issue cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {cluster.issues.map((issue, ii) => (
                    <Link
                      key={issue.href}
                      href={issue.href}
                      className="group flex flex-col border border-border hover:border-accent transition-colors duration-200 bg-white"
                    >
                      {/* Top accent bar — visible on hover */}
                      <div className="h-0.5 bg-transparent group-hover:bg-accent transition-colors duration-200" />

                      <div className="p-8 lg:p-10 flex flex-col flex-1">
                        {/* Issue name — dominant heading */}
                        <h3 className="font-serif text-2xl lg:text-3xl font-light text-ink leading-tight mb-5 group-hover:text-accent transition-colors duration-200">
                          {issue.label}
                        </h3>

                        {/* Recognition line — supporting context */}
                        <p className="text-sm text-muted leading-relaxed italic flex-1 mb-6">
                          {issue.recognition}
                        </p>

                        {/* Detail line */}
                        <p className="text-sm text-muted leading-relaxed mb-6 border-t border-border pt-4">
                          {issue.detail}
                        </p>

                        {/* CTA */}
                        <span className="text-sm text-accent group-hover:text-accent-dim transition-colors flex items-center gap-1.5">
                          How the method addresses this
                          <span className="transition-transform group-hover:translate-x-0.5">→</span>
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-deep">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-base text-deep-muted leading-relaxed mb-8">
              If the pattern is familiar and you&rsquo;ve read enough to want a
              conversation:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/book" variant="primary" size="lg">
                Book a first conversation
              </Button>
              <Button href="/the-method" variant="ghost-light" size="lg">
                How the method works →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
