import type { ReactNode } from 'react';

// One style for every section heading (Tools & Tech, Certifications, ...).
export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">
      {children}
    </h2>
  );
}
