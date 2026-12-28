import {
  AlertTriangle,
  CalendarPlus,
  ChevronRight,
  Clock,
  LogOut,
  Pill,
  ShieldCheck,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { InformationCard, PageHeader, SecondaryButton } from '../../components/common';

const MENU_ITEMS = [
  {
    label: 'My Profile',
    description: 'Contact info, qualifications & availability',
    icon: User,
    to: '/caregiver/profile',
  },
  {
    label: 'Attendance (Clock In / Out)',
    description: 'View shift hours & attendance log',
    icon: Clock,
    to: '/caregiver/attendance',
  },
  {
    label: 'Client Care',
    description: 'Assigned clients & care plans',
    icon: Users,
    to: '/caregiver/clients',
  },
  {
    label: 'Medication Reminders',
    description: 'View scheduled reminders for assigned clients',
    icon: Pill,
    to: '/caregiver/reminders',
  },
  {
    label: 'Shift Offers',
    description: 'Browse and accept open shifts',
    icon: CalendarPlus,
    to: '/caregiver/shifts',
  },
  {
    label: 'Report Incident',
    description: 'Log safety or wellbeing concerns',
    icon: AlertTriangle,
    to: '/caregiver/incidents/new',
  },
  {
    label: 'Earnings & Pay History',
    description: 'Weekly pay & timesheet export',
    icon: Wallet,
    to: '/caregiver/earnings',
  },
  {
    label: 'Credentials & Certifications',
    description: 'CPR renewal & verification status',
    icon: ShieldCheck,
    to: '/caregiver/profile/credentials',
  },
];

/**
 * Caregiver More Options Hub (/caregiver/more)
 */
export function CaregiverMorePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <PageHeader
        title="More"
        subtitle="Tools, profile, earnings, and settings"
        backTo="/caregiver/home"
      />

      <div className="space-y-2.5">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className="w-full text-left cursor-pointer"
            >
              <InformationCard interactive padding="sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FC] text-[#087DBB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#17324D]">{item.label}</p>
                      <p className="text-xs text-[#64748B]">{item.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                </div>
              </InformationCard>
            </button>
          );
        })}
      </div>

      <SecondaryButton
        fullWidth
        size="sm"
        icon={LogOut}
        onClick={() => navigate('/')}
      >
        Log Out
      </SecondaryButton>
    </div>
  );
}
