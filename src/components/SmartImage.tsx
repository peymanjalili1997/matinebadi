import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF1F7] via-[#E5EAF4] to-[#DCE3F0] dark:from-[#101B47] dark:via-[#0B1438] dark:to-[#080F2D] ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(43,76,179,0.14),transparent_60%)] dark:bg-[radial-gradient(circle_at_30%_30%,rgba(52,91,255,0.22),transparent_60%)]" />
        <svg
          viewBox="0 0 64 64"
          className="h-14 w-14 text-[#2B4CB3]/45 dark:text-[#B5C9FF]/50"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="32,8 56,22 56,42 32,56 8,42 8,22"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`block h-full w-full ${imgClassName}`}
      />
    </div>
  );
}
