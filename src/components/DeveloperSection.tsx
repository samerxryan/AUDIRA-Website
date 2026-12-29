import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function DeveloperSection() {
  const [imgError, setImgError] = useState(false);
  const { developer, assets } = siteConfig;

  return (
    <section
      id="developer"
      className="border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Developer portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111115] lg:h-full lg:max-w-none">
              {!imgError ? (
                <img
                  src={assets.developerPhoto}
                  alt={`${developer.name}, creator of Audira`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1d1418] to-[#09090b]">
                  <span className="font-display text-5xl font-semibold text-white/80">SN</span>
                </div>
              )}
            </div>
          </div>

          {/* Bio and links */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#ef2a39]">About the developer</p>

            <h2
              className="mt-3 font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', lineHeight: 1.08 }}
            >
              {developer.name}
            </h2>

            <p className="mt-2 text-sm font-medium text-zinc-400 sm:text-base">
              {developer.role}
            </p>

            <div className="mt-6 space-y-4 max-w-2xl text-base leading-relaxed text-zinc-300">
              {developer.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={developer.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/[0.14] bg-[#111115] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.28] hover:bg-[#191920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <Github className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>

              <a
                href={developer.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/[0.14] bg-[#111115] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/[0.28] hover:bg-[#191920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef2a39]"
              >
                <Linkedin className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
