import { siteConfig } from '../config/siteConfig';

interface WordmarkProps {
  className?: string;
}

/**
 * Renders the real transparent Audira wordmark PNG cropped precisely
 * to its visible ink bounds (x: 147..876, y: 404..619 on 1024x1024).
 */
export function AudiraWordmark({ className = 'h-7' }: WordmarkProps) {
  return (
    <span
      className={`relative inline-block aspect-[729/215] overflow-hidden shrink-0 ${className}`}
      aria-label="Audira"
    >
      <img
        src={siteConfig.assets.logo}
        alt="Audira"
        referrerPolicy="no-referrer"
        className="absolute max-w-none pointer-events-none select-none"
        style={{
          width: '140.47%',
          height: '476.28%',
          left: '-20.16%',
          top: '-187.91%',
        }}
      />
    </span>
  );
}

interface IconMarkProps {
  className?: string;
}

/**
 * Renders the real transparent Audira A-jack monogram PNG cropped precisely
 * to its visible ink bounds (x: 203..820, y: 325..698 on 1024x1024).
 */
export function AudiraIconMark({ className = 'h-8' }: IconMarkProps) {
  return (
    <span
      className={`relative inline-block aspect-[617/373] overflow-hidden shrink-0 ${className}`}
      aria-hidden="true"
    >
      <img
        src={siteConfig.assets.icon}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute max-w-none pointer-events-none select-none"
        style={{
          width: '165.96%',
          height: '274.53%',
          left: '-32.9%',
          top: '-87.13%',
        }}
      />
    </span>
  );
}
