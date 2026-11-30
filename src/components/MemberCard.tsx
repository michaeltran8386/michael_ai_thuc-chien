'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Member } from '@/lib/schemas';

interface MemberCardProps {
  member: Member;
  onSelect?: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article
      data-testid={`member-card-${member.role}`}
      className="card-hover-lift flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_1px_3px_rgba(9,9,11,0.05)] hover:border-zinc-400 hover:shadow-[0_12px_28px_rgba(9,9,11,0.08)]"
    >
      <div>
        <div className="flex items-center gap-3.5">
          <img
            src={member.avatarUrl}
            alt={member.fullName}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full border border-zinc-200 bg-zinc-50 object-cover"
          />
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-md bg-zinc-950 px-2 py-0.5 text-xs font-semibold text-white">
              {member.role} · {member.roleTitle}
            </span>
            <h3 className="mt-1.5 truncate text-base font-semibold text-zinc-950">
              {member.fullName}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-600">
          {member.shortBio}
        </p>

        <ul
          aria-label={`Kỹ năng của ${member.fullName}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {onSelect && (
        <div className="mt-6 border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={() => onSelect(member.id)}
            className="press-feedback inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-zinc-900 bg-white px-4 py-2 text-sm font-semibold text-zinc-950 hover:border-orange-600 hover:bg-orange-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            <span>Xem chi tiết</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  );
}
