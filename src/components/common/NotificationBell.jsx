import { Bell } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Notification bell button with red unread count indicator badge.
 */
export function NotificationBell({ count = 0, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count > 0 ? `Notifications (${count} unread)` : 'Notifications'}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2ECF5] bg-white text-[#123D70] transition-all duration-200 hover:bg-[#E5F2FC] hover:border-[#65B5E8]/60 active:scale-95 cursor-pointer',
        className
      )}
    >
      <Bell className="h-5 w-5" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E11D48] px-1 text-[11px] font-bold text-white ring-2 ring-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}
