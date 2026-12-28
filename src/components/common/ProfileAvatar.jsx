import { useState } from 'react';
import { cn } from '../../utils/cn';

/**
 * Circular user avatar with graceful image error fallback to crisp initials.
 */
export function ProfileAvatar({
  src,
  name = 'User',
  initials,
  size = 'md',
  className,
}) {
  const [imgError, setImgError] = useState(false);

  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  const computedInitials =
    initials ||
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');

  return (
    <div
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E5F2FC] font-bold text-[#123D70] ring-2 ring-white',
        sizes[size] || sizes.md,
        className
      )}
      aria-label={name}
    >
      {src && !imgError ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{computedInitials}</span>
      )}
    </div>
  );
}
