import { Download, Monitor, CheckCircle2, Info } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface DownloadButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary';
  platform?: 'android' | 'windows';
  className?: string;
  showInlineFeedback?: boolean;
  onStatusChange?: (status: 'idle' | 'started' | 'placeholder') => void;
}

export function DownloadButton({
  label,
  size = 'md',
  variant = 'primary',
  platform = 'android',
  className = '',
  showInlineFeedback = false,
  onStatusChange,
}: DownloadButtonProps) {
  const [status, setStatus] = useState<'idle' | 'started' | 'placeholder'>('idle');

  const isWindows = platform === 'windows';
  const downloadHref = isWindows ? siteConfig.desktopDownload.url : siteConfig.download.apkUrl;
  const downloadFileName = isWindows
    ? siteConfig.desktopDownload.fileName
    : siteConfig.download.fileName;
  const isPlaceholder = isWindows
    ? siteConfig.desktopDownload.isPlaceholderUrl
    : siteConfig.download.isPlaceholderUrl;

  const defaultLabel = isWindows ? 'Download for Windows' : 'Download APK';
  const displayLabel = label ?? defaultLabel;

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs gap-1.5 min-h-[38px]',
    md: 'px-6 py-3 text-sm gap-2 min-h-[46px]',
    lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5 min-h-[54px]',
  }[size];

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#ef2a39] text-white hover:bg-[#f2414e]'
      : 'border border-white/[0.16] bg-white/[0.04] text-zinc-100 hover:border-white/[0.3] hover:bg-white/[0.09]';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      setStatus('placeholder');
      onStatusChange?.('placeholder');
      return;
    }

    setStatus('started');
    onStatusChange?.('started');
  };

  const Icon = isWindows ? Monitor : Download;

  return (
    <div className={`inline-flex flex-col items-start ${className.includes('w-full') ? 'w-full' : ''}`}>
      <a
        href={downloadHref}
        download={downloadFileName}
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex items-center justify-center rounded-xl font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${sizeClasses} ${variantClasses} ${className}`}
      >
        <Icon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
        <span>{displayLabel}</span>
      </a>

      {showInlineFeedback && status !== 'idle' && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 flex max-w-md items-start gap-2 text-xs leading-relaxed text-zinc-300"
        >
          {status === 'started' ? (
            <>
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>
                Your <strong className="text-white">{downloadFileName}</strong> download should
                start automatically.
              </span>
            </>
          ) : (
            <>
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ef2a39]" />
              <span>
                Release link not set yet. Update{' '}
                <code className="font-mono text-[11px] text-white">src/config/siteConfig.ts</code>{' '}
                with your GitHub Release download URL to enable direct downloads.
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
