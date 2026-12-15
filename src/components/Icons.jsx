/* Ikonkalar — Figma'dagi vektorlar (Phosphor uslubi) */
const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const SearchIcon = (p) => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...p}>
    <path {...S} d="M25 14.5C25 20.299 20.299 25 14.5 25C8.70101 25 4 20.299 4 14.5C4 8.70101 8.70101 4 14.5 4C20.299 4 25 8.70101 25 14.5Z" />
    <path {...S} d="M21.9238 21.925L27.9989 28.0001" />
  </svg>
);

export const UserIcon = (p) => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...p}>
    <path {...S} d="M24 12C24 16.4183 20.4183 20 16 20C11.5817 20 8 16.4183 8 12C8 7.58172 11.5817 4 16 4C20.4183 4 24 7.58172 24 12Z" />
    <path {...S} d="M3.874 26.9988C5.1035 24.8708 6.8713 23.1037 8.9999 21.8752C11.1285 20.6467 13.5429 20 16.0005 20C18.4582 20 20.8726 20.6468 23.0012 21.8754C25.1297 23.1039 26.8975 24.871 28.1269 26.9991" />
  </svg>
);

export const HeartIcon = (p) => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" {...p}>
    <path {...S} d="M16 27C16 27 3.5 20 3.5 11.5C3.5 9.99768 4.021 8.5418 4.973 7.3799C5.926 6.21801 7.251 5.42181 8.724 5.12669C10.197 4.83156 11.727 5.05572 13.053 5.76105C14.38 6.46638 15.421 7.60935 16 8.99563C16.579 7.60936 17.62 6.46639 18.947 5.76106C20.273 5.05572 21.803 4.83156 23.276 5.12669C24.749 5.42181 26.074 6.21801 27.027 7.3799C27.979 8.5418 28.5 9.99768 28.5 11.5C28.5 20 16 27 16 27Z" />
  </svg>
);

export const Caret = (p) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...p}>
    <path d="M19.5 9 12 16.5 4.5 9" fill="none" stroke="#525252" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CloseIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...p}>
    <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ArrowIcon = ({ dir = "right", ...p }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined} {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CopyrightIcon = () => (
  <svg viewBox="0 0 11 11" width="11" height="11" aria-hidden="true">
    <circle cx="5.5" cy="5.5" r="4.1" fill="none" stroke="#fff" strokeWidth="1" />
    <path d="M6.9 4.3a1.9 1.9 0 1 0 0 2.4" fill="none" stroke="#fff" strokeWidth="1" />
  </svg>
);

/* Figma footer: Twitter #1DA1F2, Facebook #3B5998, Linkedin #0077B5, Instagram #C13584 */
const SOCIAL = [
  {
    n: "Twitter",
    bg: "#1DA1F2",
    href: "https://twitter.com/",
    d: "M22 6.1c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1-1.5-1.6-4.1-1.7-5.7-.2-1 1-1.5 2.4-1.2 3.8-3.3-.2-6.3-1.7-8.4-4.3-1.1 1.9-.5 4.3 1.3 5.5-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1.5 1.7 2.1 2.9 3.8 2.9-1.7 1.4-3.9 2.1-6.1 1.8 1.9 1.2 4.1 1.9 6.4 1.9 7.7 0 11.9-6.4 11.9-11.9v-.5c.8-.6 1.5-1.3 2-2.1z",
  },
  {
    n: "Facebook",
    bg: "#3B5998",
    href: "https://facebook.com/",
    d: "M13.4 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.5V13h2.7v8h3.2z",
  },
  {
    n: "Linkedin",
    bg: "#0077B5",
    href: "https://linkedin.com/",
    d: "M7 9.3H4.2V19H7V9.3zM5.6 4.8a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM19.8 13.7c0-2.7-.6-4.6-3.7-4.6-1.5 0-2.5.8-2.9 1.6V9.3h-2.7V19h2.8v-4.8c0-1.3.2-2.5 1.8-2.5s1.6 1.5 1.6 2.6V19h2.8l.3-5.3z",
  },
  {
    n: "Instagram",
    bg: "#C13584",
    href: "https://instagram.com/",
    d: "M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2zm0 5.9a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6zM16.6 7.4a.85.85 0 1 1-1.7 0 .85.85 0 0 1 1.7 0zM12 5.3c2.2 0 2.4 0 3.3.1 2.2.1 3.2 1.1 3.3 3.3.1.9.1 1.1.1 3.3s0 2.4-.1 3.3c-.1 2.2-1.1 3.2-3.3 3.3-.9.1-1.1.1-3.3.1s-2.4 0-3.3-.1c-2.2-.1-3.2-1.1-3.3-3.3-.1-.9-.1-1.1-.1-3.3s0-2.4.1-3.3c.1-2.2 1.1-3.2 3.3-3.3.9-.1 1.1-.1 3.3-.1zM12 4c-2.2 0-2.5 0-3.4.1-3 .1-4.4 1.6-4.5 4.5C4 9.5 4 9.8 4 12s0 2.5.1 3.4c.1 3 1.6 4.4 4.5 4.5.9.1 1.2.1 3.4.1s2.5 0 3.4-.1c3-.1 4.4-1.6 4.5-4.5.1-.9.1-1.2.1-3.4s0-2.5-.1-3.4c-.1-3-1.6-4.4-4.5-4.5C14.5 4 14.2 4 12 4z",
  },
];

export function Socials({ label = "" }) {
  return (
    <div className="socials" aria-label={label || "Social media"}>
      {SOCIAL.map((s) => (
        <a key={s.n} href={s.href} target="_blank" rel="noreferrer" aria-label={s.n} style={{ "--c": s.bg }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={s.d} fill="#fff" />
          </svg>
        </a>
      ))}
    </div>
  );
}
