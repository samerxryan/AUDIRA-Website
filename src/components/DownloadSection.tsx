import { ArrowUpRight, CheckCircle2, Info, Monitor, Smartphone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AudiraIconMark } from './BrandMark';
import { DownloadButton } from './DownloadButton';

interface DownloadSectionProps {
  externalStatus: 'idle' | 'started' | 'placeholder';
  onStatusChange: (status: 'idle' | 'started' | 'placeholder') => void;
}

const androidSteps = [
  {
    step: '01',
    title: 'Download the APK',
    text: 'Save the Android installer directly to your phone.',
  },
  {
    step: '02',
    title: 'Allow installation',
    text: 'Permit installs from your browser or file manager when prompted.',
  },
  {
    step: '03',
    title: 'Open and listen',
    text: 'Launch Audira right away—account sign-in is optional.',
  },
];

const windowsSteps = [
  {
    step: '01',
    title: 'Download the ZIP archive',
    text: 'Save the portable Windows x64 package to your PC.',
  },
  {
    step: '02',
    title: 'Extract the folder',
    text: 'Right-click the archive and choose Extract All to a folder.',
  },
  {
    step: '03',
    title: 'Launch Audira Desktop',
    text: 'Open the Audira executable inside the extracted folder.',
  },
];

export function DownloadSection({ externalStatus, onStatusChange }: DownloadSectionProps) {
  return (
    <section
      id="download"
      className="border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex h-12 w-14 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#111115]">
              <AudiraIconMark className="h-6" />
            </div>
            <h2
              className="mt-5 font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Download Audira.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Available for Android and Windows PC as direct GitHub release downloads.
            </p>
          </div>
        </div>

        {/* Dual platform download grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Android card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.1] bg-[#111115] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#ef2a39]/14 blur-[80px]"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ef2a39]/14 text-[#ef2a39]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <a
                  href={siteConfig.download.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 whitespace-nowrap transition-colors hover:text-white"
                >
                  <span>GitHub release</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                Audira for Android
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Flutter-based Android app with mood browsing, synced lyrics, persistent mini player,
                and offline downloads.
              </p>

              <div className="mt-6">
                <DownloadButton
                  platform="android"
                  label="Download APK"
                  size="lg"
                  variant="primary"
                  onStatusChange={onStatusChange}
                />
              </div>

              <p className="mt-3 text-xs text-zinc-400">
                <span>{siteConfig.download.platformNote}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>{siteConfig.download.releaseLabel}</span>
              </p>
            </div>

            <div className="relative mt-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {androidSteps.map((item) => (
                <div key={item.step} className="flex gap-4 py-4">
                  <span className="font-mono text-xs tabular-nums text-[#ef2a39] shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Windows PC card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.1] bg-[#111115] p-6 sm:p-8">
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-white">
                  <Monitor className="h-5 w-5" aria-hidden="true" />
                </div>
                <a
                  href={siteConfig.desktopDownload.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 whitespace-nowrap transition-colors hover:text-white"
                >
                  <span>GitHub release</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                Audira for Windows
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Desktop music app for Windows x64 with full-window translated lyrics, customizable
                themes, equalizer, and playlists.
              </p>

              <div className="mt-6">
                <DownloadButton
                  platform="windows"
                  label="Download for Windows"
                  size="lg"
                  variant="secondary"
                  onStatusChange={onStatusChange}
                />
              </div>

              <p className="mt-3 text-xs text-zinc-400">
                <span>{siteConfig.desktopDownload.platformNote}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>{siteConfig.desktopDownload.releaseLabel}</span>
              </p>
            </div>

            <div className="relative mt-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {windowsSteps.map((item) => (
                <div key={item.step} className="flex gap-4 py-4">
                  <span className="font-mono text-xs tabular-nums text-zinc-400 shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        {externalStatus !== 'idle' && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#111115] px-4 py-3 text-xs leading-relaxed text-zinc-300"
          >
            {externalStatus === 'started' ? (
              <>
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Your download should begin automatically. Check your browser downloads if it does
                  not appear right away.
                </span>
              </>
            ) : (
              <>
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#ef2a39]" />
                <span>
                  No live release URL is configured yet. Update{' '}
                  <code className="font-mono text-[11px] text-white">src/config/siteConfig.ts</code>{' '}
                  with your GitHub Release link to enable direct downloads.
                </span>
              </>
            )}
          </div>
        )}

        {/* Transparent disclaimer */}
        <p className="mt-8 text-xs leading-relaxed text-zinc-400">
          {siteConfig.disclaimer}
        </p>
      </div>
    </section>
  );
}
