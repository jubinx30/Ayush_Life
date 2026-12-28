import { useState } from 'react';
import { Calendar, Heart, Home, MoreHorizontal } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  AppHeader,
  BottomNavigation,
  NotificationPanel,
} from '../components/common';
import { FAMILY_NAV_ITEMS } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';
import { useFamilyDashboard } from '../hooks/useFamilyDashboard';
import { useMedicationReminders } from '../hooks/useMedicationReminders';
import { cn } from '../utils/cn';

const FAMILY_ICONS = {
  home: Home,
  visits: Calendar,
  care: Heart,
  more: MoreHorizontal,
};

function getFamilyHeaderTitle(pathname) {
  if (pathname === '/family/home' || pathname === '/family') return null;
  if (pathname === '/family/visits') return 'Visits';
  if (pathname.startsWith('/family/visit')) return 'Visit Details';
  if (pathname.startsWith('/family/care-records')) return 'Care Records';
  if (pathname.startsWith('/family/care')) return 'Care';
  if (pathname.startsWith('/family/insights')) return 'Health Insights';
  if (pathname.startsWith('/family/reminders')) return 'Medication Reminders';
  if (pathname.startsWith('/family/messages')) return 'Messages';
  if (pathname.startsWith('/family/notifications')) return 'Stay Informed';
  if (pathname.startsWith('/family/profile')) return 'Family Profile';
  if (pathname.startsWith('/family/payments')) return 'Invoices & Payments';
  if (pathname.startsWith('/family/settings')) return 'Settings';
  if (pathname.startsWith('/family/more')) return 'More';
  return 'Family';
}

/**
 * Centered iOS-style mobile layout shell for Client / Family routes (/family/*).
 */
export function FamilyLayout() {
  const location = useLocation();
  const headerTitle = getFamilyHeaderTitle(location.pathname);
  const { activeProfile, notifications, unreadCount, markAllNotificationsRead } =
    useAppState('family');
  const { settings } = useFamilyDashboard();
  useMedicationReminders();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const textScaleClass =
    settings?.textSize === 'xlarge'
      ? 'text-[18px]'
      : settings?.textSize === 'large'
        ? 'text-[16px]'
        : '';

  const contrastClass = settings?.highContrast ? 'contrast-110' : '';
  const motionClass = settings?.reducedMotion ? '[&_*]:!transition-none [&_*]:!animate-none' : '';

  const navItems = FAMILY_NAV_ITEMS.map((item) => ({
    ...item,
    end: item.to === '/family/home',
    icon: FAMILY_ICONS[item.id] || Home,
  }));

  return (
    <div
      className={cn(
        'min-h-full bg-[#F7FAFD] text-[#17324D]',
        textScaleClass,
        contrastClass,
        motionClass
      )}
    >
      <AppHeader
        profile={activeProfile}
        title={headerTitle}
        backTo="/family/home"
        unreadCount={unreadCount}
        onNotificationClick={() => setNotifOpen(true)}
        onProfileClick={() => setProfileOpen((prev) => !prev)}
        profileMenuOpen={profileOpen}
        onCloseProfileMenu={() => setProfileOpen(false)}
      />

      <main className="px-4 pt-20 pb-24">
        <Outlet />
      </main>

      <BottomNavigation items={navItems} />

      <NotificationPanel
        isOpen={notifOpen}
        notifications={notifications}
        onMarkAllRead={markAllNotificationsRead}
        onClose={() => setNotifOpen(false)}
      />
    </div>
  );
}
