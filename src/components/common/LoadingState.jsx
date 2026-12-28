import { cn } from '../../utils/cn';

/**
 * Clean loading state with subtle CareGiver blue spinner and optional skeleton lines.
 */
export function LoadingState({ label = 'Loading...', variant = 'spinner', className }) {
  if (variant === 'skeleton') {
    return (
      <div className={cn('space-y-3', className)} role="status" aria-label={label}>
        <div className="h-24 animate-pulse rounded-[18px] bg-[#E5F2FC]/70" />
        <div className="h-16 animate-pulse rounded-[18px] bg-[#E5F2FC]/50" />
        <div className="h-16 animate-pulse rounded-[18px] bg-[#E5F2FC]/40" />
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[18px] border border-[#E2ECF5] bg-white px-6 py-10 text-center',
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div
        className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#E5F2FC] border-t-[#087DBB]"
        aria-hidden="true"
      />
      <p className="mt-3 text-sm font-medium text-[#64748B]">{label}</p>
    </div>
  );
}
