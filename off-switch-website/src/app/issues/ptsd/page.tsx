import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "PTSD",
  description: "You know you are safe. The body doesn't agree. The gap between what you know and what the nervous system is still registering is not a belief problem.",
};

export default function PTSD() {
  return (
    <IssuePageLayout
      h1="PTSD"
      intro={[
        "You know you are safe. The body doesn't agree.",
        "That gap — between what you know and what the nervous system is still registering — is not a belief problem. The threat response that activated during the original events is still live. Not as a thought. As a physiological state. Knowing the danger has passed does not switch off a response that is operating beneath thought.",
      ]}
      whatItLooksLike={[
        "Intrusive material that surfaces without being chosen — memories, images, sensory fragments — arriving independently of intention.",
        "Hypervigilance: a persistent state of alert that does not switch off in situations that are genuinely safe. The person can name what is happening. They cannot turn it down.",
        "Avoidance — of situations, places, sounds, conversations, or sensations that connect to the events. Sometimes deliberate. Sometimes not noticed until the pattern becomes visible.",
        "Startle responses disproportionate to what triggered them.",
        "Sleep disruption: difficulty settling, night waking, disturbing material in dreams.",
        "Emotional numbing alongside acute episodes. A sense of carrying something heavy, all the time.",
        "The gap: knowing the events are over. Not feeling it.",
        "Some people reading this have had prior treatment — with partial results. Specific material may still be active.",
      ]}
      mechanism={{
        heading: "Why the response continues",
        paragraphs: [
          "The traumatic events generated a threat response. That response has not resolved. The nervous system is still treating the original material as present — not as historical event.",
          "When intrusive material surfaces, the body responds to the activation still attached to the memory — not only to the content of the memory. The response is not symbolic. It is physiological.",
          "Understanding what happened, processing its meaning, developing insight into how it has shaped subsequent responses — this is real work and often valuable. It does not, by itself, discharge the activation that is still attached to those events.",
        ],
      }}
      methodSection={{
        heading: "What the method addresses",
        paragraphs: [
          "The Off-Switch Method addresses the activation attached to specific traumatic memories and events — not the narrative of what happened.",
          "The events are not relived or extensively recounted. A physical technique is applied to each specific target until the activation on that target is worked down to the point where it no longer registers. The work covers the full relevant history — not only the most prominent events, but the complete range of material that may be contributing to the current state.",
          "Clients do not need to narrate in detail what happened. The body's response to the material is what is worked on.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "The method was applied at scale to active war trauma in Ukraine in 2022 — 7,000 participants, 80% inside Ukraine during active hostilities. The documented outcomes, data, and methodology are on the Evidence page.",
        attribution: "Ukraine Project 2022",
        cta: { label: "Full documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "The Evidence page carries the full documentation. The Method page explains how the work is structured. If both are clear and you want to discuss your specific situation:",
        primary: { label: "See the Evidence", href: "/evidence" },
        secondary: { label: "How the method works", href: "/the-method" },
      }}
    />
  );
}
