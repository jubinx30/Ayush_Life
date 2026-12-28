import { cn } from '../../utils/cn';

const STATUS_STYLES = {
  completed: 'bg-[#249B72]/12 text-[#1A7A59] border-[#249B72]/25',
  success: 'bg-[#249B72]/12 text-[#1A7A59] border-[#249B72]/25',
  upcoming: 'bg-[#E5F2FC] text-[#087DBB] border-[#65B5E8]/35',
  scheduled: 'bg-[#E5F2FC] text-[#087DBB] border-[#65B5E8]/35',
  active: 'bg-[#E5F2FC] text-[#123D70] border-[#65B5E8]/40',
  pending: 'bg-[#E5A33B]/15 text-[#9A6612] border-[#E5A33B]/30',
  warning: 'bg-[#E5A33B]/15 text-[#9A6612] border-[#E5A33B]/30',
  neutral: 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]',
};

const DOT_STYLES = {
  completed: 'bg-[#249B72]',
  success: 'bg-[#249B72]',
  upcoming: 'bg-[#087DBB]',
  scheduled: 'bg-[#087DBB]',
  active: 'bg-[#123D70]',
  pending: 'bg-[#E5A33B]',
  warning: 'bg-[#E5A33B]',
  neutral: 'bg-[#64748B]',
};

/**
 * Pill badge for visit, task, and care statuses.
 * Green is reserved strictly for completed/successful states.
 */
export function StatusBadge({ status = 'upcoming', label, showDot = false, className }) {
  const normalized = status.toLowerCase();
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        STATUS_STYLES[normalized] || STATUS_STYLES.neutral,
        className
      )}
    >
      {showDot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', DOT_STYLES[normalized] || DOT_STYLES.neutral)}
          aria-hidden="true"
        />
      )}
      {displayLabel}
    </span>
  );
}
