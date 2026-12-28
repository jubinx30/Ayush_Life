import companyLogo from '../../assets/company-logo.png';
import { cn } from '../../utils/cn';

/**
 * Official Ayush Life Healthcare logo + wordmark lockup.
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
    sm: {
      title: 'text-[13px]',
      sub: 'text-[8px] tracking-[0.26em]',
    },
    md: {
      title: 'text-[15px]',
      sub: 'text-[9px] tracking-[0.28em]',
    },
    lg: {
      title: 'text-[22px]',
      sub: 'text-[11px] tracking-[0.32em]',
    },
  };

  const wm = wordmarkSizes[size] || wordmarkSizes.md;

  return (
    <div className={cn('inline-flex flex-col items-start', className)}>
      <div className="inline-flex items-center gap-2">
        <img
          src={companyLogo}
          alt="Ayush Life Healthcare"
          className={cn(
            'block shrink-0 object-contain select-none',
            iconSizes[size] || iconSizes.md
          )}
        />
        {showWordmark && (
          <div className="flex flex-col items-center leading-none select-none">
            <span
              className={cn(
                'font-extrabold tracking-tight text-[#1A3586]',
                wm.title
              )}
            >
              AYUSH LIFE
            </span>
            <span
              className={cn(
                'mt-0.5 font-semibold text-[#179AD5]',
                wm.sub
              )}
            >
              HEALTHCARE
            </span>
          </div>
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
