import { NextResponse } from 'next/server';
import { ContactMessageInputSchema } from '@/lib/schemas';

/**
 * POST /api/contact
 * Validates and accepts a direct contact message for the team.
 */
export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Dữ liệu gửi lên không đúng định dạng JSON.' },
      { status: 400 },
    );
  }

  const parsed = ContactMessageInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Dữ liệu không hợp lệ.';
    return NextResponse.json(
      { error: firstIssue },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      submittedAt: new Date().toISOString(),
    },
    { status: 201 },
  );
}
