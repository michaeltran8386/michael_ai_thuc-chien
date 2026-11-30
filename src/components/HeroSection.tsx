'use client';

import type { TeamInfo } from '@/lib/schemas';

interface HeroSectionProps {
  team: TeamInfo;
}

export function HeroSection({ team }: HeroSectionProps) {
  const handleExploreClick = () => {
    const target = document.getElementById('members');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            {team.name}
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {team.slogan}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            {team.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              {team.ctaLabel}
            </button>
            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Liên hệ: {team.contactEmail}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
