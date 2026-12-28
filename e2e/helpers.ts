import { expect, type Page } from '@playwright/test';

export const locales = ['ar', 'cs', 'es', 'fr', 'hi', 'it', 'pt', 'ru', 'ur'] as const;
export const routeNames = ['home', 'story', '404', 'meet', 'vitruvian', 'anatomy', 'lab', 'math'] as const;

export function routeFor(locale: string | null, route: typeof routeNames[number]) {
  const prefix = locale ? `/${locale}` : '';
  switch (route) {
    case 'home':
      return `${prefix}/`;
    case 'story':
      return `${prefix}/whats-in-a-name/`;
    case '404':
      return `${prefix}/404.html`;
    case 'meet':
      return `${prefix}/dog/`;
    case 'vitruvian':
      return `${prefix}/dog/vitruvian/`;
    case 'anatomy':
      return `${prefix}/dog/anatomy/`;
    case 'lab':
      return `/inside-dogs-head${locale ? `/${locale}` : ''}/`;
    case 'math':
      return `/inside-dogs-head/math${locale ? `/${locale}` : ''}/`;
  }
}

export const publicRoutes = [null, ...locales].flatMap(locale =>
  routeNames.map(route => ({
    locale: locale ?? 'en',
    route,
    path: routeFor(locale, route)
  }))
);

export async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
}
