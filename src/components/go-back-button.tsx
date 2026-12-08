'use client';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';

/** History back, for status pages reached from a broken link. */
export function GoBackButton({ variant = 'outline' }: { variant?: 'outline' | 'ghost' }) {
  return (
    <Button variant={variant} onClick={() => window.history.back()}>
      <Icons.chevronLeft />
      Go back
    </Button>
  );
}
