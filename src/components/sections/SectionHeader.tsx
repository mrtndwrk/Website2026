import type { ReactNode } from "react";

interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function SectionHeader({ id, title, subtitle, children }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id={id} className="m-0 max-w-[18ch] text-[clamp(32px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.025em]">
          {title}
        </h2>
        {subtitle && <p className="mt-2 mb-0 max-w-[44ch] text-[17px] text-on-surface-variant">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
