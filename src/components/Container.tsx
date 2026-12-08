import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

// The single content width used by the header, footer and every page, so
// content edges line up as you move between routes.
export default function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn('mx-auto w-full max-w-5xl px-4 md:px-8', className)}>{children}</div>;
}
