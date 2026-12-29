import { useState } from 'react';
import { Music2 } from 'lucide-react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function PhoneFrame({
  src,
  alt,
  className = '',
  priority = false,
  onClick,
  ariaLabel,
}: PhoneFrameProps) {
  const [hasError, setHasError] = useState(false);

  const innerContent = (
    <div className="relative rounded-[2.25rem] bg-[#16161a] p-[7px] phone-shadow transition-transform duration-300 ease-out">
      <div className="relative aspect-[555/995] w-full overflow-hidden rounded-[1.8rem] bg-[#0a0a0c]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top select-none"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#1a1a22] to-[#0a0a0c] px-4 text-center text-zinc-400">
            <Music2 className="h-8 w-8 text-[#ef2a39]" />
            <span className="text-xs font-medium">{alt}</span>
          </div>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? alt}
        className={`group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ef2a39] rounded-[2.35rem] ${className}`}
      >
        {innerContent}
      </button>
    );
  }

  return <div className={`w-full ${className}`}>{innerContent}</div>;
}
