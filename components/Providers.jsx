'use client';

import { I18nProvider } from '@/lib/i18n';
import { ThemeProvider } from './ThemeProvider';
import { SessionProvider } from 'next-auth/react';

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <I18nProvider>{children}</I18nProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
