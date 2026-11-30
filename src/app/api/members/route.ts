import { NextResponse } from 'next/server';
import { getTeamInfo, listMembers } from '@/lib/members';
import { RoleSchema } from '@/lib/schemas';

/**
 * GET /api/members?role=PM|BA|FE|BE
 * Returns team info and filtered (or all) team members.
 */
export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const roleParam = searchParams.get('role');

  if (roleParam !== null && roleParam !== '') {
    const parsedRole = RoleSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        { error: 'Invalid role filter. Allowed values: PM, BA, FE, BE.' },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        team: getTeamInfo(),
        members: listMembers(parsedRole.data),
      },
      { status: 200 },
    );
  }

  return NextResponse.json(
    {
      team: getTeamInfo(),
      members: listMembers(),
    },
    { status: 200 },
  );
}
