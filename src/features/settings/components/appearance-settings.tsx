'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Icons } from '@/components/icons';
import { useThemeConfig } from '@/components/themes/active-theme';
import { THEMES } from '@/components/themes/theme.config';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { SettingsSection } from './settings-section';

const MODES = [
  { value: 'light', label: 'Light', icon: Icons.sun },
  { value: 'dark', label: 'Dark', icon: Icons.moon },
  { value: 'system', label: 'System', icon: Icons.laptop }
] as const;

// next-themes only knows the mode in the browser; render no selection on the server
const subscribeNoop = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

/** Applies instantly, like the header's theme picker: there is nothing to save. */
export function AppearanceSettings() {
  const { activeTheme, setActiveTheme } = useThemeConfig();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { open, setOpen } = useSidebar();
  const mounted = useMounted();
  const hasMultipleThemes = THEMES.length > 1;
  const dark = mounted && resolvedTheme === 'dark';

  return (
    <SettingsSection
      title='Appearance'
      description='Changes apply right away and are remembered on this device.'
    >
      {hasMultipleThemes && (
        <FieldSet>
          <FieldLegend variant='label'>Theme</FieldLegend>
          <FieldDescription>
            Each card is drawn with that theme&apos;s own colors and fonts.
          </FieldDescription>
          <RadioGroup
            value={activeTheme}
            onValueChange={(value) => setActiveTheme(String(value))}
            className='grid-cols-2 sm:grid-cols-3'
          >
            {THEMES.map((t) => (
              <FieldLabel
                key={t.value}
                htmlFor={`theme-${t.value}`}
                className='gap-0 overflow-hidden'
              >
                <ThemeSwatch theme={t.value} dark={dark} />
                <Field orientation='horizontal'>
                  <FieldTitle className='flex-1'>{t.name}</FieldTitle>
                  <RadioGroupItem id={`theme-${t.value}`} value={t.value} />
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </FieldSet>
      )}

      <FieldSet>
        <FieldLegend variant='label'>Mode</FieldLegend>
        <RadioGroup
          value={mounted ? (theme ?? 'system') : ''}
          onValueChange={(value) => setTheme(String(value))}
          className='grid-cols-3'
        >
          {MODES.map(({ value, label, icon: Icon }) => (
            <FieldLabel key={value} htmlFor={`mode-${value}`}>
              <Field orientation='horizontal'>
                <FieldContent className='flex-row items-center gap-2'>
                  <Icon className='text-muted-foreground size-4' />
                  <FieldTitle>{label}</FieldTitle>
                </FieldContent>
                <RadioGroupItem id={`mode-${value}`} value={value} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend variant='label'>Sidebar</FieldLegend>
        <FieldDescription>
          How the sidebar starts on desktop. ⌘B toggles it any time.
        </FieldDescription>
        <RadioGroup
          value={open ? 'expanded' : 'collapsed'}
          onValueChange={(value) => setOpen(value === 'expanded')}
          className='grid-cols-2'
        >
          {[
            { value: 'expanded', label: 'Expanded', hint: 'Icons and labels' },
            { value: 'collapsed', label: 'Collapsed', hint: 'Icons only' }
          ].map((option) => (
            <FieldLabel key={option.value} htmlFor={`sidebar-${option.value}`}>
              <Field orientation='horizontal'>
                <FieldContent>
                  <FieldTitle>{option.label}</FieldTitle>
                  <FieldDescription>{option.hint}</FieldDescription>
                </FieldContent>
                <RadioGroupItem id={`sidebar-${option.value}`} value={option.value} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>
    </SettingsSection>
  );
}

/**
 * A tiny dashboard drawn inside its own `data-theme`, so the theme's tokens (and its dark
 * variant, via `.dark` on the same element) apply to this subtree only.
 */
function ThemeSwatch({ theme, dark }: { theme: string; dark: boolean }) {
  return (
    <div
      aria-hidden='true'
      data-theme={theme}
      className={cn(
        'bg-sidebar flex h-[80px] w-full gap-[6px] border-b p-[6px] font-sans',
        dark && 'dark'
      )}
    >
      <div className='flex w-[20px] flex-col gap-[4px] pt-[4px]'>
        <span className='bg-sidebar-primary size-[12px] rounded-sm' />
        <span className='bg-sidebar-foreground/30 h-[4px] w-[12px] rounded-full' />
        <span className='bg-sidebar-foreground/30 h-[4px] w-[12px] rounded-full' />
        <span className='bg-sidebar-foreground/30 h-[4px] w-[12px] rounded-full' />
      </div>
      <div className='bg-background text-foreground flex flex-1 flex-col gap-[4px] rounded-md p-[6px] shadow-xs'>
        <span className='text-[10px] leading-none font-semibold'>Aa</span>
        <div className='flex flex-1 items-end gap-[2px]'>
          {[45, 70, 55, 90, 65].map((h, i) => (
            <span key={i} className='bg-chart-1 flex-1 rounded-[2px]' style={{ height: `${h}%` }} />
          ))}
        </div>
        <span className='bg-primary h-[6px] w-[32px] rounded-full' />
      </div>
    </div>
  );
}
