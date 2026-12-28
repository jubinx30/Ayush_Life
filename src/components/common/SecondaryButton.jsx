import { cn } from '../../utils/cn';

/**
 * Secondary outlined/soft-blue action button for supporting actions.
 */
export function SecondaryButton({
  children,
  type = 'button',
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  className,
  ...props
}) {
  const variants = {
    outline:
      'bg-white text-[#123D70] border border-[#CFE2F3] hover:bg-[#E5F2FC]/60 hover:border-[#65B5E8]',
    soft: 'bg-[#E5F2FC] text-[#123D70] border border-transparent hover:bg-[#D4EAFA]',
    ghost: 'bg-transparent text-[#087DBB] border border-transparent hover:bg-[#E5F2FC]/70',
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
        variants[variant] || variants.outline,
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
