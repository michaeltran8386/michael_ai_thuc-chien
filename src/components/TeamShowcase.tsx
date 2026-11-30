'use client';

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
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="members-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Đội ngũ nòng cốt
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            4 vai trò phối hợp đồng bộ từ Product, Business Analysis đến Frontend &amp; Backend.
          </p>
        </div>

        <div
          role="group"
          aria-label="Lọc thành viên theo vai trò"
          className="flex flex-wrap gap-2"
        >
          {ROLE_OPTIONS.map((role) => {
            const isActive = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedRole(role)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                    : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {role}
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
              className="h-72 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 rounded bg-slate-800" />
                  <div className="h-5 w-32 rounded bg-slate-800" />
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <div className="h-3.5 w-full rounded bg-slate-800" />
                <div className="h-3.5 w-5/6 rounded bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      )}

      {state.status === 'error' && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/30 bg-rose-950/30 p-8 text-center"
        >
          <p className="text-base font-medium text-rose-200">{state.message}</p>
          <button
            type="button"
            onClick={() => void fetchMembers()}
            className="mt-4 inline-flex cursor-pointer items-center rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
          >
            Thử lại
          </button>
        </div>
      )}

      {state.status === 'ready' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onSelect={setSelectedMemberId}
            />
          ))}
        </div>
      )}

      {selectedMemberId !== null && (
        <MemberDetailModal
          memberId={selectedMemberId}
          onClose={() => setSelectedMemberId(null)}
        />
      )}
    </section>
  );
}
