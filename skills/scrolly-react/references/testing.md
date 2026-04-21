# Testing scrolly in React

Playwright-tests voor scroll-driven componenten. Cypress werkt vergelijkbaar.

## Setup

```bash
npm i -D @playwright/test
npx playwright install
```

## Basic scroll test

```ts
// tests/scrolly.spec.ts
import { test, expect } from "@playwright/test";

test.describe("StickyImageStory", () => {
  test("changes active step as user scrolls", async ({ page }) => {
    await page.goto("/stories/demo");

    // Initial: step 1 active
    const firstImage = page.locator('[data-step="b01"]');
    await expect(firstImage).toBeInViewport();

    // Scroll to second step
    await page.locator('[data-step="b02"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600); // allow fade

    await expect(page.locator('[data-step="b02"]')).toBeInViewport();

    // Check visual-slot swap
    const activeSlots = await page.locator('[data-active="true"]').count();
    expect(activeSlots).toBe(1);
  });

  test("stepper keyboard navigation works", async ({ page }) => {
    await page.goto("/stories/demo");

    await page.locator("nav[aria-label='Stap-navigatie'] button", { hasText: "→" }).click();
    await page.waitForTimeout(600);

    await expect(page.locator('[data-step="b02"]')).toBeInViewport();
  });

  test("reduced motion renders article fallback", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/stories/demo");

    // Sticky container should not be sticky in fallback
    const section = page.locator(".sticky");
    await expect(section).toHaveCount(0);

    await context.close();
  });
});
```

## Accessibility test

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("scrolly page has no a11y violations", async ({ page }) => {
  await page.goto("/stories/demo");

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

## Performance test

```ts
test("LCP is below 2.5s on scrolly page", async ({ page }) => {
  await page.goto("/stories/demo");

  const lcp = await page.evaluate(() => {
    return new Promise((resolve) => {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        resolve(last.startTime);
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
  });

  expect(lcp).toBeLessThan(2500);
});
```

## Manual checks

Automation dekt niet alles. Handmatig nog:

1. Werk met screen reader (VoiceOver op Mac: Cmd+F5). Tekst moet in logische volgorde zijn.
2. Test op oude mobiel (of Chrome DevTools throttling 4G slow).
3. Test `prefers-reduced-motion` via DevTools Rendering pane.
4. Test touch-scroll op daadwerkelijk touch device, niet alleen DevTools emulatie.
5. Test met adblocker actief (sommige Mapbox-blockers breken kaart-scrolly).
