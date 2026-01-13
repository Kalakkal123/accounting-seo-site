export const SERVICES = {
  accountant: {
    slug: 'accountant',
    name: 'Accountant',
    displayName: 'Accountant',
  },
  'tax-accountant': {
    slug: 'tax-accountant',
    name: 'Tax Accountant',
    displayName: 'Tax Accountant',
  },
  cpa: {
    slug: 'cpa',
    name: 'CPA',
    displayName: 'CPA',
  },
  bookkeeper: {
    slug: 'bookkeeper',
    name: 'Bookkeeper',
    displayName: 'Bookkeeper',
  },
} as const;

export type ServiceSlug = keyof typeof SERVICES;

export const STATE = 'florida'; // Fixed state - can be changed later

export const STATE_DISPLAY = 'Florida';

