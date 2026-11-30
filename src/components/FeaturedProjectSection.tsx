import { ArrowRight } from 'lucide-react';
import type { FeaturedTeamProject } from '@/lib/schemas';

interface FeaturedProjectSectionProps {
  project: FeaturedTeamProject;
}

export function FeaturedProjectSection({ project }: FeaturedProjectSectionProps) {
  return (
    <section
      id="featured-project"
      aria-labelledby="featured-project-heading"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 text-white shadow-[0_12px_32px_rgba(9,9,11,0.12)] sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="featured-project-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h2>
              <span className="inline-flex items-center rounded-full border border-orange-500/40 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-300">
                {project.status}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.summary}
            </p>
            <ul
              aria-label="Công nghệ sử dụng"
              className="mt-5 flex flex-wrap gap-2"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="press-feedback inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(234,88,12,0.3)] hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <span>Trao đổi hợp tác</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
