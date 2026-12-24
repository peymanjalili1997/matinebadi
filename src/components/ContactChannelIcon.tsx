import { Mail, Phone } from 'lucide-react';
import type { ContactChannelIconId } from '../data/siteContent';

interface ContactChannelIconProps {
  id: ContactChannelIconId;
  className?: string;
}

export function ContactChannelIcon({
  id,
  className = 'h-[18px] w-[18px]',
}: ContactChannelIconProps) {
  switch (id) {
    case 'phone':
      return <Phone className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M21.2 4.6 3.1 11.4c-.9.35-.86 1.65.06 1.94l4.55 1.44 1.75 5.4c.28.86 1.38 1.07 1.96.36l2.53-3.07 4.74 3.47c.74.54 1.8.14 1.98-.76l2.55-13.9c.2-.99-.75-1.82-2.02-1.72Z" />
          <path d="m7.7 14.8 9.8-6.4-6.9 8.1" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M20.5 11.9a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 11.9Z" />
          <path d="M9.3 9.2c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5-.1.7l-.5.6c.5.9 1.3 1.7 2.2 2.2l.6-.5c.2-.2.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.8-.5.3-1.6.5-3.1-.1-1.9-.8-3.8-2.7-4.6-4.6-.6-1.5-.4-2.6-.1-3.1Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8.5 10.5V16" />
          <circle cx="8.5" cy="7.9" r="0.7" fill="currentColor" stroke="none" />
          <path d="M12.2 16v-3.1a2.1 2.1 0 0 1 4.2 0V16" />
          <path d="M12.2 10.5V16" />
        </svg>
      );
  }
}
