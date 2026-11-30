'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import type { TeamInfo } from '@/lib/schemas';

interface HeroSectionProps {
  team: TeamInfo;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function HeroSection({ team }: HeroSectionProps) {
  const handleExploreClick = () => {
    const target = document.getElementById('members');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-orange-600"
          />
          <span className="text-sm font-bold tracking-tight text-zinc-950">
            {team.name}
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a
            href="#members"
            className="text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            Đội ngũ
          </a>
          <a
            href="#featured-project"
            className="text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            Dự án
          </a>
          <a
            href="#contact"
            className="text-zinc-950 underline decoration-orange-500/60 underline-offset-4 transition-colors duration-150 hover:text-orange-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            Liên hệ
          </a>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0.9, transform: 'translateY(8px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="max-w-3xl"
        >
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.12]">
            {team.slogan}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-zinc-600 sm:text-lg">
            {team.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleExploreClick}
              className="press-feedback inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(234,88,12,0.22)] hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <span>{team.ctaLabel}</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <a
              href={`mailto:${team.contactEmail}`}
              className="press-feedback inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:border-zinc-950 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <Mail className="h-4 w-4 text-orange-600" strokeWidth={1.75} aria-hidden="true" />
              <span>{team.contactEmail}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
