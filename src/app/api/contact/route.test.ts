import { describe, expect, it } from 'vitest';
import { POST } from './route';

describe('US-07: Contact API (POST /api/contact)', () => {
  it('returns HTTP 201 with submission receipt when payload is valid', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Nguyễn Văn A',
        email: 'partner@example.com',
        message: 'Tôi muốn trao đổi hợp tác dự án web.',
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    const body = await res.json();
    expect(body).toMatchObject({
      ok: true,
      id: expect.any(String),
      submittedAt: expect.any(String),
    });
  });

  it('returns HTTP 400 when email is invalid or fields are missing', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '',
        email: 'not-an-email',
        message: 'short',
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
