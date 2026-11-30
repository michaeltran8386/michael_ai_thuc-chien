'use client';

import type { Member, Role } from '@/lib/schemas';

const ROLE_BADGE_STYLES: Record<Role, string> = {
  PM: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  BA: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  FE: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  BE: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
};

interface MemberCardProps {
  member: Member;
  onSelect?: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article
      data-testid={`member-card-${member.role}`}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-sm transition hover:border-indigo-500/50 hover:bg-slate-900"
    >
      <div>
        <div className="flex items-center gap-4">
          <img
            src={member.avatarUrl}
            alt={member.fullName}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full border border-slate-700 bg-slate-800 object-cover"
          />
          <div className="min-w-0">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${ROLE_BADGE_STYLES[member.role]}`}
            >
              {member.role} · {member.roleTitle}
            </span>
            <h3 className="mt-1.5 truncate text-lg font-semibold text-white">
              {member.fullName}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {member.shortBio}
        </p>

        <ul
          aria-label={`Kỹ năng của ${member.fullName}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {onSelect && (
        <div className="mt-6 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={() => onSelect(member.id)}
            className="w-full cursor-pointer rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            Xem chi tiết
          </button>
        </div>
      )}
    </article>
  );
}
