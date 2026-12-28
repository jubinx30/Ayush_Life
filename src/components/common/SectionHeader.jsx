import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

/**
 * Section title row with optional icon and "View All" link or action button.
 */
export function SectionHeader({
  title,
  icon: Icon,
  actionLabel,
  actionTo,
  onAction,
  className,
}) {
  return (
    <div className={cn('mb-3 flex items-center justify-between gap-3', className)}>
      <div className="flex items-center gap-2">
        {Icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E5F2FC] text-[#087DBB]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
        <h2 className="text-base font-bold text-[#17324D] sm:text-lg">{title}</h2>
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#087DBB] transition-colors hover:text-[#123D70]"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}

      {actionLabel && !actionTo && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#087DBB] transition-colors hover:text-[#123D70] cursor-pointer"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
