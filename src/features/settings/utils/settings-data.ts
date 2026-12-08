import * as z from 'zod';

// Demo settings. The forms start from these values and "save" with a short delay and a toast.
// To persist for real, swap saveSettings() for your API call (see features/products/api for the
// data layer pattern this kit uses).

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(50),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .max(24, 'Username must be at most 24 characters.')
    .regex(/^[a-z0-9_]+$/, 'Use lowercase letters, numbers and underscores only.'),
  email: z.email('Enter a valid email address.'),
  bio: z.string().max(160, 'Bio must be at most 160 characters.'),
  website: z.union([z.literal(''), z.url('Enter a full URL, starting with https://')])
});

export type ProfileSettings = z.infer<typeof profileSchema>;

export const defaultProfile: ProfileSettings = {
  name: 'Demo User',
  username: 'demo_user',
  email: 'demo@example.com',
  bio: 'Building dashboards with Next.js, shadcn/ui and TanStack.',
  website: 'https://example.com'
};

// Usernames the demo treats as taken, to show an async field validator
export const TAKEN_USERNAMES = ['admin', 'root', 'support'];

export const accountSchema = z.object({
  language: z.string().min(1, 'Select a language.'),
  timezone: z.string().min(1, 'Select a timezone.'),
  dateFormat: z.string().min(1, 'Select a date format.')
});

export type AccountSettings = z.infer<typeof accountSchema>;

export const defaultAccount: AccountSettings = {
  language: 'en',
  timezone: 'America/New_York',
  dateFormat: 'mdy'
};

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'pt', label: 'Português' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'ja', label: '日本語' }
];

export const TIMEZONES = [
  { value: 'America/Los_Angeles', label: 'Pacific Time (Los Angeles)' },
  { value: 'America/Denver', label: 'Mountain Time (Denver)' },
  { value: 'America/Chicago', label: 'Central Time (Chicago)' },
  { value: 'America/New_York', label: 'Eastern Time (New York)' },
  { value: 'America/Sao_Paulo', label: 'Brasília Time (São Paulo)' },
  { value: 'Europe/London', label: 'Greenwich Mean Time (London)' },
  { value: 'Europe/Berlin', label: 'Central European Time (Berlin)' },
  { value: 'Africa/Nairobi', label: 'East Africa Time (Nairobi)' },
  { value: 'Asia/Dubai', label: 'Gulf Standard Time (Dubai)' },
  { value: 'Asia/Kolkata', label: 'India Standard Time (Kolkata)' },
  { value: 'Asia/Singapore', label: 'Singapore Time' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (Tokyo)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (Sydney)' }
];

export const DATE_FORMATS = [
  { value: 'mdy', label: '12/31/2026' },
  { value: 'dmy', label: '31/12/2026' },
  { value: 'ymd', label: '2026-12-31' }
];

export const notificationsSchema = z.object({
  notifyAbout: z.string().min(1, 'Choose what to be notified about.'),
  productUpdates: z.boolean(),
  weeklyDigest: z.boolean(),
  securityAlerts: z.boolean(),
  mentions: z.boolean(),
  comments: z.boolean(),
  taskUpdates: z.boolean()
});

export type NotificationSettings = z.infer<typeof notificationsSchema>;

export const defaultNotifications: NotificationSettings = {
  notifyAbout: 'mentions',
  productUpdates: true,
  weeklyDigest: false,
  securityAlerts: true,
  mentions: true,
  comments: true,
  taskUpdates: false
};

export const NOTIFY_ABOUT = [
  { value: 'all', label: 'All new activity' },
  { value: 'mentions', label: 'Direct messages and mentions' },
  { value: 'none', label: 'Nothing' }
];

/** Stand-in for a real API call. */
export function saveSettings<T>(values: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(values), 600));
}
