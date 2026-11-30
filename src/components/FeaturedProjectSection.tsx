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
      <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="featured-project-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                {project.title}
              </h2>
              <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                {project.status}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {project.summary}
            </p>
            <ul
              aria-label="Công nghệ sử dụng"
              className="mt-5 flex flex-wrap gap-2"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-blue-200 bg-white px-3 py-1 text-xs font-medium text-blue-700"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(234,88,12,0.2)] transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Trao đổi hợp tác
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
