'use client';

import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { ContactMessageResponseSchema } from '@/lib/schemas';

interface ContactSectionProps {
  contactEmail: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; referenceId: string }
  | { status: 'error'; message: string };

export function ContactSection({ contactEmail }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const raw: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          typeof raw === 'object' &&
          raw !== null &&
          'error' in raw &&
          typeof raw.error === 'string'
            ? raw.error
            : 'Không thể gửi tin nhắn. Vui lòng thử lại.';
        setSubmitState({ status: 'error', message: errorMessage });
        return;
      }

      const parsed = ContactMessageResponseSchema.parse(raw);
      setSubmitState({ status: 'success', referenceId: parsed.id });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Có lỗi kết nối khi gửi tin nhắn. Vui lòng thử lại.',
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_1px_3px_rgba(9,9,11,0.05)] sm:p-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
          >
            Liên hệ với Team
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Gửi lời nhắn trực tiếp cho đội ngũ hoặc liên hệ qua email{' '}
            <a
              href={`mailto:${contactEmail}`}
              className="font-semibold text-zinc-950 underline decoration-orange-500 underline-offset-4 transition-colors duration-150 hover:text-orange-600"
            >
              {contactEmail}
            </a>
            .
          </p>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 lg:col-span-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
              >
                Họ và tên
              </label>
              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 caret-orange-600 placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-orange-100 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="partner@example.com"
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 caret-orange-600 placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-orange-100 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
            >
              Nội dung tin nhắn
            </label>
            <textarea
              id="contact-message"
              required
              minLength={10}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Mô tả ngắn gọn nhu cầu hợp tác hoặc dự án của bạn..."
              className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 caret-orange-600 placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-orange-100 focus:outline-none"
            />
          </div>

          {submitState.status === 'error' && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-medium text-orange-800"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-orange-600" strokeWidth={1.75} aria-hidden="true" />
              <span>{submitState.message}</span>
            </p>
          )}

          {submitState.status === 'success' && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-900"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600" strokeWidth={1.75} aria-hidden="true" />
              <span>
                Đã gửi tin nhắn thành công (mã tham chiếu: {submitState.referenceId}). Team sẽ phản hồi sớm nhất!
              </span>
            </p>
          )}

          <button
            type="submit"
            disabled={submitState.status === 'submitting'}
            className="press-feedback inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(234,88,12,0.2)] hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{submitState.status === 'submitting' ? 'Đang gửi...' : 'Gửi tin nhắn'}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
