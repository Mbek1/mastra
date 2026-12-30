import type { ReactNode } from 'react';

export default function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'green' | 'amber' | 'blue' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
