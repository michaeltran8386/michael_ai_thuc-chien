import { render, screen, waitFor } from '@testing-library/react';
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

describe('US-03: TeamShowcase (4 Member Cards & Loading/Error)', () => {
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
});
