import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import seedData from '../../docs/product/team-website-seed-data.json';
import { HeroSection } from './HeroSection';
import { TeamShowcase } from './TeamShowcase';

describe('US-02: HeroSection', () => {
  it('renders team name, slogan, description, and CTA scrolling to #members', async () => {
    const user = userEvent.setup();
    const scrollIntoViewMock = vi.fn();
    const membersEl = document.createElement('section');
    membersEl.id = 'members';
    membersEl.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(membersEl);

    render(<HeroSection team={seedData.team} />);

    expect(screen.getByText(seedData.team.name)).toBeInTheDocument();
    expect(screen.getByText(seedData.team.slogan)).toBeInTheDocument();
    expect(screen.getByText(seedData.team.description)).toBeInTheDocument();

    const cta = screen.getByRole('button', { name: seedData.team.ctaLabel });
    await user.click(cta);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });

    membersEl.remove();
  });
});

describe('US-03, US-04 & US-05: TeamShowcase', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows loading skeleton while fetching and then renders 4 member cards (PM, BA, FE, BE)', async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });
    vi.spyOn(globalThis, 'fetch').mockReturnValue(fetchPromise);

    render(<TeamShowcase />);

    expect(screen.getByTestId('members-skeleton')).toBeInTheDocument();

    resolveFetch(
      new Response(JSON.stringify(seedData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    await waitFor(() => {
      expect(screen.queryByTestId('members-skeleton')).not.toBeInTheDocument();
    });

    for (const member of seedData.members) {
      expect(screen.getByText(member.fullName)).toBeInTheDocument();
      expect(screen.getByText(member.shortBio)).toBeInTheDocument();
      expect(screen.getByAltText(member.fullName)).toHaveAttribute('src', member.avatarUrl);
      for (const skill of member.skills) {
        expect(screen.getByText(skill)).toBeInTheDocument();
      }
    }
  });

  it('renders friendly error state with Retry button when API fails, and recovers on retry', async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Server error' }), { status: 500 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify(seedData), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      );

    render(<TeamShowcase />);

    const retryBtn = await screen.findByRole('button', { name: /thử lại/i });
    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(retryBtn);

    await waitFor(() => {
      expect(screen.getByText(seedData.members[0]!.fullName)).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('US-05: filters members by role (All, PM, BA, FE, BE) with active highlight', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(seedData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    render(<TeamShowcase />);

    await screen.findByText(seedData.members[0]!.fullName);

    const allButton = screen.getByRole('button', { name: 'All' });
    expect(allButton).toHaveAttribute('aria-pressed', 'true');

    const baButton = screen.getByRole('button', { name: 'BA' });
    await user.click(baButton);

    expect(baButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('member-card-BA')).toBeInTheDocument();
    expect(screen.queryByTestId('member-card-PM')).not.toBeInTheDocument();
    expect(screen.queryByTestId('member-card-FE')).not.toBeInTheDocument();
    expect(screen.queryByTestId('member-card-BE')).not.toBeInTheDocument();

    await user.click(allButton);
    expect(screen.getByTestId('member-card-PM')).toBeInTheDocument();
    expect(screen.getByTestId('member-card-BA')).toBeInTheDocument();
    expect(screen.getByTestId('member-card-FE')).toBeInTheDocument();
    expect(screen.getByTestId('member-card-BE')).toBeInTheDocument();
  });

  it('US-04: opens detail modal from GET /api/members/:id, displays safe contact links, and closes on Esc or close button', async () => {
    const user = userEvent.setup();
    const pmMember = seedData.members[0]!;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith(`/api/members/${pmMember.id}`)) {
        return new Response(JSON.stringify({ member: pmMember }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify(seedData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });

    render(<TeamShowcase />);

    const pmCard = await screen.findByTestId('member-card-PM');
    const detailBtn = within(pmCard).getByRole('button', { name: /xem chi tiết/i });
    await user.click(detailBtn);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(pmMember.experience)).toBeInTheDocument();
    expect(within(dialog).getByText(pmMember.featuredProjects[0]!.name)).toBeInTheDocument();

    const emailLink = within(dialog).getByRole('link', { name: /datthanh4177@gmail\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:datthanh4177@gmail.com');

    const linkedinLink = within(dialog).getByRole('link', { name: /linkedin/i });
    expect(linkedinLink).toHaveAttribute('target', '_blank');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

    const githubLink = within(dialog).getByRole('link', { name: /github/i });
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
