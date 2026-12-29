import {
  Bell,
  Compass,
  Disc3,
  Download,
  Library,
  Mic2,
  Palette,
  Play,
  Search,
  Sparkles,
} from 'lucide-react';
import { siteConfig, type FeatureItem } from '../config/siteConfig';

const iconMap: Record<FeatureItem['icon'], React.ComponentType<{ className?: string }>> = {
  compass: Compass,
  sparkles: Sparkles,
  search: Search,
  play: Play,
  mic: Mic2,
  disc: Disc3,
  bell: Bell,
  download: Download,
  library: Library,
  palette: Palette,
};

export function Features() {
  return (
    <section
      id="features"
      className="border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#ef2a39]">Core features</p>
          <h2
            className="mt-3 font-semibold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', lineHeight: 1.12 }}
          >
            Everything you need for everyday listening.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Thoughtful browsing, practical playback controls, synced lyrics, and offline access—all
            kept lightweight and easy to reach.
          </p>
        </div>

        {/* Asymmetric bento grid (single-level elevation, hairline borders) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.features.map((feature) => {
            const Icon = iconMap[feature.icon];
            const isWide = feature.span === 'wide';

            return (
              <article
                key={feature.id}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#141419] ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-[#ef2a39] transition-colors duration-200 group-hover:bg-[#ef2a39]/14">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-zinc-500">
                    {feature.number}.
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
