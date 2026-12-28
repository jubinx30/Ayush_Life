import { NavLink } from 'react-router-dom';
import { cn } from '../../utils/cn';

/**
 * Floating iOS-style frosted glass pill bottom navigation bar.
 */
export function BottomNavigation({
  items = [],
  containerClassName = 'max-w-[460px]',
  className,
}) {
  if (!items.length) return null;

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-3 z-30 px-3',
        className
      )}
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          'pointer-events-auto mx-auto flex h-[58px] items-center justify-around rounded-full border border-white/80 bg-white/60 px-1.5 ring-1 ring-[#123D70]/10 shadow-[0_10px_32px_rgba(18,61,112,0.14),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl backdrop-saturate-150',
          containerClassName
        )}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'relative flex min-w-[68px] flex-col items-center justify-center gap-0.5 rounded-full px-4 py-1 text-[11px] font-semibold transition-all duration-200',
                  isActive
                    ? 'bg-[#E5F2FC]/95 text-[#123D70] font-bold shadow-[0_2px_10px_rgba(18,61,112,0.12)] ring-1 ring-[#087DBB]/30'
                    : 'text-[#64748B] hover:text-[#087DBB]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    {Icon && (
                      <Icon
                        className={cn(
                          'h-[18px] w-[18px] transition-transform duration-200',
                          isActive && 'text-[#123D70] stroke-[2.4]'
                        )}
                        aria-hidden="true"
                      />
                    )}
                    {item.badgeCount > 0 && (
                      <span
                        className="absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E11D48] px-1 text-[10px] font-bold text-white ring-2 ring-white"
                        aria-label={`${item.badgeCount} unread`}
                      >
                        {item.badgeCount}
                      </span>
                    )}
                  </div>
                  <span className="leading-tight">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
