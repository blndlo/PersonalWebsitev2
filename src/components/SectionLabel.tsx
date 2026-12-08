import type { ReactNode } from 'react';

// One style for every section heading, written as a code comment
// ("// certifications") for the site's terminal feel.
export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">
      <span aria-hidden="true" className="text-brand mr-2 tracking-normal">
        {'//'}
      </span>
      {children}
    </h2>
  );
}
