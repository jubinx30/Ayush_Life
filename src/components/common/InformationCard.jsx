import { cn } from '../../utils/cn';

/**
 * Rounded surface card (18px radius) with subtle border and soft shadow.
 */
export function InformationCard({
  children,
  title,
  subtitle,
  action,
  padding = 'md',
  interactive = false,
  className,
  ...props
}) {
  const paddings = {
    none: 'p-0',
    sm: 'p-3.5',
    md: 'p-4 sm:p-5',
    lg: 'p-5 sm:p-6',
  };

  return (
    <div
      className={cn(
        'rounded-[18px] border border-[#E2ECF5] bg-white shadow-[var(--shadow-card)]',
        interactive &&
          'transition-all duration-200 hover:border-[#65B5E8]/60 hover:shadow-[var(--shadow-card-hover)]',
        paddings[padding] || paddings.md,
        className
      )}
      {...props}
    >
      {(title || subtitle || action) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-base font-bold text-[#17324D]">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-sm text-[#64748B]">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
