'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppForm } from '@/lib/form';
import {
  DATE_FORMATS,
  LANGUAGES,
  TIMEZONES,
  accountSchema,
  defaultAccount,
  defaultProfile,
  saveSettings
} from '../utils/settings-data';
import { SettingsFormActions } from './settings-form-actions';
import { SettingsSection } from './settings-section';

export function AccountSettings() {
  const form = useAppForm({
    defaultValues: defaultAccount,
    validators: { onSubmit: accountSchema },
    onSubmit: async ({ value, formApi }) => {
      const saved = await saveSettings(value);
      formApi.reset(saved);
      toast.success('Account preferences saved');
    }
  });

  return (
    <div className='flex flex-col gap-10'>
      <SettingsSection
        title='Account'
        description='Language, region and how dates are shown across the dashboard.'
      >
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.AppField
              name='language'
              children={(field) => (
                <field.SelectField
                  label='Language'
                  description='The language used for the interface.'
                  options={LANGUAGES}
                />
              )}
            />
            <form.AppField
              name='timezone'
              children={(field) => (
                <field.ComboboxField
                  label='Timezone'
                  description='Used for timestamps, reports and scheduled emails.'
                  options={TIMEZONES}
                  placeholder='Select a timezone'
                  searchPlaceholder='Search timezones...'
                  emptyMessage='No timezone found.'
                />
              )}
            />
            <form.AppField
              name='dateFormat'
              children={(field) => (
                <field.RadioGroupField label='Date format' options={DATE_FORMATS} />
              )}
            />
            <form.AppForm>
              <SettingsFormActions label='Save preferences' />
            </form.AppForm>
          </FieldGroup>
        </form>
      </SettingsSection>

      <DangerZone />
    </div>
  );
}

function DangerZone() {
  return (
    <section className='border-destructive/30 flex flex-col gap-4 rounded-xl border p-4 sm:p-6'>
      <div className='flex flex-col gap-1'>
        <h3 className='text-destructive font-medium'>Danger zone</h3>
        <p className='text-muted-foreground text-sm'>
          These actions are permanent. Download your data first if you might need it.
        </p>
      </div>
      <div className='flex flex-wrap gap-2'>
        <Button
          variant='outline'
          onClick={() => toast.success('Export started. We’ll email you a download link.')}
        >
          Export data
        </Button>
        <DeleteAccountDialog />
      </div>
    </section>
  );
}

/** Asks for the username before enabling delete, like GitHub and Vercel do. */
function DeleteAccountDialog() {
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const confirmValue = defaultProfile.username;

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setConfirmText('');
      }}
    >
      <AlertDialogTrigger render={<Button variant='destructive' />}>
        Delete account
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete your account?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes your profile, workspaces and all their data. It can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='delete-confirm' className='font-normal'>
            Type <span className='font-mono font-medium'>{confirmValue}</span> to confirm
          </Label>
          <Input
            id='delete-confirm'
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            autoComplete='off'
          />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            variant='destructive'
            disabled={confirmText !== confirmValue}
            onClick={() => {
              setOpen(false);
              setConfirmText('');
              toast.info('Demo only: your account was not deleted.');
            }}
          >
            Delete account
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
