import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "Emotional Overload",
  description: "The reaction is already happening before you've decided to have it. This is about emotional intensity that outruns control.",
};

export default function EmotionalOverload() {
  return (
    <IssuePageLayout
      h1="Emotional Overload"
      intro={[
        "The reaction is already happening before you've decided to have it.",
        "It may be visible — a sharp response, a raised voice, something said that didn't need to be said. Or it may stay internal: the flooding that takes hours to settle, the agitation that runs on after the situation ended, the way something hit harder than it should have and will not let go.",
        "Either way, by the time conscious control is available, the reaction has already started. You may understand exactly what triggered it. You may have understood that for years. The understanding does not get there first.",
        "This is not a page about managing anger. It is a page about emotional intensity that outruns control — and why insight alone tends not to change the speed at which it arrives.",
      ]}
      whatItLooksLike={[
        "Reactions that are faster and larger than the situation warrants — with the recognition arriving mid-reaction rather than before it.",
        "Specific tones, words, people, or situations that reliably hit too hard. The triggers are often not a mystery. They still fire.",
        "The emotional aftermath: the conversation ends, the trigger passes, the agitation continues. Replaying it, defending internally, going over it — unable to drop it for hours.",
        "Knowing the response was too much. Not being able to use that knowledge while it is happening.",
        "Periods of genuine calm, punctuated by intensity that feels disproportionate to the immediate situation.",
        "Relationships shaped by vigilance — yours, or other people's around you.",
        "Prior approaches — breathing, pausing, tracking the pattern, understanding the history — working to a degree at the margins. The baseline returning.",
      ]}
      mechanism={{
        heading: "What drives the intensity",
        paragraphs: [
          "The present situation is not the only thing the reaction is to.",
          "When something in the current moment resembles older material — a particular tone, a specific kind of dismissal, a moment that matches earlier experiences — the charge attached to that older material fires alongside the present response. The intensity is not created only by what is happening now. It is what is happening now, plus what the moment matches from history.",
          "Often there is a second layer: the reaction itself becomes charged. The speed of it, the loss of control, the aftermath — these carry their own weight, often of shame or self-judgment. The original trigger, and then the reaction to having reacted. Both add to what is already present.",
          "Understanding this — the pattern, the origin, the logic of the trigger — addresses the meaning of it. It does not, by itself, reduce the activation that fires when the trigger connects.",
        ],
      }}
      methodSection={{
        heading: "What the method works on",
        paragraphs: [
          "The method works on what the trigger is connected to — the specific past experiences it has been drawing from, and the body's response to them.",
          "As the activation on that underlying material reduces, the trigger loses the weight that was making the reaction disproportionate. This does not depend on better self-control at the moment the reaction starts. It works on what the trigger is pulling from, so the reaction no longer has the same fuel.",
          "Where insight exists but reaction speed still outruns it — where the pattern is understood but the response fires before the understanding arrives — that is the gap this addresses.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "One case from the 1:1 work: a pattern of acute stress response to criticism — rooted in a history of workplace bullying — was cleared as part of a full engagement. By the end of the work, what had previously produced a significant reactive response no longer activated.",
        attribution: "Case from 1:1 work",
        context: "anonymized",
        cta: { label: "Full case documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "If the pattern is consistent and has not responded to previous approaches, the first step is a conversation about your specific situation.",
        primary: { label: "Book a first conversation", href: "/book" },
        secondary: { label: "How the method works", href: "/the-method" },
      }}
    />
  );
}
