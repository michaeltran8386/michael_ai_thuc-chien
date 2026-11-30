'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { type Member, MembersResponseSchema, type Role } from '@/lib/schemas';
import { MemberCard } from './MemberCard';
import { MemberDetailModal } from './MemberDetailModal';

type RoleFilter = 'All' | Role;
const ROLE_OPTIONS: readonly RoleFilter[] = ['All', 'PM', 'BA', 'FE', 'BE'];

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; members: Member[] };

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function TeamShowcase() {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('All');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const fetchMembers = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const response = await fetch('/api/members');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const raw: unknown = await response.json();
      const parsed = MembersResponseSchema.parse(raw);

      if (parsed.members.length === 0) {
        setState({
          status: 'error',
          message: 'Hiện chưa có dữ liệu thành viên để hiển thị.',
        });
        return;
      }

      setState({ status: 'ready', members: parsed.members });
    } catch {
      setState({
        status: 'error',
        message: 'Không thể tải danh sách thành viên. Vui lòng thử lại.',
      });
    }
  }, []);

  useEffect(() => {
    void fetchMembers();
  }, [fetchMembers]);

  const visibleMembers =
    state.status === 'ready'
      ? selectedRole === 'All'
        ? state.members
        : state.members.filter((member) => member.role === selectedRole)
      : [];

  return (
    <section
      id="members"
      aria-labelledby="members-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="members-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
          >
            Đội ngũ nòng cốt
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600">
            4 vai trò phối hợp đồng bộ từ Product, Business Analysis đến Frontend &amp; Backend.
          </p>
        </div>

        <div
          role="group"
          aria-label="Lọc thành viên theo vai trò"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-1.5"
        >
          {ROLE_OPTIONS.map((role) => {
            const isActive = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedRole(role)}
                className={`press-feedback relative cursor-pointer rounded-xl px-4 py-1.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                  isActive ? 'text-white' : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeRolePill"
                    transition={{ type: 'spring', duration: 0.36, bounce: 0.14 }}
                    className="absolute inset-0 rounded-xl bg-orange-600 shadow-[0_2px_8px_rgba(234,88,12,0.22)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{role}</span>
              </button>
            );
          })}
        </div>
      </div>

      {state.status === 'loading' && (
        <div
          data-testid="members-skeleton"
          aria-busy="true"
          aria-label="Đang tải danh sách thành viên"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 rounded-full bg-zinc-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 rounded bg-zinc-200" />
                  <div className="h-5 w-32 rounded bg-zinc-200" />
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <div className="h-3.5 w-full rounded bg-zinc-200" />
                <div className="h-3.5 w-5/6 rounded bg-zinc-200" />
              </div>
            </div>
          ))}
        </div>
      )}

      {state.status === 'error' && (
        <div
          role="alert"
          className="rounded-2xl border border-orange-200 bg-orange-50/70 p-8 text-center"
        >
          <div className="mx-auto flex max-w-md flex-col items-center">
            <AlertCircle className="h-6 w-6 text-orange-600" strokeWidth={1.75} aria-hidden="true" />
            <p className="mt-2.5 text-base font-medium text-zinc-950">{state.message}</p>
            <button
              type="button"
              onClick={() => void fetchMembers()}
              className="press-feedback mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Thử lại</span>
            </button>
          </div>
        </div>
      )}

      {state.status === 'ready' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleMembers.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0.9, transform: 'translateY(4px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <MemberCard
                member={member}
                onSelect={setSelectedMemberId}
              />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedMemberId !== null && (
          <MemberDetailModal
            memberId={selectedMemberId}
            onClose={() => setSelectedMemberId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
