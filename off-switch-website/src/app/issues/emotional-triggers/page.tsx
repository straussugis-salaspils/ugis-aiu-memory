import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "Recurring Triggers | The Off-Switch Method",
  description: "You know the pattern. You know exactly where it comes from. It still fires.",
};

export default function EmotionalTriggers() {
  return (
    <IssuePageLayout
      h1="Recurring Triggers"
      intro={[
        "You know the pattern. You know exactly where it comes from. You can describe the type of situation, the tone of voice, the dynamic — in more detail than most people who haven't spent years working on it.",
        "It still fires.",
        "The frustration here is specific: not that you react — you understand why — but that the understanding makes no difference when the moment comes. You can be watching yourself react and not be able to stop it. The awareness is completely present. The reaction continues anyway.",
        "Most people reading this have done real work on it. Therapy that was genuine and useful. Insight that is solidly theirs. The pattern is named and mapped. It still fires.",
      ]}
      whatItLooksLike={[
        "A specific type of situation or interaction — a tone of voice, a kind of criticism, a feeling of being dismissed or ignored, a particular relational dynamic — that reliably produces a response larger than the current situation warrants.",
        "Recognizing the pattern while it is happening. And still being unable to stop it.",
        "The familiar aftermath: proportions returned to, the over-reaction visible in retrospect, the frustration that it happened again.",
        "The pattern is consistent and specific. Not random emotional instability — a predictable response to a predictable kind of situation.",
        "Relationships affected by the recurring pattern. Partners, close colleagues, family — people who have been on the receiving end, more than once.",
        "Prior work that produced real insight. Therapy that named the origin. Coaching that mapped the trigger. Years of self-development that changed how the person understands themselves. The insight is real. The pattern persists.",
      ]}
      mechanism={{
        heading: "What the reaction is drawing from",
        paragraphs: [
          "The resemblance doesn't have to be exact. A particular tone, a familiar dynamic — and the old response fires. It's the match that lights something older.",
          "Understanding this is real and often genuinely valuable. But naming it doesn't switch it off. Until what is underneath changes, the response keeps coming — regardless of how clearly the pattern is understood.",
        ],
      }}
      methodSection={{
        heading: "What the method works on",
        paragraphs: [
          "The method works directly on what the trigger traces back to — the specific past experiences the response is drawing from. As the activation on those experiences is worked down, the pattern-match response to present-day triggers reduces.",
          "This is not about developing better responses at the moment of triggering. It is not impulse control or pausing before reacting. It is about working back to what the trigger is actually drawing from — until it no longer carries the activation that drives the reaction.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "I realized that for the last 10 years I could not move forward just because of situations from my past. I tried many methods and was sure I had dealt with everything — only here did it turn out those situations were still affecting me.",
        attribution: "Victoria Vayzhgela",
        context: "Ukraine",
        cta: { label: "Full documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "If the pattern is familiar and still live, the next step is understanding what actually addresses it.",
        primary: { label: "Book a first conversation", href: "https://calendly.com/ugisstrauss/private-1to1-fit-conversation" },
        secondary: { label: "How the method works", href: "/the-method" },
      }}
    />
  );
}
