import PageContainer from '@/components/layout/page-container';
import { NotFoundState } from '@/components/status-states';

// notFound() anywhere under /dashboard renders here, inside the sidebar and header.
export default function DashboardNotFound() {
  return (
    <PageContainer>
      <NotFoundState className='py-16' />
    </PageContainer>
  );
}
