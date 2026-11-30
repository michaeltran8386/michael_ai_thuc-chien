'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Mail, X } from 'lucide-react';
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

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        initial={{ opacity: 0, transform: 'scale(0.96)' }}
        animate={{ opacity: 1, transform: 'scale(1)' }}
        exit={{ opacity: 0, transform: 'scale(0.96)' }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
        className="max-h-[90vh] w-full max-w-2xl origin-center overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_24px_60px_rgba(9,9,11,0.2)] sm:p-8"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-100 pb-4">
          <h2 id="member-modal-title" className="text-lg font-bold text-zinc-950">
            Hồ sơ thành viên
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="press-feedback inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Đóng (Esc)</span>
          </button>
        </div>

        {state.status === 'loading' && (
          <div className="py-12 text-center text-sm text-zinc-500">
            Đang tải thông tin chi tiết...
          </div>
        )}

        {state.status === 'error' && (
          <div role="alert" className="py-8 text-center text-sm text-orange-700">
            {state.message}
          </div>
        )}

        {state.status === 'ready' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <img
                src={state.member.avatarUrl}
                alt={state.member.fullName}
                width={76}
                height={76}
                className="h-20 w-20 shrink-0 rounded-full border border-zinc-200 bg-zinc-50 object-cover"
              />
              <div>
                <span className="inline-flex rounded-md bg-zinc-950 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {state.member.role} · {state.member.roleTitle}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-zinc-950">
                  {state.member.fullName}
                </h3>
                <p className="mt-1 text-sm text-zinc-600">{state.member.shortBio}</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Kinh nghiệm làm việc
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {state.member.experience}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Dự án tiêu biểu
              </h4>
              <ul className="mt-2 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50">
                {state.member.featuredProjects.map((project) => (
                  <li key={project.name} className="p-3.5">
                    <p className="text-sm font-semibold text-zinc-950">{project.name}</p>
                    <p className="mt-1 text-xs text-zinc-600">{project.role}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Kỹ năng
              </h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {state.member.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-zinc-100 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Liên hệ hợp tác
              </h4>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${state.member.contacts.email}`}
                  className="press-feedback inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email: {state.member.contacts.email}</span>
                </a>
                <a
                  href={state.member.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:border-zinc-950 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href={state.member.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:border-zinc-950 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
