'use client';

import type { Member } from '@/lib/schemas';

interface MemberCardProps {
  member: Member;
  onSelect?: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article
      data-testid={`member-card-${member.role}`}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition duration-200 hover:border-blue-300 hover:shadow-[0_10px_24px_rgba(37,99,235,0.08)]"
    >
      <div>
        <div className="flex items-center gap-3.5">
          <img
            src={member.avatarUrl}
            alt={member.fullName}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full border border-slate-200 bg-slate-50 object-cover"
          />
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              {member.role} · {member.roleTitle}
            </span>
            <h3 className="mt-1.5 truncate text-base font-semibold text-slate-900">
              {member.fullName}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <ul
          aria-label={`Kỹ năng của ${member.fullName}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {onSelect && (
        <div className="mt-6 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onSelect(member.id)}
            className="w-full cursor-pointer rounded-xl border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition hover:border-orange-600 hover:bg-orange-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Xem chi tiết
          </button>
        </div>
      )}
    </article>
  );
}
