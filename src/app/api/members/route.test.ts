import { describe, expect, it } from 'vitest';
import { GET as getMembers } from './route';
import { GET as getMemberById } from './[id]/route';

describe('US-01: Members API', () => {
  it('GET /api/members returns all 4 members (PM, BA, FE, BE) and team info with HTTP 200', async () => {
    const req = new Request('http://localhost:3000/api/members');
    const res = await getMembers(req);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.team).toBeDefined();
    expect(body.team.contactEmail).toBe('datthanh4177@gmail.com');
    expect(body.members).toHaveLength(4);
    expect(body.members.map((m: { role: string }) => m.role)).toEqual([
      'PM',
      'BA',
      'FE',
      'BE',
    ]);

    for (const member of body.members) {
      expect(member).toMatchObject({
        id: expect.any(String),
        fullName: expect.any(String),
        role: expect.stringMatching(/^(PM|BA|FE|BE)$/),
        avatarUrl: expect.any(String),
        shortBio: expect.any(String),
        skills: expect.any(Array),
        experience: expect.any(String),
        featuredProjects: expect.any(Array),
        contacts: {
          email: expect.any(String),
          linkedin: expect.any(String),
          github: expect.any(String),
        },
      });
    }
  });

  it.each(['PM', 'BA', 'FE', 'BE'] as const)(
    'GET /api/members?role=%s filters members by role with HTTP 200',
    async (role) => {
      const req = new Request(`http://localhost:3000/api/members?role=${role}`);
      const res = await getMembers(req);
      expect(res.status).toBe(200);

      const body = await res.json();
      expect(body.members).toHaveLength(1);
      expect(body.members[0].role).toBe(role);
    },
  );

  it('GET /api/members?role=INVALID returns HTTP 400', async () => {
    const req = new Request('http://localhost:3000/api/members?role=INVALID');
    const res = await getMembers(req);
    expect(res.status).toBe(400);
  });

  it('GET /api/members/:id returns member detail with HTTP 200', async () => {
    const req = new Request('http://localhost:3000/api/members/member-pm-01');
    const res = await getMemberById(req, {
      params: Promise.resolve({ id: 'member-pm-01' }),
    });
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.member.id).toBe('member-pm-01');
    expect(body.member.role).toBe('PM');
  });

  it('GET /api/members/:id returns HTTP 404 when member does not exist', async () => {
    const req = new Request('http://localhost:3000/api/members/does-not-exist');
    const res = await getMemberById(req, {
      params: Promise.resolve({ id: 'does-not-exist' }),
    });
    expect(res.status).toBe(404);
  });
});
