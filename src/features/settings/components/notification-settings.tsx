'use client';

import { toast } from 'sonner';
import { FieldGroup, FieldLegend, FieldSeparator, FieldSet } from '@/components/ui/field';
import { useAppForm } from '@/lib/form';
import {
  NOTIFY_ABOUT,
  defaultNotifications,
  notificationsSchema,
  saveSettings
} from '../utils/settings-data';
import { SettingsFormActions } from './settings-form-actions';
import { SettingsSection } from './settings-section';

export function NotificationSettings() {
  const form = useAppForm({
    defaultValues: defaultNotifications,
    validators: { onSubmit: notificationsSchema },
    onSubmit: async ({ value, formApi }) => {
      const saved = await saveSettings(value);
      formApi.reset(saved);
      toast.success('Notification preferences saved');
    }
  });

  return (
    <SettingsSection title='Notifications' description='Choose what reaches you, and where.'>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.AppField
            name='notifyAbout'
            children={(field) => (
              <field.RadioGroupField label='Notify me about' options={NOTIFY_ABOUT} />
            )}
          />

          <FieldSeparator />

          <FieldSet>
            <FieldLegend>Email</FieldLegend>
            <FieldGroup className='gap-4'>
              <form.AppField
                name='productUpdates'
                children={(field) => (
                  <field.SwitchField
                    label='Product updates'
                    description='New features, improvements and the changelog.'
                  />
                )}
              />
              <form.AppField
                name='weeklyDigest'
                children={(field) => (
                  <field.SwitchField
                    label='Weekly digest'
                    description='A Monday summary of revenue, signups and open tasks.'
                  />
                )}
              />
              <form.AppField
                name='securityAlerts'
                children={(field) => (
                  <field.SwitchField
                    label='Security alerts'
                    description='New sign-ins and password changes. Recommended.'
                  />
                )}
              />
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>In the app</FieldLegend>
            <FieldGroup className='gap-4'>
              <form.AppField
                name='mentions'
                children={(field) => (
                  <field.SwitchField
                    label='Mentions'
                    description='When someone @mentions you in a comment or chat.'
                  />
                )}
              />
              <form.AppField
                name='comments'
                children={(field) => (
                  <field.SwitchField
                    label='Comments'
                    description='Replies on tasks and products you follow.'
                  />
                )}
              />
              <form.AppField
                name='taskUpdates'
                children={(field) => (
                  <field.SwitchField
                    label='Task updates'
                    description='When a Kanban task you own changes column.'
                  />
                )}
              />
            </FieldGroup>
          </FieldSet>

          <form.AppForm>
            <SettingsFormActions label='Save preferences' />
          </form.AppForm>
        </FieldGroup>
      </form>
    </SettingsSection>
  );
}
