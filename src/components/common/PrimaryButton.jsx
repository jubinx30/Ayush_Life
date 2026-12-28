import { cn } from '../../utils/cn';

/**
 * Primary action button in CareGiver navy/blue with smooth hover transitions.
 */
export function PrimaryButton({
  children,
  type = 'button',
  variant = 'navy',
  size = 'md',
  fullWidth = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  className,
  ...props
}) {
  const variants = {
    navy: 'bg-[#123D70] text-white hover:bg-[#0D2E56] active:bg-[#0A2546] shadow-sm',
    blue: 'bg-[#087DBB] text-white hover:bg-[#07699E] active:bg-[#065885] shadow-sm',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-sm gap-1.5 rounded-xl',
    md: 'px-5 py-2.5 text-sm sm:text-base gap-2 rounded-full',
    lg: 'px-6 py-3.5 text-base gap-2.5 rounded-full',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] || variants.navy,
        sizes[size] || sizes.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </button>
  );
}
