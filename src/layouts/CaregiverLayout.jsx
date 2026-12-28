import { useState } from 'react';
import { Calendar, Home, MessageSquare, MoreHorizontal } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  AppHeader,
  BottomNavigation,
  NotificationPanel,
} from '../components/common';
import { CAREGIVER_NAV_ITEMS } from '../data/mockData';
import { useAppState } from '../hooks/useAppState';
import { useMedicationReminders } from '../hooks/useMedicationReminders';

const CAREGIVER_ICONS = {
  home: Home,
  schedule: Calendar,
  messages: MessageSquare,
  more: MoreHorizontal,
};

function getCaregiverHeaderTitle(pathname) {
  if (pathname === '/caregiver/home' || pathname === '/caregiver') return null;
  if (pathname.startsWith('/caregiver/schedule')) return 'Schedule';
  if (pathname.startsWith('/caregiver/messages')) return 'Messages';
  if (pathname.startsWith('/caregiver/more')) return 'More';
  if (pathname.startsWith('/caregiver/attendance')) return 'Attendance';
  if (pathname.includes('/care-plan')) return 'Care Plan';
  if (pathname.startsWith('/caregiver/clients')) return 'Client Care';
  if (pathname.startsWith('/caregiver/reminders')) return 'Medication Reminders';
  if (pathname.startsWith('/caregiver/shifts')) return 'Shift Offers';
  if (pathname.startsWith('/caregiver/incidents')) return 'Report Incident';
  if (pathname.startsWith('/caregiver/earnings')) return 'Earnings';
  if (pathname.startsWith('/caregiver/profile/credentials')) return 'Credentials';
  if (pathname.startsWith('/caregiver/profile')) return 'Caregiver Profile';
  if (pathname.includes('/report')) return 'Visit Care Report';
  if (pathname.startsWith('/caregiver/visit')) return 'Visit Details';
  return 'Caregiver';
}

/**
 * Centered iOS-style mobile layout shell for Caregiver routes (/caregiver/*).
 */
export function CaregiverLayout() {
  const location = useLocation();
  const headerTitle = getCaregiverHeaderTitle(location.pathname);
  const { activeProfile, notifications, unreadCount, markAllNotificationsRead } =
    useAppState('caregiver');
  useMedicationReminders();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = CAREGIVER_NAV_ITEMS.map((item) => ({
    ...item,
    end: item.to === '/caregiver/home',
    icon: CAREGIVER_ICONS[item.id] || Home,
  }));

  return (
    <div className="min-h-full bg-[#F7FAFD] text-[#17324D]">
      <AppHeader
        profile={activeProfile}
        title={headerTitle}
        backTo="/caregiver/home"
        unreadCount={unreadCount}
        onNotificationClick={() => setNotifOpen(true)}
        onProfileClick={() => setProfileOpen((prev) => !prev)}
        profileMenuOpen={profileOpen}
        onCloseProfileMenu={() => setProfileOpen(false)}
        credentialsPath="/caregiver/profile/credentials"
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
