'use client';

import { useEffect, useState } from 'react';
import { type Member, MemberDetailResponseSchema } from '@/lib/schemas';

interface MemberDetailModalProps {
  memberId: string;
  onClose: () => void;
}

type ModalState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; member: Member };

export function MemberDetailModal({ memberId, onClose }: MemberDetailModalProps) {
  const [state, setState] = useState<ModalState>({ status: 'loading' });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    async function loadMember() {
      try {
        const res = await fetch(`/api/members/${encodeURIComponent(memberId)}`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const raw: unknown = await res.json();
        const parsed = MemberDetailResponseSchema.parse(raw);
        if (!cancelled) {
          setState({ status: 'ready', member: parsed.member });
        }
      } catch {
        if (!cancelled) {
          setState({
            status: 'error',
            message: 'Không thể tải hồ sơ thành viên. Vui lòng thử lại.',
          });
        }
      }
    }

    void loadMember();
    return () => {
      cancelled = true;
    };
  }, [memberId]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 id="member-modal-title" className="text-lg font-semibold text-white">
            Hồ sơ thành viên
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            Đóng (Esc)
          </button>
        </div>

        {state.status === 'loading' && (
          <div className="py-12 text-center text-sm text-slate-400">
            Đang tải thông tin chi tiết...
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="py-8 text-center text-sm text-rose-300">
            {state.message}
          </div>
        )}

        {state.status === 'ready' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <img
                src={state.member.avatarUrl}
                alt={state.member.fullName}
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-full border border-slate-700 bg-slate-800 object-cover"
              />
              <div>
                <span className="inline-flex rounded-md border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                  {state.member.role} · {state.member.roleTitle}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {state.member.fullName}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{state.member.shortBio}</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kinh nghiệm làm việc
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {state.member.experience}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Dự án tiêu biểu
              </h4>
              <ul className="mt-2 space-y-2">
                {state.member.featuredProjects.map((project) => (
                  <li
                    key={project.name}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                  >
                    <p className="text-sm font-semibold text-white">{project.name}</p>
                    <p className="mt-1 text-xs text-slate-300">{project.role}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kỹ năng
              </h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {state.member.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-800 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Liên hệ hợp tác
              </h4>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${state.member.contacts.email}`}
                  className="inline-flex items-center rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
                >
                  Email: {state.member.contacts.email}
                </a>
                <a
                  href={state.member.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
                >
                  LinkedIn
                </a>
                <a
                  href={state.member.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
