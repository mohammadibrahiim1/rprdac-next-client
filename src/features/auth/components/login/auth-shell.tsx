import type { ReactNode } from 'react';
import { BrandPanel } from './brand-panel';
import { BrandWatermark } from './brand-watermark';

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] max-w-6xl mx-auto">
      <BrandPanel />

      <div className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-5 py-12 sm:px-10 lg:px-16">
        <BrandWatermark className="absolute inset-0 -z-10 text-primary opacity-[0.06] lg:hidden" />

        <main className="relative w-full max-w-md">{children}</main>
      </div>
    </div>
  );
}
