import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { DownloadButton } from './DownloadButton';
import { PhoneFrame } from './PhoneFrame';

interface HeroProps {
  onDownloadStatus: (status: 'idle' | 'started' | 'placeholder') => void;
}

export function Hero({ onDownloadStatus }: HeroProps) {
  const nowPlaying = siteConfig.screenshots[0];
  const desktopHome = siteConfig.desktopScreenshots[0];

  return (
    <section
      id="top"
      className="relative overflow-x-clip pb-20 pt-10 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      {/* Subtle crimson ambient glow echoed from Now Playing artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[760px] max-w-full ambient-crimson opacity-90 blur-3xl lg:right-[4%]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left copy column */}
        <div className="lg:col-span-5">
          <h1
            className="font-semibold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.5rem, 4.6vw, 3.9rem)',
              lineHeight: 1.06,
            }}
          >
            Your music, cleanly in hand.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Audira is a clean music app for Android and Windows built for smooth browsing, calm
            playback, synced lyrics, custom themes, and offline downloads—with no clutter between
            you and the track.
          </p>

          <div className="mt-8 flex flex-wrap items-start gap-3">
            <DownloadButton
              platform="android"
              label="Download APK"
              size="lg"
              variant="primary"
              showInlineFeedback
              onStatusChange={onDownloadStatus}
            />
            <DownloadButton
              platform="windows"
              label="Download for Windows"
              size="lg"
              variant="secondary"
              showInlineFeedback
              onStatusChange={onDownloadStatus}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-zinc-400">
            <span>Android APK · v1.0.0</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Windows x64 · v0.5.0</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <a
              href="#screenshots"
              className="inline-flex items-center gap-1 text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#ef2a39]"
            >
              <span>See screenshots</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right real-screenshot composition: Windows desktop behind + Android phone in front */}
        <div className="relative mx-auto w-full max-w-[640px] pb-6 lg:col-span-7 lg:max-w-none">
          {/* Widescreen Windows desktop window */}
          <div className="w-[88%] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#141418] phone-shadow sm:w-[86%]">
            <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.08] bg-[#18181d] px-3">
              <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
              <span className="ml-2 text-[10px] font-medium text-zinc-400">Audira Desktop</span>
            </div>
            <div className="aspect-[16/9] w-full bg-[#0b0b0e]">
              <img
                src={desktopHome.src}
                alt={desktopHome.alt}
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-left-top"
              />
            </div>
          </div>

          {/* Foreground Android Now Playing phone frame */}
          <div className="absolute -bottom-2 right-0 z-10 w-[36%] max-w-[215px] transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:w-[34%] sm:max-w-[232px]">
            <PhoneFrame src={nowPlaying.src} alt={nowPlaying.alt} priority />
          </div>
        </div>
      </div>
    </section>
  );
}
