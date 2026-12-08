import { auth } from '@clerk/nextjs/server';
import { AppearanceSettings } from '@/features/settings/components/appearance-settings';

export const metadata = {
  title: 'Dashboard: Appearance settings'
};

export default async function Page() {
  await auth.protect();

  return <AppearanceSettings />;
}
