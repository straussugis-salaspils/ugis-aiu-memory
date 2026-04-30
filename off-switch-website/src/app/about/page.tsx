import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — Ugis Strauss",
  description:
    "Ugis Strauss is the founder of The Off-Switch Method. More than 30 years of applied work in individual and organizational contexts under pressure.",
};

export default function About() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="pt-[120px] pb-[120px] grain">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          {/* mx-auto centers the text block so dark space is symmetric, not accidental */}
          <div className="max-w-[720px] mx-auto">
            {/* 76px desktop / responsive smaller on mobile */}
            <h1 className="font-serif text-[44px] sm:text-[58px] lg:text-[76px] font-light text-deep-text leading-[1.0] lg:leading-[0.95] tracking-display mb-5">
              Ugis Strauss
            </h1>
            {/* 21px green subtitle */}
            <p className="font-serif text-[21px] font-light text-accent-dim mb-9">
              Founder of The Off-Switch Method
            </p>
            {/* 18px authority sentence / lh 1.55 */}
            <p className="text-[18px] text-deep-text leading-[1.55] mb-7 max-w-[680px]">
              A background in behavior under pressure, structured method development,
              and field application with people under real emotional load.
            </p>
            {/* 16px body / lh 1.7 */}
            <p className="text-base text-deep-muted leading-[1.7] mb-6 max-w-[680px]">
              For more than 30 years, Ugis Strauss has worked with human behavior under
              pressure: in individual work, institutional settings, leadership simulations,
              crisis-response programs, and structured method development.
            </p>
            <p className="text-base text-deep-muted leading-[1.7] max-w-[680px]">
              The Off-Switch Method grew from that long exposure to stress, overload,
              trauma load, emotional triggers, and reactions that keep firing even after
              people understand them.
            </p>
          </div>
        </div>
      </section>

      {/* ─── BACKGROUND / TIMELINE ────────────────────────────────────────── */}
      {/*
        Two-column grid: 280px founder card | 1fr intro + timeline.
        Timeline lives inside the right column per spec.
      */}
      <section className="pt-[96px] pb-[110px]">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          {/*
            Right column uses minmax(0, 720px) to prevent overflow — without
            the 0 minimum, grid children can overflow their track.
          */}
          <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,720px)] gap-12 lg:gap-[88px] lg:items-start">

            {/* Left: founder credential — no border, no shadow, no decoration */}
            <div className="min-w-0">
              <div className="relative w-[220px] lg:w-[260px] aspect-[3/4] overflow-hidden">
                <Image
                  src="/ugis-strauss.jpg"
                  alt="Ugis Strauss"
                  fill
                  sizes="(max-width: 1024px) 220px, 260px"
                  className="object-cover object-[center_20%] saturate-[.65] brightness-[.85]"
                />
              </div>
              {/* Caption: 14px name, 12px subtitle, mt-4 */}
              <div className="mt-4 w-[220px] lg:w-[260px]">
                <p className="text-[14px] text-ink leading-snug">Ugis Strauss</p>
                <p className="text-[12px] text-muted leading-snug mt-1">
                  Founder of The Off-Switch Method
                </p>
              </div>
            </div>

            {/* Right: eyebrow + H2 (46px) + intro (17px) + timeline */}
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-accent mb-4">
                Background
              </p>
              <h2 className="font-serif text-[46px] leading-[1.05] font-light text-ink mb-6">
                A background in behavior under pressure
              </h2>
              {/* 17px intro / lh 1.65 / mb 72px before timeline */}
              <p className="text-[17px] text-ink-light leading-[1.65] max-w-[680px] mb-[72px]">
                The Off-Switch Method did not emerge from theory alone. It developed through
                decades of applied work with people and groups under stress, consequence,
                uncertainty, and emotional load.
              </p>

              {/* Timeline: max-w 760px, item spacing 64px, title 22px, body 16px lh 1.6 */}
              <div className="max-w-[760px]">
                {[
                  {
                    period: "30+ years",
                    label: "Applied work with individuals and organizations under pressure",
                    body: "Sustained practice across individual and group settings — developing and refining what became the Off-Switch Method.",
                  },
                  {
                    period: "20+ years",
                    label: "Simulation-based management training — EU and international",
                    body: "Built and led a major training organization serving corporate, institutional, and executive education clients. Designed consequence-driven simulations that made leadership, negotiation, and execution behavior visible under pressure.",
                  },
                  {
                    period: "Development",
                    label: "The Off-Switch Method",
                    body: "The method became a structured process with defined phases, clear completion criteria, and a practical endpoint: the work is designed to reduce dependence on ongoing sessions, not create it.",
                  },
                  {
                    period: "2022",
                    label: "Ukraine field application",
                    body: "Free online program for Ukrainians experiencing active war trauma. Six cohorts, six months, approximately 7,000 participants — 80% inside Ukraine during active hostilities. Documented symptom reduction in completed cohorts.",
                  },
                ].map((item, i, arr) => (
                  <div
                    key={i}
                    className={`flex gap-8 pb-16 relative ${
                      i < arr.length - 1 ? "border-l border-border ml-3" : "ml-3"
                    }`}
                  >
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-accent shrink-0" />
                    <div className="ml-8">
                      <p className="text-xs uppercase tracking-widest text-accent mb-2">
                        {item.period}
                      </p>
                      <p className="font-serif text-[22px] text-ink mb-3">{item.label}</p>
                      <p className="text-base text-ink-light leading-[1.6]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── HOW THE METHOD DEVELOPED ────────────────────────────────────── */}
      <section className="pt-[96px] pb-[96px] bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-[720px]">
            <h2 className="font-serif text-[46px] leading-[1.05] font-light text-ink mb-10">
              How the method developed
            </h2>
            <p className="text-base text-ink-light leading-[1.65] mb-5">
              The Off-Switch Method developed from a gap between what standard approaches
              often explain and what people still experience automatically.
            </p>
            <p className="text-base text-ink-light leading-[1.65] mb-5">
              The work became a structured sequence: reduce accumulated load first, address
              deeper material without destabilizing the client, and end when the reaction no
              longer runs the same way.
            </p>
            <p className="text-base text-ink-light leading-[1.65]">
              It is not an open-ended support model. It has a defined architecture,
              measurable scale, and a clear endpoint.
            </p>
          </div>
        </div>
      </section>

      {/* ─── UKRAINE 2022 ────────────────────────────────────────────────── */}
      <section className="pt-[96px] pb-[96px]">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-[720px]">
            <h2 className="font-serif text-[46px] leading-[1.05] font-light text-ink mb-6">
              Ukraine 2022
            </h2>
            <p className="text-base text-ink-light leading-[1.65] mb-5">
              In 2022, following Russia&rsquo;s full invasion of Ukraine, the method was
              applied as a free online program for Ukrainians experiencing active war
              trauma. It ran for six months, across six cohort groups, with approximately
              7,000 participants — 80% of them inside Ukraine during active hostilities.
            </p>
            <p className="text-base text-ink-light leading-[1.65] mb-8">
              Twenty Ukrainian therapists, psychologists, and medical doctors participated
              in the program, requested training in the method, and joined the delivery
              team.
            </p>
            <Button href="/ukraine-project" variant="ghost" size="sm">
              Read the documented Ukraine field application →
            </Button>
          </div>
        </div>
      </section>

      {/* ─── WHY THE METHOD IS STRUCTURED AS IT IS ───────────────────────── */}
      <section className="pt-[96px] pb-[96px] bg-surface">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-[46px] leading-[1.05] font-light text-ink mb-12 max-w-[720px]">
            Why the method is structured as it is
          </h2>
          {/* Full container width — three columns breathe properly */}
          <div className="border-t border-border grid grid-cols-1 lg:grid-cols-3">
            {[
              {
                title: "Sequence",
                body: "Accumulated emotional load is reduced before deeper material is addressed.",
              },
              {
                title: "Measurement",
                body: "The 0–5 scale exists because the work needs observable completion criteria.",
              },
              {
                title: "Endpoint",
                body: "The work ends when the presenting issue no longer activates in the same way.",
              },
            ].map((block, i) => (
              <div
                key={i}
                className={[
                  "py-12",
                  i > 0 ? "border-t lg:border-t-0 lg:border-l border-border" : "",
                  i === 0 ? "lg:pr-14" : "",
                  i === 1 ? "lg:px-14" : "",
                  i === 2 ? "lg:pl-14" : "",
                ].join(" ")}
              >
                <p className="text-xs uppercase tracking-widest text-accent mb-5">
                  {block.title}
                </p>
                <p className="text-base text-ink leading-[1.65]">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── THE WORK NOW ────────────────────────────────────────────────── */}
      <section className="pt-[96px] pb-[96px]">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-[720px]">
            <h2 className="font-serif text-[46px] leading-[1.05] font-light text-ink mb-4">
              The work now
            </h2>
            <p className="text-base text-ink-light leading-[1.65] mb-10">
              Today, the method is applied in focused private work, institutional contexts,
              and professional referral or collaboration settings.
            </p>
            <div className="border-t border-border">
              {[
                {
                  title: "Private 1:1 work",
                  body: "For individuals dealing with recurring anxiety, trauma-driven reactions, panic, emotional triggers, or overload.",
                },
                {
                  title: "Institutional application",
                  body: "For organizations supporting teams under pressure, crisis exposure, burnout risk, or accumulated emotional load.",
                },
                {
                  title: "Professional referral and collaboration",
                  body: "For practitioners, clinicians, and institutional partners with a serious interest in referral, training, or structured application.",
                },
              ].map((path, i) => (
                <div key={i} className="py-9 border-b border-border">
                  <p className="font-serif text-[22px] text-ink mb-2">{path.title}</p>
                  <p className="text-[15px] text-muted leading-[1.6]">{path.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────────── */}
      <section className="pt-[96px] pb-[96px] lg:pt-[120px] lg:pb-[120px] bg-deep">
        <div className="max-w-[1120px] mx-auto px-6 lg:px-12">
          <div className="max-w-[720px] mx-auto">
            <h2 className="font-serif text-[38px] leading-[1.1] font-light text-deep-text mb-6">
              Start with a conversation
            </h2>
            <p className="text-base text-deep-muted leading-[1.65] mb-10">
              Private work begins with a 30-minute consultation: a clear look at your
              situation, what has already been tried, whether the method fits, and what
              the next step would involve.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button href="https://calendly.com/ugisstrauss/private-1to1-fit-conversation" variant="primary" size="lg">
                Book a private consultation
              </Button>
              <Button href="/for-institutions" variant="ghost-light" size="lg">
                Institutional inquiry →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
