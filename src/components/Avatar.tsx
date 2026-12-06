type AvatarProps = {
  className: string;
};

export default function Avatar({ className }: AvatarProps) {
  return (
    <svg
      className={`portrait-avatar ${className}`}
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="48" cy="48" r="48" fill="rgb(var(--secondary))" />
      <circle cx="76" cy="20" r="8" fill="rgb(var(--coral))" opacity="0.72" />
      <path d="M7 67c9-8 16-8 23 0s14 8 21 0" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" opacity="0.48" />
      <g className="portrait-avatar-character">
        <path d="M13 96c2-15 12-25 29-29h12c17 4 27 14 29 29H13Z" fill="#426b55" />
        <path d="M41 61h14v14c-4 5-10 5-14 0V61Z" fill="#a96c4b" />
        <ellipse cx="27" cy="47" rx="5" ry="8" fill="#a96c4b" />
        <ellipse cx="69" cy="47" rx="5" ry="8" fill="#a96c4b" />
        <path d="M28 39c0-15 7-23 20-23s20 8 20 23v10c0 14-8 23-20 23S28 63 28 49V39Z" fill="#c98762" />
        <path d="M27 45c-4-7-4-16-1-23 4-10 13-16 24-16 15 0 24 11 24 26 0 5-1 10-3 14-5-5-9-11-12-17-8 8-18 13-32 14Z" fill="#292327" />
        <path d="M34 38c4-2 8-2 12 0M51 38c4-2 8-2 12 0" fill="none" stroke="#382923" strokeWidth="2.2" strokeLinecap="round" />
        <g className="portrait-avatar-eyes">
          <ellipse cx="40" cy="45" rx="2.2" ry="2.8" fill="#282326" />
          <ellipse cx="57" cy="45" rx="2.2" ry="2.8" fill="#282326" />
        </g>
        <path d="M48 46c-1 4-2 7-1 8 1 1 3 1 4 0" fill="none" stroke="#92583f" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M42 59c3 3 9 3 12 0" fill="none" stroke="#713e36" strokeWidth="1.8" strokeLinecap="round" />
        <path d="m37 69 11 9 11-9 6 3-9 13H40l-9-13 6-3Z" fill="#edf0e7" />
      </g>
      <circle cx="48" cy="48" r="46.5" fill="none" stroke="rgb(var(--line))" />
    </svg>
  );
}
