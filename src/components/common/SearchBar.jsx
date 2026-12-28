import { Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Accessible search input with clear button.
 */
export function SearchBar({
  value = '',
  onChange,
  onClear,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className,
}) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } });
    }
  };

  return (
    <div className={cn('relative w-full', className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-[16px] border border-[#DCE7F2] bg-white py-2.5 pr-10 pl-10 text-sm text-[#17324D] placeholder:text-[#64748B] shadow-xs transition-all duration-200 focus:border-[#087DBB] focus:ring-2 focus:ring-[#E5F2FC] focus:outline-none sm:text-base"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#E5F2FC] hover:text-[#123D70] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
