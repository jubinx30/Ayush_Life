import {
  Bell,
  ChevronRight,
  CreditCard,
  FileText,
  LogOut,
  MessageSquare,
  Pill,
  Settings,
  User,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { InformationCard, PageHeader, SecondaryButton } from '../../components/common';

const FAMILY_MENU = [
  {
    label: 'Family Profile & Access',
    description: 'Manage authorised family members & permissions',
    icon: User,
    to: '/family/profile',
  },
  {
    label: 'Care Records',
    description: 'Client profile, care plan, reports & documents',
    icon: FileText,
    to: '/family/care-records',
  },
  {
    label: 'Medication Reminders',
    description: 'Schedule & manage daily medication alerts',
    icon: Pill,
    to: '/family/reminders',
  },
  {
    label: 'Invoices & Payments',
    description: 'View invoices & simulated payment status',
    icon: CreditCard,
    to: '/family/payments',
  },
  {
    label: 'Messages',
    description: 'Chat with Caregiver & Care Office',
    icon: MessageSquare,
    to: '/family/messages',
  },
  {
    label: 'Notifications & Activity',
    description: 'Visit updates, delays & care alerts',
    icon: Bell,
    to: '/family/notifications',
  },
  {
    label: 'Settings & Accessibility',
    description: 'Text size, language, privacy & support',
    icon: Settings,
    to: '/family/settings',
  },
];

/**
 * Family More Options Hub (/family/more)
 */
export function FamilyMorePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <PageHeader
        title="More"
        subtitle="Records, billing, family access & settings"
        backTo="/family/home"
      />

      <div className="space-y-2.5">
        {FAMILY_MENU.map((item) => {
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
