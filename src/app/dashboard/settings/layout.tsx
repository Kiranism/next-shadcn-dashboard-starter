import PageContainer from '@/components/layout/page-container';
import { SettingsNav } from '@/features/settings/components/settings-nav';

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageContainer
      pageTitle='Settings'
      pageDescription='Manage your profile, account and preferences.'
    >
      <div className='flex flex-col gap-6 lg:flex-row lg:gap-10'>
        <aside className='shrink-0 lg:w-48'>
          <SettingsNav />
        </aside>
        <div className='min-w-0 flex-1 lg:max-w-2xl'>{children}</div>
      </div>
    </PageContainer>
  );
}
