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
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-orange-600"
          />
          <span className="text-sm font-bold tracking-tight text-blue-700">
            {team.name}
          </span>
        </div>
        <div className="flex items-center gap-5 text-sm font-medium">
          <a
            href="#members"
            className="text-slate-600 transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Đội ngũ
          </a>
          <a
            href="#featured-project"
            className="text-slate-600 transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Dự án
          </a>
          <a
            href="#contact"
            className="text-blue-700 transition hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Liên hệ
          </a>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
            {team.slogan}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg">
            {team.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(234,88,12,0.22)] transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {team.ctaLabel}
            </button>
            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50/50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {team.contactEmail}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
