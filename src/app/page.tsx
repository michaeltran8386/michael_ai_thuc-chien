import { ContactSection } from '@/components/ContactSection';
import { FeaturedProjectSection } from '@/components/FeaturedProjectSection';
import { HeroSection } from '@/components/HeroSection';
import { TeamShowcase } from '@/components/TeamShowcase';
import { getTeamInfo } from '@/lib/members';

export default function HomePage() {
  const team = getTeamInfo();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <HeroSection team={team} />
      <main className="flex-1">
        <TeamShowcase />
        {team.featuredTeamProject && (
          <FeaturedProjectSection project={team.featuredTeamProject} />
        )}
        <ContactSection contactEmail={team.contactEmail} />
      </main>
      <footer className="border-t border-zinc-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-zinc-600 sm:flex-row sm:px-6 lg:px-8">
          <p>{team.name} — Profile Website</p>
          <a
            href={`mailto:${team.contactEmail}`}
            className="font-semibold text-zinc-950 transition-colors duration-150 hover:text-orange-600"
          >
            {team.contactEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
