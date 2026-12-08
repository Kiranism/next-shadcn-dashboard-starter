'use client';

import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/components/ui/field';
import { useAppForm } from '@/lib/form';
import {
  TAKEN_USERNAMES,
  defaultProfile,
  profileSchema,
  saveSettings
} from '../utils/settings-data';
import { SettingsFormActions } from './settings-form-actions';
import { SettingsSection } from './settings-section';

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || '?'
  );
}

export function ProfileSettings() {
  const form = useAppForm({
    defaultValues: defaultProfile,
    validators: { onSubmit: profileSchema },
    onSubmit: async ({ value, formApi }) => {
      const saved = await saveSettings(value);
      formApi.reset(saved);
      toast.success('Profile updated');
    }
  });

  return (
    <SettingsSection title='Profile' description='This is how others will see you on the site.'>
      <form.Subscribe selector={(state) => state.values.name}>
        {(name) => <AvatarPicker name={name} />}
      </form.Subscribe>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField
            name='name'
            children={(field) => <field.TextField label='Name' required autoComplete='name' />}
          />
          <form.AppField
            name='username'
            validators={{
              onChangeAsyncDebounceMs: 400,
              onChangeAsync: async ({ value }) => {
                await new Promise((resolve) => setTimeout(resolve, 300));
                return TAKEN_USERNAMES.includes(value.trim().toLowerCase())
                  ? { message: 'That username is taken.' }
                  : undefined;
              }
            }}
            children={(field) => (
              <field.TextField
                label='Username'
                required
                autoComplete='username'
                description={`Your public handle. Try “${TAKEN_USERNAMES[0]}” to see a taken name.`}
              />
            )}
          />
          <form.AppField
            name='email'
            children={(field) => (
              <field.TextField
                label='Email'
                type='email'
                required
                autoComplete='email'
                description='Used for sign-in and account notices. Never shown publicly.'
              />
            )}
          />
          <form.AppField
            name='bio'
            children={(field) => (
              <field.TextareaField
                label='Bio'
                maxLength={160}
                showCount
                placeholder='Tell people a little about yourself'
              />
            )}
          />
          <form.AppField
            name='website'
            children={(field) => (
              <field.TextField
                label='Website'
                type='url'
                autoComplete='url'
                placeholder='https://'
              />
            )}
          />
          <form.AppForm>
            <SettingsFormActions label='Update profile' />
          </form.AppForm>
        </FieldGroup>
      </form>
    </SettingsSection>
  );
}

/** Local preview only: the picked image never leaves the browser in this demo. */
function AvatarPicker({ name }: { name: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className='flex items-center gap-4'>
      <Avatar className='size-16'>
        {preview && <AvatarImage src={preview} alt='' />}
        <AvatarFallback className='text-lg'>{initials(name)}</AvatarFallback>
      </Avatar>
      <div className='flex flex-col gap-2'>
        <div className='flex flex-wrap gap-2'>
          <Button type='button' variant='outline' size='sm' onClick={() => input.current?.click()}>
            <Icons.upload />
            Upload photo
          </Button>
          {preview && (
            <Button type='button' variant='ghost' size='sm' onClick={() => setPreview(null)}>
              Remove
            </Button>
          )}
        </div>
        <p className='text-muted-foreground text-xs'>PNG or JPG, up to 2 MB.</p>
      </div>
      <input
        ref={input}
        type='file'
        accept='image/png,image/jpeg'
        className='sr-only'
        tabIndex={-1}
        aria-label='Upload photo'
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          if (file.size > MAX_AVATAR_BYTES) {
            toast.error('That image is over 2 MB.');
            return;
          }
          setPreview(URL.createObjectURL(file));
          toast.success('Photo updated');
        }}
      />
    </div>
  );
}
