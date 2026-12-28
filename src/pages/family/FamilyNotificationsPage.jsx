import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronRight,
  CreditCard,
  FileText,
  MessageSquare,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  SecondaryButton,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import { cn } from '../../utils/cn';

const CATEGORIES = ['All', 'Visits', 'Care & Reports', 'Messages', 'Payments'];

/**
 * Notifications & Activity Centre (/family/notifications)
 */
export function FamilyNotificationsPage() {
  const navigate = useNavigate();
  const {
    notifications,
    markNotificationRead,
    markAllFamilyNotificationsRead,
  } = useFamilyDashboard();
  const [category, setCategory] = useState('All');

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filtered = useMemo(() => {
    if (category === 'All') return notifications;
    return notifications.filter((n) => n.category === category);
  }, [notifications, category]);

  const getIcon = (item) => {
    if (item.category === 'Payments') return CreditCard;
    if (item.category === 'Messages') return MessageSquare;
    if (item.category === 'Care & Reports') return FileText;
    if (item.type.includes('delayed') || item.type.includes('missed')) return AlertTriangle;
    return Check;
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Stay Informed"
        subtitle="Notifications & care activity centre"
        backTo="/family/home"
        action={
          unreadCount > 0 && (
            <SecondaryButton size="sm" onClick={markAllFamilyNotificationsRead}>
              Mark all read
            </SecondaryButton>
          )
        }
      />

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              category === cat
                ? 'border-[#087DBB] bg-[#087DBB] text-white'
                : 'border-[#DCE7F2] bg-white text-[#64748B] hover:border-[#65B5E8]'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No updates in this category"
          description="You are all caught up."
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item) => {
            const Icon = getIcon(item);
            const isAlert = item.type.includes('delayed') || item.type.includes('missed');
            return (
              <InformationCard
                key={item.id}
                padding="md"
                className={item.unread ? 'border-[#65B5E8]/60 bg-[#E5F2FC]/40' : ''}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                        isAlert
                          ? 'bg-[#E5A33B]/15 text-[#9A6612]'
                          : 'bg-[#E5F2FC] text-[#087DBB]'
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-[#123D70]">{item.title}</p>
                        {item.unread && (
                          <span className="h-2 w-2 rounded-full bg-[#E11D48]" aria-label="Unread" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            markNotificationRead(item.id);
                            if (item.targetPath) navigate(item.targetPath);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#087DBB] hover:text-[#123D70] cursor-pointer"
                        >
                          <span>Open</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {item.unread && (
                          <button
                            type="button"
                            onClick={() => markNotificationRead(item.id)}
                            className="text-xs font-medium text-[#64748B] hover:text-[#17324D] cursor-pointer"
                          >
                            Mark read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-[#64748B]">
                    {item.time}
                  </span>
                </div>
              </InformationCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
