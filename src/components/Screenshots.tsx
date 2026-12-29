import { ChevronLeft, ChevronRight, Expand, Monitor, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig, type AppScreenshot } from '../config/siteConfig';
import { PhoneFrame } from './PhoneFrame';

interface LightboxState {
  platform: 'android' | 'windows';
  index: number;
}

export function Screenshots() {
  const androidScreens = siteConfig.screenshots;
  const windowsScreens = siteConfig.desktopScreenshots;

  const [androidIndex, setAndroidIndex] = useState(0);
  const [windowsIndex, setWindowsIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const androidPrev = (androidIndex - 1 + androidScreens.length) % androidScreens.length;
  const androidNext = (androidIndex + 1) % androidScreens.length;
  const activeAndroid = androidScreens[androidIndex];

  const windowsPrev = (windowsIndex - 1 + windowsScreens.length) % windowsScreens.length;
  const windowsNext = (windowsIndex + 1) % windowsScreens.length;
  const activeWindows = windowsScreens[windowsIndex];

  const lightboxList: AppScreenshot[] =
    lightbox?.platform === 'windows' ? windowsScreens : androidScreens;
  const lightboxScreen = lightbox ? lightboxList[lightbox.index] : null;

  const stepLightbox = (delta: number) => {
    if (!lightbox) return;
    const len = lightboxList.length;
    const nextIdx = (lightbox.index + delta + len) % len;
    if (lightbox.platform === 'windows') {
      setWindowsIndex(nextIdx);
    } else {
      setAndroidIndex(nextIdx);
    }
    setLightbox({ ...lightbox, index: nextIdx });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="screenshots"
      className="relative overflow-x-clip border-t border-white/[0.07] py-20 sm:py-28"
    >
      {/* Subtle ambient glows behind each showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[22%] h-[480px] w-[700px] max-w-full -translate-x-1/2 rounded-full opacity-18 blur-[120px] transition-colors duration-500"
        style={{ backgroundColor: activeAndroid.accentHex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[10%] h-[480px] w-[760px] max-w-full -translate-x-1/2 rounded-full opacity-16 blur-[130px] transition-colors duration-500"
        style={{ backgroundColor: activeWindows.accentHex }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#ef2a39]">App preview</p>
          <h2
            className="mt-3 font-semibold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', lineHeight: 1.12 }}
          >
            Real screens from Android &amp; Windows.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            Captured directly from both apps—click any screenshot to inspect it full screen.
          </p>
        </div>

        {/* ======================================================= */}
        {/* 1. WINDOWS DESKTOP SCREENSHOTS (ALWAYS VISIBLE)         */}
        {/* ======================================================= */}
        <div className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white">
                <Monitor className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Audira for Windows
                </h3>
                <p className="text-xs text-zinc-400">Desktop app · v0.5.0 · 4 real captures</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setWindowsIndex(windowsPrev)}
                aria-label="Previous Windows screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111115] text-zinc-200 transition-colors hover:border-white/[0.25] hover:bg-[#1a1a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setWindowsIndex(windowsNext)}
                aria-label="Next Windows screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111115] text-zinc-200 transition-colors hover:border-white/[0.25] hover:bg-[#1a1a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Windows screen selector tabs */}
          <div
            role="tablist"
            aria-label="Select Windows screen"
            className="mt-6 flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111115] p-1 w-fit max-w-full"
          >
            {windowsScreens.map((screen, index) => {
              const isSelected = index === windowsIndex;
              return (
                <button
                  key={screen.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setWindowsIndex(index)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ef2a39] ${
                    isSelected
                      ? 'bg-[#ef2a39] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          {/* Spotlight Windows desktop frame + caption */}
          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setLightbox({ platform: 'windows', index: windowsIndex })}
                aria-label={`Open ${activeWindows.title} screenshot full size`}
                className="group block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.12] bg-[#141418] text-left phone-shadow transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ef2a39]"
              >
                <div className="flex h-8 items-center justify-between border-b border-white/[0.08] bg-[#18181d] px-3.5">
                  <span className="text-[11px] font-medium text-zinc-400">
                    Audira Desktop · {activeWindows.title}
                  </span>
                  <div className="flex items-center gap-2 text-zinc-500" aria-hidden="true">
                    <span className="h-px w-2.5 bg-current" />
                    <span className="h-2.5 w-2.5 rounded-[2px] border border-current" />
                    <X className="h-3 w-3" />
                  </div>
                </div>
                <div className="aspect-[16/9] w-full bg-[#0b0b0e]">
                  <img
                    src={activeWindows.src}
                    alt={activeWindows.alt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
              </button>
            </div>

            <div className="lg:col-span-4">
              <p className="font-mono text-xs tabular-nums text-zinc-500">
                {String(windowsIndex + 1).padStart(2, '0')} /{' '}
                {String(windowsScreens.length).padStart(2, '0')}
              </p>
              <h4 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                {activeWindows.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {activeWindows.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightbox({ platform: 'windows', index: windowsIndex })}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-100 whitespace-nowrap transition-colors hover:border-white/[0.24] hover:bg-white/[0.07]"
              >
                <Expand className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>View full screen</span>
              </button>
            </div>
          </div>

          {/* All 4 Windows screenshots visible in a clean gallery strip */}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {windowsScreens.map((screen, index) => {
              const isSelected = index === windowsIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setWindowsIndex(index)}
                  aria-label={`Select ${screen.title}`}
                  className={`group overflow-hidden rounded-xl border bg-[#111115] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39] ${
                    isSelected
                      ? 'border-[#ef2a39]'
                      : 'border-white/[0.09] hover:border-white/[0.24]'
                  }`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#0b0b0e]">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="text-xs font-semibold text-white truncate">{screen.label}</p>
                    <p className="text-[11px] text-zinc-400 truncate">{screen.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================= */}
        {/* 2. ANDROID MOBILE SCREENSHOTS (ALWAYS VISIBLE)          */}
        {/* ======================================================= */}
        <div className="mt-20 border-t border-white/[0.08] pt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ef2a39]/14 text-[#ef2a39]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Audira for Android
                </h3>
                <p className="text-xs text-zinc-400">Flutter mobile app · v1.0.0 · 5 real captures</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAndroidIndex(androidPrev)}
                aria-label="Previous Android screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111115] text-zinc-200 transition-colors hover:border-white/[0.25] hover:bg-[#1a1a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setAndroidIndex(androidNext)}
                aria-label="Next Android screenshot"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111115] text-zinc-200 transition-colors hover:border-white/[0.25] hover:bg-[#1a1a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Android screen selector tabs */}
          <div
            role="tablist"
            aria-label="Select Android screen"
            className="mt-6 flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111115] p-1 w-fit max-w-full"
          >
            {androidScreens.map((screen, index) => {
              const isSelected = index === androidIndex;
              return (
                <button
                  key={screen.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setAndroidIndex(index)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ef2a39] ${
                    isSelected
                      ? 'bg-[#ef2a39] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          {/* Flanking phones + caption */}
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative flex items-center justify-center gap-4 sm:gap-6 lg:col-span-8">
              <div className="hidden w-[180px] shrink-0 opacity-45 transition-all duration-300 hover:opacity-75 md:block lg:w-[200px]">
                <PhoneFrame
                  src={androidScreens[androidPrev].src}
                  alt={androidScreens[androidPrev].alt}
                  ariaLabel={`Show ${androidScreens[androidPrev].title} screenshot`}
                  onClick={() => setAndroidIndex(androidPrev)}
                />
              </div>

              <div className="relative w-full max-w-[290px] shrink-0 sm:max-w-[300px]">
                <PhoneFrame
                  src={activeAndroid.src}
                  alt={activeAndroid.alt}
                  ariaLabel={`Open ${activeAndroid.title} screenshot full size`}
                  priority
                  onClick={() => setLightbox({ platform: 'android', index: androidIndex })}
                />
              </div>

              <div className="hidden w-[180px] shrink-0 opacity-45 transition-all duration-300 hover:opacity-75 md:block lg:w-[200px]">
                <PhoneFrame
                  src={androidScreens[androidNext].src}
                  alt={androidScreens[androidNext].alt}
                  ariaLabel={`Show ${androidScreens[androidNext].title} screenshot`}
                  onClick={() => setAndroidIndex(androidNext)}
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="font-mono text-xs tabular-nums text-zinc-500">
                {String(androidIndex + 1).padStart(2, '0')} /{' '}
                {String(androidScreens.length).padStart(2, '0')}
              </p>
              <h4 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                {activeAndroid.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {activeAndroid.caption}
              </p>

              <button
                type="button"
                onClick={() => setLightbox({ platform: 'android', index: androidIndex })}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-100 whitespace-nowrap transition-colors hover:border-white/[0.24] hover:bg-white/[0.07]"
              >
                <Expand className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>View full screen</span>
              </button>

              <div className="mt-8 grid grid-cols-5 gap-2">
                {androidScreens.map((screen, index) => {
                  const isSelected = index === androidIndex;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setAndroidIndex(index)}
                      aria-label={`Select ${screen.title}`}
                      className={`relative aspect-[555/995] overflow-hidden rounded-lg border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39] ${
                        isSelected
                          ? 'border-[#ef2a39] opacity-100'
                          : 'border-white/[0.1] opacity-50 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={screen.src}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {lightbox && lightboxScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxScreen.title} screenshot`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className={`relative flex max-h-full w-full flex-col items-center gap-4 ${
              lightbox.platform === 'windows' ? 'max-w-5xl' : 'max-w-md'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  {lightboxScreen.title}{' '}
                  <span className="font-normal text-zinc-400">
                    · {lightbox.platform === 'windows' ? 'Windows' : 'Android'}
                  </span>
                </p>
                <p className="text-xs text-zinc-400">
                  {lightbox.index + 1} of {lightboxList.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full screen preview"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.16] bg-[#16161a] text-white transition-colors hover:bg-[#232329]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <img
                src={lightboxScreen.src}
                alt={lightboxScreen.alt}
                referrerPolicy="no-referrer"
                className={`max-h-[76vh] w-auto rounded-2xl border border-white/[0.12] object-contain shadow-2xl ${
                  lightbox.platform === 'windows' ? 'max-w-full' : ''
                }`}
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous screenshot"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/[0.14] bg-[#16161a] px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-[#232329]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next screenshot"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/[0.14] bg-[#16161a] px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-[#232329]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
