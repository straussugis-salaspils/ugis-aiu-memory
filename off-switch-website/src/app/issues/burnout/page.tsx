import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "Burnout and Chronic Stress",
  description: "You rested. It didn't return you to yourself. Tiredness resolves with rest. This doesn't.",
};

export default function Burnout() {
  return (
    <IssuePageLayout
      h1="Burnout and Chronic Stress"
      intro={[
        "You rested. It didn't return you to yourself.",
        "Not because you didn't rest enough. Because rest is not what addresses the underlying load. The holiday helped at the margins. Monday arrived and the ground felt the same as it did when you left.",
        "Tiredness resolves with rest. This doesn't. What has accumulated here is not addressed by sleep, time off, or doing less. It requires a different kind of work.",
      ]}
      whatItLooksLike={[
        "Fatigue that is not explained by recent workload and does not resolve with adequate rest.",
        "Difficulty concentrating or making decisions. Not a cognitive problem. A load problem.",
        "Simple tasks feel heavier than they should. Things that used to require no thought now require effort.",
        "Work that was meaningful now feels flat, or produces nothing when you turn toward it.",
        "Looking functional from the outside for longer than you feel functional on the inside.",
        "Emotional blunting alongside moments of acute fragility. Numb underneath and thin-skinned at the surface. Tired and still wired at the same time.",
        "Patience shorter. Capacity smaller. Snapping at people who don't deserve it, for reasons that wouldn't have registered before.",
        "Time off that helped temporarily. Rest that felt like recovery theatre — going through the motions without actually recovering.",
        "Anxiety underneath the depletion. The depletion looks like numbness. Underneath it, the activation is often still high.",
        "Having taken real steps — time away, reduced workload, better sleep — with limited or temporary effect.",
      ]}
      mechanism={{
        heading: "Why rest is not enough",
        paragraphs: [
          "Sustained pressure generates emotional and physiological load. When that load is not cleared between cycles — when each demanding period adds to what was already present — it accumulates. Over years, it reaches a point where genuine rest is no longer accessible, even when the external demands reduce. Accumulated load does not clear on its own.",
          "Rest helps at the margins. It does not clear what has accumulated. That is why recovery keeps not happening.",
        ],
      }}
      methodSection={{
        heading: "How the method relates to this",
        paragraphs: [
          "The first phase of the method works directly on what has accumulated — not on managing the symptoms of it. The primary tool is used daily. It is not relaxation and it does not depend on insight or effort. Over time, it reduces the load until genuine rest becomes accessible again.",
          "Once that has happened, the second phase works on the specific material contributing to it — the sustained difficult periods, the experiences that built up rather than cleared. The method works through these until they no longer activate.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "A senior academic dealing with simultaneous burnout, an unexpected divorce, and a terminally ill parent at home — on antidepressants and unable to function at work — worked through the full protocol across three months. Sleep restored. Functional capacity recovered. The ongoing family situation navigated from a stable baseline rather than from collapse.",
        attribution: "Case from 1:1 work",
        context: "anonymized",
        cta: { label: "Full case and documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "If this is familiar — rest not restoring, capacity reduced, recovery not happening — the mechanism explanation is the right starting point.",
        primary: { label: "How the method works", href: "/the-method" },
        secondary: { label: "Book a first conversation", href: "/book" },
      }}
    />
  );
}
