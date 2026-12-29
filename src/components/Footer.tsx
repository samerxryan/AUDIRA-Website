import { Github } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AudiraWordmark } from './BrandMark';

const quickLinks = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#download', label: 'Download' },
  { href: '#developer', label: 'Developer' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <a
            href="#top"
            className="inline-flex w-fit items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ef2a39]"
            aria-label="Back to top"
          >
            <AudiraWordmark className="h-6" />
          </a>
          <p className="text-xs text-zinc-500">
            © {year} {siteConfig.appName} · Built by {siteConfig.developer.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 whitespace-nowrap transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5 border-l border-white/[0.1] pl-5">
            <a
              href={siteConfig.download.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 whitespace-nowrap transition-colors hover:text-white"
            >
              <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Android</span>
            </a>
            <a
              href={siteConfig.desktopDownload.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 whitespace-nowrap transition-colors hover:text-white"
            >
              <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Windows</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
