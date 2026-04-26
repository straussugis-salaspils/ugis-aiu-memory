import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "When the Past Won't Stay in the Past",
  description: "\"I've dealt with this\" and \"this is still present\" are not contradictions.",
};

export default function Trauma() {
  return (
    <IssuePageLayout
      h1="When the Past Won't Stay in the Past"
      intro={[
        "Something happened. Maybe a single event. Maybe a period that lasted years. It may have been a long time ago, or not that long at all.",
        "Most people reading this have already worked through the story. They understand what happened. They've talked about it, processed the meaning, made sense of the context. Some have done years of serious therapeutic work on it. They would say they've dealt with it.",
        "And then the memory surfaces, and the body doesn't agree.",
        "\u201CI've dealt with this\u201D and \u201Cthis is still present\u201D are not contradictions.",
      ]}
      whatItLooksLike={[
        "Memories that, when accessed, produce a physical response — not just recollection, but something felt in the body. The event is historical. The response to it is not.",
        "Specific situations, tones, or dynamics that consistently connect back to that period — sometimes obviously, sometimes only visible in retrospect.",
        "Having talked about the events extensively — processed the meaning, understood the impact — without the body's response fully changing. The narrative is complete. The body's reaction hasn't followed.",
        "Avoidance that isn't always deliberate. Not returning to certain places. Not having certain conversations. Not letting the mind go to certain material — without a clear decision not to.",
        "A sense that the period has been contained rather than resolved. Not active every day. But not gone either.",
        "Patterns in relationships or responses that trace back to specific experiences — recognizable now in ways they weren't before.",
        "Life has moved forward. Something in the nervous system has not caught up.",
      ]}
      mechanism={{
        heading: "Why it continues even after understanding",
        paragraphs: [
          "The events themselves are not the ongoing problem. The problem is what the events left behind.",
          "Some experiences leave the body still responding to what the mind believes it has finished with. When the memory surfaces, the body responds to what is still attached to it — not just to the content of the memory itself. The event is history. The body's response to it is present.",
          "Working through the meaning of what happened is real work and often genuinely valuable. It doesn't change what is still attached to the memory.",
        ],
      }}
      methodSection={{
        heading: "How the method relates to this",
        paragraphs: [
          "The method works on the activation attached to specific memories and experiences — not on the narrative of what happened. The events are not relived or recounted in detail. The body's response to the material is what is worked on.",
          "The second phase of the method works through the emotional history — not only the presenting event, but the full range of past material that may still be carrying activation. When the memory no longer produces a significant response, work on that target ends. What changes is not the memory — it is what the memory still does in the body.",
          "This is not insight-based work. It does not require understanding more than you already do. It addresses what the understanding left unchanged.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "Now it is possible to remove my negative anchors more quickly, without retraumatization — and not spend endless months working with a psychotherapist on a single episode.",
        attribution: "Irina Matvienko",
        context: "Ukraine",
        cta: { label: "Full documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "If this is the situation — understanding solid, body not yet following — the first step is a conversation about your specific situation and whether this is a fit.",
        primary: { label: "Book a first conversation", href: "/book" },
        secondary: { label: "How the method works", href: "/the-method" },
      }}
    />
  );
}
