interface MonogramProps {
  className?: string;
}

export function Monogram({ className = 'w-8 h-8' }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="me-stroke" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B5C9FF" />
          <stop offset="52%" stopColor="#345BFF" />
          <stop offset="100%" stopColor="#7955FF" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        stroke="url(#me-stroke)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <path
        d="M9 28V12L17 22L25 12V28"
        stroke="#EEF4FF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 12H31.5M25 20H30.5M25 28H31.5"
        stroke="url(#me-stroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
