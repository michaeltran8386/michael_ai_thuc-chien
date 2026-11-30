import type { FeaturedTeamProject } from '@/lib/schemas';

interface FeaturedProjectSectionProps {
  project: FeaturedTeamProject;
}

export function FeaturedProjectSection({ project }: FeaturedProjectSectionProps) {
  return (
    <section
      id="featured-project"
      aria-labelledby="featured-project-heading"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              {project.status}
            </span>
            <h2
              id="featured-project-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.summary}
            </p>
            <ul
              aria-label="Công nghệ sử dụng"
              className="mt-5 flex flex-wrap gap-2"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              Trao đổi hợp tác
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
