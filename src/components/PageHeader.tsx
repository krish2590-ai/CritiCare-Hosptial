import { ArrowLeft } from 'lucide-react';
import { ReactNode } from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onBackHome: () => void;
  rightSlot?: ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  onBackHome,
  rightSlot,
}: PageHeaderProps) {
  return (
    <div className="border-b border-slate-200 bg-[#F4F7FA]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F52BA] transition-colors hover:text-[#0B2545]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
              {kicker}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{description}</p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </div>
  );
}
