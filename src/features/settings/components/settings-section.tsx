import { Separator } from '@/components/ui/separator';

/** Title, description and divider shared by every settings page. */
export function SettingsSection({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className='flex flex-col gap-6'>
      <div className='flex flex-col gap-1'>
        <h3 className='text-lg font-medium'>{title}</h3>
        <p className='text-muted-foreground text-sm'>{description}</p>
      </div>
      <Separator />
      {children}
    </section>
  );
}
