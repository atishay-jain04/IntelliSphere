'use client';

import { ReactNode } from 'react';

/**
 * Dark mode is now the only supported theme. This provider simply renders children
 * to maintain backwards compatibility with the previous ThemeProvider usage.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useTheme() {
  throw new Error('Theme features have been removed.');
}
