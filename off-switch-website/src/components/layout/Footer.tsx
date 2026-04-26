import Link from "next/link";

const footerLinks = [
  { label: "The Method", href: "/the-method" },
  { label: "Evidence", href: "/evidence" },
  { label: "Ukraine Project", href: "/ukraine-project" },
  { label: "1:1 Work", href: "/one-to-one" },
  { label: "For Institutions", href: "/for-institutions" },
  { label: "About", href: "/about" },
];

const issueLinks = [
  { label: "Anxiety", href: "/issues/anxiety" },
  { label: "PTSD", href: "/issues/ptsd" },
  { label: "Burnout", href: "/issues/burnout" },
  { label: "Panic Attacks", href: "/issues/panic-attacks" },
  { label: "Emotional Triggers", href: "/issues/emotional-triggers" },
  { label: "Trauma / Past Events", href: "/issues/trauma" },
  { label: "Sleep and Night Anxiety", href: "/issues/sleep" },
  { label: "Emotional Overload", href: "/issues/emotional-overload" },
  { label: "Overthinking", href: "/issues/overthinking" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-20">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="font-serif text-xl text-ink mb-3">Ugis Strauss</p>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              The Off-Switch Method. A structured intervention for anxiety, trauma, and
              persistent emotional patterns.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-light mb-4">Pages</p>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Issues */}
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-light mb-4">Who This Is For</p>
            <ul className="space-y-2.5">
              {issueLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-light flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs text-muted-light">
            © {new Date().getFullYear()} Ugis Strauss. All rights reserved.
          </p>
          <Link
            href="/book"
            className="text-xs text-muted hover:text-ink transition-colors"
          >
            Book a first conversation →
          </Link>
        </div>
      </div>
    </footer>
  );
}
