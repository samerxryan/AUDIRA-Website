import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AudiraWordmark } from './BrandMark';
import { DownloadButton } from './DownloadButton';

interface NavbarProps {
  onDownloadStatus: (status: 'idle' | 'started' | 'placeholder') => void;
}

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#download', label: 'Download' },
  { href: '#developer', label: 'Developer' },
];

export function Navbar({ onDownloadStatus }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#09090b]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand wordmark only */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ef2a39]"
          aria-label="Audira home"
        >
          <AudiraWordmark className="h-7" />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#ef2a39] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <DownloadButton
            label="Download APK"
            size="sm"
            onStatusChange={(status) => {
              onDownloadStatus(status);
              if (status === 'placeholder') {
                document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] text-zinc-200 transition-colors hover:bg-white/[0.06] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090b] px-5 pb-6 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 px-3">
            <DownloadButton
              label="Download APK"
              size="md"
              className="w-full"
              onStatusChange={(status) => {
                onDownloadStatus(status);
                setMenuOpen(false);
                if (status === 'placeholder') {
                  document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
