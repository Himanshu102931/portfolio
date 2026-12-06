import { useId } from "react";

export type BrandIconName = "gmail" | "instagram" | "linkedin" | "github" | "leetcode";

export default function BrandIcon({ name }: { name: BrandIconName }) {
  const gradientId = `instagram-gradient-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className={`brand-icon brand-icon-${name}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {name === "gmail" && (
        <>
          <path d="M3.5 19V6.2c0-1 .9-1.6 1.7-1L12 10.8l6.8-5.6c.8-.6 1.7 0 1.7 1V19" fill="none" stroke="#EA4335" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M3.5 8.2V19" fill="none" stroke="#4285F4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20.5 8.2V19" fill="none" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {name === "instagram" && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="1" y1="1" y2="0">
              <stop offset="0" stopColor="#feda75" />
              <stop offset=".45" stopColor="#fa7e1e" />
              <stop offset="1" stopColor="#d62976" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.4" />
          <circle cx="12" cy="12" r="4.1" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.2" />
          <circle cx="17.6" cy="6.8" r="1.25" fill="#d62976" />
        </>
      )}
      {name === "linkedin" && (
        <>
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2" />
          <path d="M6.3 9.4h2.8v8.2H6.3zM7.7 5.5a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3m3.1 3.9h2.7v1.1c.5-.8 1.4-1.4 2.7-1.4 2.5 0 3.1 1.6 3.1 3.9v4.6h-2.8v-4.1c0-1 0-2.1-1.4-2.1s-1.6 1.1-1.6 2.1v4.1h-2.7z" fill="#fff" />
        </>
      )}
      {name === "github" && (
        <>
          <circle cx="12" cy="12" r="10" fill="#24292f" />
          <path d="M8.1 17.6c-2 .6-2-1-2.8-1.3m9.5 3.1v-1.8c0-.7.1-1.2-.3-1.6 2.9-.3 5.9-1.4 5.9-6.4a5 5 0 0 0-1.3-3.4 4.7 4.7 0 0 0-.1-3.4s-1.1-.3-3.6 1.3a12 12 0 0 0-6.6 0C6.3 2.5 5.2 2.8 5.2 2.8a4.7 4.7 0 0 0-.1 3.4 5 5 0 0 0-1.3 3.4c0 5 3 6.1 5.9 6.4-.4.4-.4 1-.4 1.6v1.8" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {name === "leetcode" && (
        <>
          <path d="m13.4 3-6.9 8.2a2.1 2.1 0 0 0 .1 2.8l2.4 2.3" fill="none" stroke="#f59a23" strokeWidth="2.2" strokeLinecap="round" />
          <path d="m10.5 7.2 4.2-4.1m-2.8 13.3h8.2" fill="none" stroke="#f59a23" strokeWidth="2.2" strokeLinecap="round" />
          <path d="m10.2 20.7 3.1-3.2" fill="none" stroke="#b8b8b8" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
