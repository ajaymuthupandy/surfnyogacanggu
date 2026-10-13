import { socials } from "@/content/site";

export function SocialGlyph({ label }: { label: string }) {
  if (label === "Instagram")
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-[0.95em]" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    );
  if (label === "Facebook")
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-[0.95em]" fill="currentColor">
        <path d="M13.5 21v-7.5h2.6l.4-3.1h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3.1h2.6V21h3z" />
      </svg>
    );
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[0.95em]" fill="currentColor">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

/** Round social buttons, as in the original's top bar and footer. */
export function SocialIcons({ className = "", circle = "bg-white text-deep hover:bg-lagoon hover:text-ink" }: { className?: string; circle?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.href}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener"
            className={`inline-flex size-8 items-center justify-center rounded-full text-[0.95rem] transition-colors ${circle}`}
          >
            <SocialGlyph label={s.label} />
            <span className="sr-only">{s.label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
