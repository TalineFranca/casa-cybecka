type DesenhoProps = { className?: string };

function Base({ className = "", children }: DesenhoProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function DesenhoCopoBaixo({ className }: DesenhoProps) {
  return (
    <Base className={className}>
      <path d="M41 21a8.5 8.5 0 0 1 15-5.5z" fill="var(--color-sol)" stroke="currentColor" />
      <path d="M44.5 19.5l5-4" />
      <path d="M13 21h38" />
      <path d="M15 21l4 32.5c.2 1.4 1.2 2.5 2.7 2.5h20.6c1.5 0 2.5-1.1 2.7-2.5L49 21" />
      <path d="M17.5 31c5 1.6 9.5 1.6 14.5 0s9.5-1.6 14.5 0" />
      <path d="M23 37.5l6.5-2 2 6.5-6.5 2z" />
      <path d="M33.5 43l6-1 1 6-6 1z" />
      <path d="M27 18c-1-3 1-5 3-7" />
    </Base>
  );
}

export function DesenhoPratoPeixe({ className }: DesenhoProps) {
  return (
    <Base className={className}>
      <ellipse cx="32" cy="40" rx="27" ry="11" />
      <ellipse cx="32" cy="39" rx="19" ry="6.5" />
      <path d="M17 38c6-6.5 15-6.5 22 0-7 6.5-16 6.5-22 0z" />
      <path d="M39 38l7-4.5v9z" />
      <circle cx="21.5" cy="37.3" r="0.9" fill="currentColor" />
      <path d="M26 35c-1.2 2-1.2 4 0 6" />
      <path d="M50 20c-2 3-2 5 0 8" />
      <path d="M55 17v12M52.5 17v5.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V17" />
      <path d="M9 17c3 3 3 9 0 12V17z" />
      <circle cx="44" cy="45" r="2.2" fill="var(--color-sol)" />
    </Base>
  );
}

export function DesenhoPorcao({ className }: DesenhoProps) {
  return (
    <Base className={className}>
      <path d="M7 34h50c-1.5 11-11 18-25 18S8.5 45 7 34z" />
      <path d="M24 52l-1.5 5h19L40 52" />
      <path d="M13 34c0-4.5 3-7 7-6.5 2 3 1.5 5.5-1 6.5" />
      <path d="M21 34c.5-5 4.5-8 9-6.5 1 3.5-.5 5.5-3 6.5" />
      <path d="M31 34c1-4 5-6 9-4.5.5 3-1 4-3 4.5" />
      <path d="M40 34c.5-3.5 3.5-5.5 7-4.5 1 2.5 0 3.5-1.5 4.5" />
      <path d="M34 28L45 9" />
      <path d="M44 21a7 7 0 0 1 12 2z" fill="var(--color-sol)" />
    </Base>
  );
}
