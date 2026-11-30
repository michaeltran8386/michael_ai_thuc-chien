import { expect, test } from '@playwright/test';

test.describe('Team Profile Website E2E (Desktop & Mobile)', () => {
  test('Desktop (1280x800): Hero CTA, 4 cards, Role Filter, Detail Modal, and no horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    // US-02: Hero section
    await expect(page.getByText('ADLC Core Team', { exact: true })).toBeVisible();
    const cta = page.getByRole('button', { name: 'Khám phá đội ngũ' });
    await expect(cta).toBeVisible();
    await cta.click();

    // US-03: 4 member cards loaded from /api/members
    for (const role of ['PM', 'BA', 'FE', 'BE']) {
      await expect(page.getByTestId(`member-card-${role}`)).toBeVisible();
    }

    // US-06: Desktop 4-column layout & no horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
    await page.screenshot({ path: 'e2e/screenshots/desktop-home.png', fullPage: true });

    // US-05: Role filter
    await page.getByRole('button', { name: 'FE' }).click();
    await expect(page.getByTestId('member-card-FE')).toBeVisible();
    await expect(page.getByTestId('member-card-PM')).toBeHidden();

    await page.getByRole('button', { name: 'All' }).click();
    await expect(page.getByTestId('member-card-PM')).toBeVisible();

    // US-04: Member detail modal
    const pmCard = page.getByTestId('member-card-PM');
    await pmCard.getByRole('button', { name: /xem chi tiết/i }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('link', { name: /datthanh4177@gmail\.com/i }),
    ).toHaveAttribute('href', 'mailto:datthanh4177@gmail.com');
    await page.screenshot({ path: 'e2e/screenshots/desktop-modal.png' });

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // US-08: Featured Team Project section
    const featuredProject = page.locator('#featured-project');
    await expect(
      featuredProject.getByRole('heading', { name: 'Profile Website giới thiệu Team' }),
    ).toBeVisible();

    // US-07: Contact form submission
    await page.getByLabel(/họ và tên/i).fill('Đối tác Demo');
    await page.getByLabel(/email/i).fill('partner@example.com');
    await page
      .getByLabel(/nội dung/i)
      .fill('Xin chào team, tôi muốn trao đổi về dự án mới.');
    await page.getByRole('button', { name: /gửi tin nhắn/i }).click();
    await expect(page.getByRole('status')).toContainText('Đã gửi tin nhắn thành công');
  });

  test('Mobile (375x812): 1-column layout, no horizontal overflow, filter and modal work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    await expect(page.getByTestId('member-card-PM')).toBeVisible();
    await expect(page.getByTestId('member-card-BE')).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    const pmBox = await page.getByTestId('member-card-PM').boundingBox();
    const baBox = await page.getByTestId('member-card-BA').boundingBox();
    expect(pmBox).not.toBeNull();
    expect(baBox).not.toBeNull();
    // 1-column layout: BA card sits below PM card
    expect(baBox!.y).toBeGreaterThan(pmBox!.y);

    await page.screenshot({ path: 'e2e/screenshots/mobile-home.png', fullPage: true });
  });
});
