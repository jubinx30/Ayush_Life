import companyLogo from '../../assets/company-logo.png';
import companyWordmark from '../../assets/company-wordmark.png';
import { cn } from '../../utils/cn';

/**
 * Official One Step Ahead Homecare logo + wordmark lockup.
 * Both assets use transparent PNGs with object-contain and no background containers.
 */
export function BrandLogo({
  showWordmark = true,
  subtitle,
  size = 'md',
  className,
}) {
  const iconSizes = {
    sm: 'h-8 w-auto',
    md: 'h-9 w-auto',
    lg: 'h-14 w-auto',
  };

  const wordmarkSizes = {
    sm: 'h-6 w-auto',
    md: 'h-7 w-auto',
    lg: 'h-11 w-auto',
  };

  return (
    <div className={cn('inline-flex flex-col items-start', className)}>
      <div className="inline-flex items-center gap-2">
        <img
          src={companyLogo}
          alt="One Step Ahead Homecare"
          className={cn(
            'block shrink-0 object-contain select-none',
            iconSizes[size] || iconSizes.md
          )}
        />
        {showWordmark && (
          <img
            src={companyWordmark}
            alt="One Step Ahead Homecare"
            className={cn(
              'block shrink-0 object-contain select-none',
              wordmarkSizes[size] || wordmarkSizes.md
            )}
          />
        )}
      </div>
      {subtitle && (
        <span className="mt-1.5 text-xs font-medium text-[#64748B]">
          {subtitle}
        </span>
      )}
    </div>
  );
}
