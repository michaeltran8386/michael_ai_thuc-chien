import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import seedData from '../../docs/product/team-website-seed-data.json';
import { ContactSection } from './ContactSection';
import { FeaturedProjectSection } from './FeaturedProjectSection';

describe('US-08: FeaturedProjectSection', () => {
  it('renders featured team project title, summary, status, and tech stack', () => {
    render(<FeaturedProjectSection project={seedData.team.featuredTeamProject} />);

    expect(screen.getByText(seedData.team.featuredTeamProject.title)).toBeInTheDocument();
    expect(screen.getByText(seedData.team.featuredTeamProject.summary)).toBeInTheDocument();
    expect(screen.getByText(seedData.team.featuredTeamProject.status)).toBeInTheDocument();
    for (const tech of seedData.team.featuredTeamProject.techStack) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
  });
});

describe('US-07: ContactSection', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('submits contact message via POST /api/contact and displays confirmation', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          id: 'msg-001',
          submittedAt: '2026-11-30T14:00:00.000Z',
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    render(<ContactSection contactEmail={seedData.team.contactEmail} />);

    await user.type(screen.getByLabelText(/họ và tên/i), 'Nguyễn Văn A');
    await user.type(screen.getByLabelText(/email/i), 'partner@example.com');
    await user.type(
      screen.getByLabelText(/nội dung/i),
      'Chúng tôi muốn hợp tác phát triển sản phẩm MVP.',
    );

    await user.click(screen.getByRole('button', { name: /gửi tin nhắn/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('shows error alert when POST /api/contact fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: 'Dữ liệu không hợp lệ.' }), { status: 400 }),
    );

    render(<ContactSection contactEmail={seedData.team.contactEmail} />);

    await user.type(screen.getByLabelText(/họ và tên/i), 'Nguyễn Văn A');
    await user.type(screen.getByLabelText(/email/i), 'partner@example.com');
    await user.type(
      screen.getByLabelText(/nội dung/i),
      'Nội dung hợp tác dự án mới.',
    );

    await user.click(screen.getByRole('button', { name: /gửi tin nhắn/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/không hợp lệ/i);
  });
});
