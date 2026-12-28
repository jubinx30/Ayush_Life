import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  MapPin,
  ShieldCheck,
  User,
  Wallet,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  ConfirmationModal,
  InformationCard,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { ReportIncidentModal } from '../../components/caregiver/CaregiverModals';
import {
  CREDENTIAL_REMINDER,
  WEEKLY_EARNINGS,
} from '../../data/mockData';
import {
  downloadTimesheetCSV,
  formatINR,
  useCaregiverDashboard,
} from '../../hooks/useCaregiverDashboard';

/**
 * Caregiver Home Dashboard (/caregiver/home)
 */
export function CaregiverHomePage() {
  const navigate = useNavigate();
  const {
    visits,
    clockedIn,
    clockedInAt,
    feedback,
    clockIn,
    clockOut,
    submitIncident,
    showToast,
  } = useCaregiverDashboard();

  const [clockOutModalOpen, setClockOutModalOpen] = useState(false);
  const [incidentModalOpen, setIncidentModalOpen] = useState(false);

  const handleClockClick = () => {
    if (clockedIn) {
      setClockOutModalOpen(true);
    } else {
      clockIn();
    }
  };

  const handleExportTimesheet = () => {
    downloadTimesheetCSV();
    showToast('Timesheet CSV downloaded.');
  };

  const quickActions = [
    {
      id: 'clock',
      label: clockedIn ? 'Clock Out' : 'Clock In / Out',
      sublabel: clockedIn ? `In since ${clockedInAt}` : null,
      icon: Clock,
      active: clockedIn,
      onClick: handleClockClick,
    },
    {
      id: 'incident',
      label: 'Report Incident',
      icon: AlertTriangle,
      onClick: () => navigate('/caregiver/incidents/new'),
    },
    {
      id: 'client-care',
      label: 'Client Care',
      icon: User,
      onClick: () => navigate('/caregiver/clients'),
    },
    {
      id: 'shift-offers',
      label: 'Shift Offers',
      icon: CalendarPlus,
      onClick: () => navigate('/caregiver/shifts'),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Feedback Toast */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-[14px] border border-[#249B72]/30 bg-[#249B72]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1A7A59]"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {/* 1. Welcome Banner */}
      <section className="relative overflow-hidden rounded-[22px] border border-[#CBE3F7] bg-gradient-to-br from-[#E5F2FC] via-[#D8ECFB] to-[#C2E2F8] p-5 shadow-[var(--shadow-card)]">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="max-w-[68%] space-y-2">
            <h1 className="text-2xl leading-tight font-bold tracking-tight text-[#123D70]">
              Good morning,
              <br />
              Sarah!
            </h1>
            <p className="text-sm font-medium text-[#17324D]">
              You have 2 visits scheduled today.
            </p>
            <div className="pt-1">
              <PrimaryButton
                size="sm"
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/caregiver/schedule')}
                className="rounded-full px-4 py-2 text-xs sm:text-sm"
              >
                View Schedule
              </PrimaryButton>
            </div>
          </div>

          {/* Decorative Calendar Graphic */}
          <div className="shrink-0" aria-hidden="true">
            <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white/70 p-3 shadow-xs ring-1 ring-white">
              <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
                <rect x="8" y="14" width="48" height="42" rx="10" fill="#FFFFFF" stroke="#087DBB" strokeWidth="3" />
                <path d="M8 25h48" stroke="#087DBB" strokeWidth="3" />
                <rect x="18" y="8" width="5" height="10" rx="2.5" fill="#123D70" />
                <rect x="41" y="8" width="5" height="10" rx="2.5" fill="#123D70" />
                <circle cx="22" cy="34" r="3" fill="#65B5E8" />
                <circle cx="32" cy="34" r="3" fill="#65B5E8" />
                <circle cx="42" cy="34" r="3" fill="#65B5E8" />
                <circle cx="32" cy="45" r="7" fill="#123D70" />
                <path
                  d="M29 45l2 2 4-4"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Today's Schedule */}
      <section>
        <SectionHeader
          title="Today's Schedule"
          icon={Calendar}
          actionLabel="View All"
          actionTo="/caregiver/schedule"
        />

        <InformationCard padding="md">
          <div className="space-y-4">
            {visits.map((visit, index) => {
              const isCompleted = visit.status === 'completed';
              const isLast = index === visits.length - 1;

              return (
                <div key={visit.id} className="relative flex items-start gap-3">
                  {/* Timeline connector */}
                  <div className="flex flex-col items-center pt-0.5">
                    {isCompleted ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#087DBB] text-white">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="h-6 w-6 rounded-full border-2 border-[#087DBB] bg-white" />
                    )}
                    {!isLast && (
                      <span
                        className="mt-1 h-10 w-0 border-l-2 border-dashed border-[#65B5E8]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Visit details */}
                  <button
                    type="button"
                    onClick={() => navigate(`/caregiver/visit/${visit.id}`)}
                    className="flex flex-1 items-start justify-between gap-2 text-left cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#17324D]">{visit.time}</p>
                      <p className="text-sm font-medium text-[#17324D]">{visit.client}</p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#64748B]">
                        <MapPin className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                        <span>{visit.address}</span>
                      </p>
                    </div>
                    <StatusBadge
                      status={visit.status === 'in_progress' ? 'active' : visit.status}
                      label={
                        isCompleted
                          ? 'Completed'
                          : visit.status === 'in_progress'
                            ? 'In Progress'
                            : 'Upcoming'
                      }
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </InformationCard>
      </section>

      {/* 3. Quick Actions (2-row, 2-column grid) */}
      <section aria-label="Quick Actions">
        <div className="grid grid-cols-2 gap-2.5">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="relative flex flex-col items-center justify-center gap-1.5 rounded-[18px] border border-[#D7E9F8] bg-[#E5F2FC]/85 px-2 py-3.5 text-center transition-all duration-150 hover:border-[#65B5E8] hover:bg-[#D8ECFB] active:scale-[0.97] cursor-pointer"
              >
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#123D70]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E11D48] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                      {item.badge}
                    </span>
                  )}
                  {item.active && (
                    <span
                      className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#249B72] ring-2 ring-white"
                      aria-label="Clocked in"
                    />
                  )}
                </div>
                <span className="text-xs leading-tight font-semibold text-[#17324D]">
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="text-[10px] font-medium text-[#1A7A59]">
                    {item.sublabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Earnings Card */}
      <InformationCard padding="sm" interactive>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E5F2FC] text-[#123D70]">
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Your Pay This Week</p>
              <p className="text-xl font-bold tracking-tight text-[#123D70]">
                {formatINR(WEEKLY_EARNINGS.amount)}
              </p>
            </div>
          </div>

          <SecondaryButton
            size="sm"
            variant="soft"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate('/caregiver/earnings')}
            className="rounded-full text-xs"
          >
            View Details
          </SecondaryButton>
        </div>
      </InformationCard>

      {/* 5. Credential Reminder Card */}
      <button
        type="button"
        onClick={() => navigate('/caregiver/profile/credentials')}
        className="w-full text-left cursor-pointer"
      >
        <InformationCard padding="sm" interactive>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E5F2FC] text-[#123D70]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#17324D]">
                  {CREDENTIAL_REMINDER.title}
                </p>
                <p className="text-xs text-[#64748B]">{CREDENTIAL_REMINDER.message}</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-[#64748B]" aria-hidden="true" />
          </div>
        </InformationCard>
      </button>

      {/* 6. Timesheet Export Card */}
      <button
        type="button"
        onClick={handleExportTimesheet}
        className="w-full text-left cursor-pointer"
      >
        <InformationCard padding="sm" interactive>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E5F2FC] text-[#087DBB]">
                <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#17324D]">Timesheet Export</p>
                <p className="text-xs text-[#64748B]">
                  Export your timesheet for this month.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-[#64748B]" aria-hidden="true" />
          </div>
        </InformationCard>
      </button>

      {/* Interactive Modals */}
      <ConfirmationModal
        isOpen={clockOutModalOpen}
        title="Confirm Clock Out"
        description={`You have been clocked in since ${clockedInAt || 'earlier today'}. Are you sure you want to clock out now?`}
        confirmLabel="Clock Out"
        cancelLabel="Stay Clocked In"
        tone="warning"
        onConfirm={() => {
          clockOut();
          setClockOutModalOpen(false);
        }}
        onCancel={() => setClockOutModalOpen(false)}
      />

      <ReportIncidentModal
        isOpen={incidentModalOpen}
        visits={visits}
        onSubmit={submitIncident}
        onClose={() => setIncidentModalOpen(false)}
      />
    </div>
  );
}
