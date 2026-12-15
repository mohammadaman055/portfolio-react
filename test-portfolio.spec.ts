import { expect, test } from '@playwright/test';

const baseUrl = process.env.PLAYWRIGHT_TEST_BASE_URL ?? 'http://localhost:5173';

test('portfolio content and assets render without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto(baseUrl);

  await expect(page).toHaveTitle('Mohammad Aman — Senior AI Engineer');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Engineering intelligent systems for real-world work.',
  );
  await expect(page.getByRole('link', { name: 'Let’s connect on LinkedIn' }))
    .toHaveAttribute('href', 'https://www.linkedin.com/in/mohammadaman055');
  await expect(page.getByRole('link', { name: 'Let’s connect on LinkedIn' }))
    .toHaveAttribute('target', '_blank');
  await expect(page.locator('.hero-code')).toBeVisible();
  await expect(page.locator('main section')).toHaveCount(8);
  await expect(page.locator('.project-card')).toHaveCount(7);
  await expect(page.locator('.project-card--featured')).toHaveCount(3);
  await expect(page.locator('.project-card__impact')).toHaveCount(7);
  await expect(page.locator('.project-card__route')).toHaveCount(0);
  const sectionGridBackgrounds = await page.locator('.skills-section, .contact-section').evaluateAll((sections) =>
    sections.map((section) => getComputedStyle(section).backgroundImage),
  );
  expect(sectionGridBackgrounds[0]).toBe(sectionGridBackgrounds[1]);
  await expect(page.locator('.experience-company')).toHaveCount(3);
  await expect(page.locator('.experience-company__logo')).toHaveCount(3);
  await expect(page.locator('.experience-company__logo').nth(0)).toHaveAttribute(
    'src',
    '/company-logos/synopsys.webp',
  );
  await expect(page.locator('.experience-company__logo').nth(1)).toHaveAttribute(
    'src',
    '/company-logos/ey.png',
  );
  await expect(page.locator('.experience-company__logo').nth(2)).toHaveAttribute(
    'src',
    '/company-logos/ust.jpg',
  );
  await expect(page.locator('.education-item__logo')).toHaveAttribute(
    'src',
    '/education-logos/presidency-university.jpg',
  );
  const issuerLogoWidths = await page.locator('.credential-list__logo').evaluateAll((logos) =>
    logos.map((logo) => (logo as HTMLImageElement).naturalWidth),
  );
  expect(issuerLogoWidths).toHaveLength(4);
  expect(issuerLogoWidths.every((width) => width > 0)).toBe(true);
  await expect(page.locator('.education-item__logo')).toHaveJSProperty('naturalWidth', 400);
  await expect(page.locator('.experience-position')).toHaveCount(5);
  await expect(page.locator('.skill-group__index')).toHaveCount(7);
  await expect(page.getByRole('heading', { name: 'UST', exact: true })).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'R&D Engineering, Senior Engineer' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Analyst — Generative AI Engineer' })).toBeVisible();
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.getByText('Synopsys Inc.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'EY', exact: true })).toBeVisible();
  await expect(page.getByText('3× Oracle Certified · AWS Certified · Azure Certified')).toBeVisible();
  await expect(page.getByText('Pune District, Maharashtra, India').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Client MCP-based Conversational AI Chatbot' })).toBeVisible();
  await expect(page.locator('.portrait-frame img')).toHaveJSProperty('naturalWidth', 500);
  await expect(page.getByRole('link', { name: 'View résumé' })).toHaveCount(0);
  await expect(page.getByText("St. Joseph's Indian Composite PU College")).toHaveCount(0);
  await expect(page.getByText('Little Angels Public School — Bengaluru')).toHaveCount(0);
  await expect(page.getByText('Introduction to Model Context Protocol')).toHaveCount(0);
  await expect(page.getByText('Generative AI', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Software Engineering Job Simulation')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('mobile navigation opens and follows section links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl);

  const menuToggle = page.locator('.menu-toggle');
  await menuToggle.click();
  await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await page.getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('header compacts and becomes translucent after scrolling', async ({ page }) => {
  await page.goto(baseUrl);

  const header = page.locator('.site-header');
  await expect(page.locator('.site-header__inner')).toHaveCSS('min-height', '68px');
  await expect(header).not.toHaveClass(/site-header--scrolled/);

  await page.evaluate(() => window.scrollTo(0, 100));
  await expect(header).toHaveClass(/site-header--scrolled/);
  await expect(header).toHaveCSS('backdrop-filter', 'blur(10px)');
  await expect(header).toHaveCSS('background-color', 'rgba(245, 244, 239, 0.88)');
});

test('layout fits phone, tablet, and desktop viewport widths', async ({ page }) => {
  await page.goto(baseUrl);

  for (const width of [280, 320, 360, 390, 430, 680, 681, 768, 900, 901, 1024, 1280, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
      metricColumns: getComputedStyle(document.querySelector('.metrics')!).gridTemplateColumns.split(' ').length,
    }));

    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    const expectedMetricColumns = width <= 380 ? 1 : width <= 680 ? 2 : 3;
    expect(dimensions.metricColumns, `metrics layout at ${width}px`).toBe(expectedMetricColumns);
    if (width <= 680) {
      await expect(page.locator('.menu-toggle')).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden();
    } else {
      await expect(page.locator('.menu-toggle')).toBeHidden();
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
      const gaps = await page.evaluate(() => {
        const brand = document.querySelector('.brand')!.getBoundingClientRect();
        const navigation = document.querySelector('.site-nav')!.getBoundingClientRect();
        const copy = document.querySelector('.hero__copy')!.getBoundingClientRect();
        const visual = document.querySelector('.hero__visual')!.getBoundingClientRect();
        return {
          header: navigation.left - brand.right,
          hero: visual.left - copy.right,
        };
      });
      expect(gaps.header, `header overlap at ${width}px`).toBeGreaterThanOrEqual(0);
      expect(gaps.hero, `hero overlap at ${width}px`).toBeGreaterThanOrEqual(0);
      const cardWidths = await page.locator('.project-card').evaluateAll((cards) => ({
        first: cards[0].getBoundingClientRect().width,
        last: cards[cards.length - 1].getBoundingClientRect().width,
      }));
      expect(cardWidths.last, `orphaned final project at ${width}px`).toBeGreaterThan(cardWidths.first);
    }
  }
});
