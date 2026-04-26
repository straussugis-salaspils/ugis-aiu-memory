import type { Metadata } from "next";
import IssuePageLayout from "@/components/blocks/IssuePageLayout";

export const metadata: Metadata = {
  title: "Panic Attacks",
  description: "The conviction is absolute: something is seriously wrong. Knowing it is a panic attack doesn't change what the body is insisting while it is happening.",
};

export default function PanicAttacks() {
  return (
    <IssuePageLayout
      h1="Panic Attacks"
      intro={[
        "The conviction is absolute: something is seriously wrong. Heart, chest, breathing — the body is certain. And knowing it is a panic attack, knowing the pattern, knowing that this has happened before — none of that changes what the body is insisting while it is happening.",
        "And the life between episodes. The monitoring — scanning physical sensations for early signs that one might be starting. The avoidance of situations where attacks happened before, or might happen again. The way certain places and situations quietly stop feeling safe. Exit routes get noted without deciding to note them. The anticipatory dread that is present even when this moment is fine.",
        "For many people, it is the second that becomes the larger problem. The fear of the next one starts to shape the life more than the attacks themselves do. The radius of what feels safe shrinks — not all at once, not with a decision, but one crossed-off situation at a time.",
      ]}
      whatItLooksLike={[
        "The episode: heart racing, chest pressure, difficulty breathing, dizziness, a sense of unreality or of losing control. Often the knowledge that this is a panic attack — and the inability to use that knowledge to stop it.",
        "Not going back to the place, situation, or context where a previous attack happened.",
        "Monitoring: scanning for early physical signs that one is starting. The scan itself producing the sensations it is watching for.",
        "A sense that certain situations are no longer fully safe — and the list growing slowly over time.",
        "Anticipatory anxiety before anything that has previously triggered attacks. Sometimes before things that haven't.",
        "Having had medical checks, received reassurance, and still having attacks. Some people have worked extensively on understanding the pattern — through CBT, through therapy — and still have them.",
      ]}
      mechanism={{
        heading: "What keeps the pattern running",
        paragraphs: [
          "The body hasn't let go of what happened. When something resembles it — a sensation, a situation, a place — it pulls the same response. You don't need to be in danger. You only need to be somewhere the body remembers as dangerous.",
          "You are also scanning for signs that another attack might be coming. That scanning, constant and exhausting, keeps the body closer to panic than it would otherwise be. The fear of the next attack becomes part of what makes the next attack more likely.",
        ],
      }}
      methodSection={{
        heading: "What the method addresses",
        paragraphs: [
          "The method addresses what the panic is connected to — the specific experiences where it started — and the anticipatory fear that keeps the loop running.",
          "As the original fear reduces, triggering situations lose their pull. As the fear of the next attack is addressed directly, the vigilance that sustains it changes.",
          "You do not need to recreate the worst episodes. The body's response to what happened is what is worked on.",
        ],
      }}
      proof={{
        type: "testimonial",
        quote: "Panic attacks I had suffered from for more than 40 years disappeared. Not a single doctor had been able to help me with this.",
        attribution: "Nargiz Huseynzade",
        cta: { label: "Full documentation on the Evidence page", href: "/evidence" },
      }}
      ctas={{
        closing: "If this is familiar and you've read enough to want a conversation:",
        primary: { label: "Book a first conversation", href: "/book" },
        secondary: { label: "How the method works", href: "/the-method" },
      }}
    />
  );
}
