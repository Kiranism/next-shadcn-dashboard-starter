import { auth } from '@clerk/nextjs/server';
import { ProfileSettings } from '@/features/settings/components/profile-settings';

export const metadata = {
  title: 'Dashboard: Profile settings'
};

export default async function Page() {
  await auth.protect();

  return <ProfileSettings />;
}
