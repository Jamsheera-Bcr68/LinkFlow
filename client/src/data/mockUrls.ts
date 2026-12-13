import {type ShortUrlRecord } from "../types/url.types";

export const MOCK_INITIAL_URLS: ShortUrlRecord[] = [
  {
    id: 'lnk_01',
    title: 'Q4 Product Launch Landing Page',
    originalUrl:
      'https://www.acmecloud.io/products/enterprise-analytics-suite/q4-release-notes',
    shortCode: 'q4-launch',
    shortUrl: 'https://lkflw.io/q4-launch',
    createdAt: '2026-12-08T14:20:00.000Z',
    clicks: 1842,
    status: 'active',
  },
  {
    id: 'lnk_02',
    title: 'Developer API Documentation v3',
    originalUrl:
      'https://docs.acmecloud.io/v3/authentication/oauth2-bearer-tokens-guide',
    shortCode: 'api-v3',
    shortUrl: 'https://lkflw.io/api-v3',
    createdAt: '2026-12-06T09:45:00.000Z',
    clicks: 964,
    status: 'active',
  },
  {
    id: 'lnk_03',
    title: 'Winter Webinar Registration',
    originalUrl:
      'https://events.acmecloud.io/webinars/scaling-distributed-systems-2026',
    shortCode: 'scale26',
    shortUrl: 'https://lkflw.io/scale26',
    createdAt: '2026-12-03T16:10:00.000Z',
    clicks: 615,
    status: 'active',
  },
  {
    id: 'lnk_04',
    title: 'Design System Figma Kit',
    originalUrl:
      'https://www.figma.com/community/file/1198472610948271/teal-mint-ui-kit',
    shortCode: 'ui-kit',
    shortUrl: 'https://lkflw.io/ui-kit',
    createdAt: '2026-11-28T11:05:00.000Z',
    clicks: 429,
    status: 'active',
  },
  {
    id: 'lnk_05',
    title: 'Black Friday Early Access Offer',
    originalUrl:
      'https://store.acmecloud.io/campaigns/annual-pro-plan-discount-50',
    shortCode: 'bf-pro',
    shortUrl: 'https://lkflw.io/bf-pro',
    createdAt: '2026-11-21T08:30:00.000Z',
    clicks: 2310,
    status: 'inactive',
  },
  {
    id: 'lnk_06',
    title: 'Customer Onboarding Checklist',
    originalUrl:
      'https://help.acmecloud.io/articles/getting-started-workspace-setup',
    shortCode: 'onboard',
    shortUrl: 'https://lkflw.io/onboard',
    createdAt: '2026-11-15T13:50:00.000Z',
    clicks: 318,
    status: 'active',
  },
];

const ALPHANUMERIC = 'abcdefghijklmnopqrstuvwxyz0123456789';

function generateShortCode(length = 6): string {
  let code = '';
  for (let i = 0; i < length; i += 1) {
    const idx = Math.floor(Math.random() * ALPHANUMERIC.length);
    code += ALPHANUMERIC[idx];
  }
  return code;
}

/**
 * Simulated async fetch — replace with NestJS GET /links
 */
export async function fetchMockUrls(): Promise<ShortUrlRecord[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...MOCK_INITIAL_URLS]);
    }, 750);
  });
}

/**
 * Simulated async creation — replace with NestJS POST /links
 */
export async function createMockShortUrl(
  originalUrl: string
): Promise<ShortUrlRecord> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const shortCode = generateShortCode(6);
      let hostname = 'Custom Link';
      try {
        hostname = new URL(originalUrl).hostname.replace(/^www\./, '');
      } catch {
        // Fallback label if parsing fails
      }

      resolve({
        id: `lnk_${Date.now()}`,
        title: hostname,
        originalUrl,
        shortCode,
        shortUrl: `https://lkflw.io/${shortCode}`,
        createdAt: new Date().toISOString(),
        clicks: 0,
        status: 'active',
      });
    }, 650);
  });
}