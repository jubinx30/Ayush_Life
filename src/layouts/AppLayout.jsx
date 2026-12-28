import { useState } from 'react';
import { Calendar, Heart, Home, MessageSquare, MoreHorizontal } from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppHeader,
  BottomNavigation,
  ConfirmationModal,
} from '../components/common';
import { CAREGIVER_NAV_ITEMS, FAMILY_NAV_ITEMS } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';

const ICON_MAP = {
  home: Home,
  schedule: Calendar,
  visits: Calendar,
  messages: MessageSquare,
  care: Heart,
  more: MoreHorizontal,
};

/**
 * Shared mobile-first application shell with sticky header and role-aware bottom navigation.
 */
export function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isFamilyRoute = location.pathname.startsWith('/family');
  const isCaregiverRoute = location.pathname.startsWith('/caregiver');
  const activeRole = isFamilyRoute ? 'family' : 'caregiver';

  const { activeProfile, unreadCount, markAllNotificationsRead } = useAppState(activeRole);
  const [notifModalOpen, setNotifModalOpen] = useState(false);

  const rawNavItems = isFamilyRoute
    ? FAMILY_NAV_ITEMS
    : isCaregiverRoute
      ? CAREGIVER_NAV_ITEMS
      : [];

  const navItems = rawNavItems.map((item) => ({
    ...item,
    end: item.to === '/caregiver' || item.to === '/family',
    icon: ICON_MAP[item.id] || Home,
  }));

  const handleProfileClick = () => {
    const targetRoute = activeRole === 'caregiver' ? '/family' : '/caregiver';
    navigate(targetRoute);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFD] text-[#17324D]">
      <AppHeader
        profile={activeProfile}
        unreadCount={unreadCount}
        onNotificationClick={() => setNotifModalOpen(true)}
        onProfileClick={handleProfileClick}
      />

      <main
        className={
          navItems.length > 0
            ? 'mx-auto w-full max-w-3xl px-4 pt-5 pb-24 sm:px-6'
            : 'mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8'
        }
      >
        <Outlet />
      </main>

      <BottomNavigation items={navItems} />

      <ConfirmationModal
        isOpen={notifModalOpen}
        title="Notifications"
        description={
          unreadCount > 0
            ? `You have ${unreadCount} unread care update${unreadCount > 1 ? 's' : ''}. Mark all notifications as read?`
            : 'All notifications are up to date.'
        }
        confirmLabel={unreadCount > 0 ? 'Mark all read' : 'Done'}
        cancelLabel="Close"
        onConfirm={() => {
          markAllNotificationsRead();
          setNotifModalOpen(false);
        }}
        onCancel={() => setNotifModalOpen(false)}
      />
    </div>
  );
}
