import { NextResponse } from 'next/server';
import { findMemberById } from '@/lib/members';

/**
 * GET /api/members/:id
 * Returns full details for a single member or 404 if not found.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const { id } = await context.params;
  const member = findMemberById(id);

  if (!member) {
    return NextResponse.json(
      { error: `Member with id "${id}" not found.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ member }, { status: 200 });
}
