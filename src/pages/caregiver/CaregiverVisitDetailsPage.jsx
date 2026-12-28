import { useState } from 'react';
import {
  Calendar,
  ClipboardList,
  Clock,
  FileText,
  LogOut,
  MapPin,
  Phone,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ConfirmationModal,
  EmptyState,
  InformationCard,
  PageHeader,
  PrimaryButton,
  ProfileAvatar,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Caregiver Visit Details Screen (/caregiver/visit/:id)
 */
export function CaregiverVisitDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    allVisits,
    clockedIn,
    clockIn,
    clockOut,
    feedback,
  } = useCaregiverDashboard();
  const [clockOutOpen, setClockOutOpen] = useState(false);

  const visit = allVisits.find((v) => v.id === id);

  if (!visit) {
    return (
      <EmptyState
        title="Visit not found"
        description="This visit could not be located in your schedule."
        action={
          <PrimaryButton onClick={() => navigate('/caregiver/schedule')}>
            Back to Schedule
          </PrimaryButton>
        }
      />
    );
  }

  const handleStartVisit = () => {
    clockIn(visit.id);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Visit Details"
        subtitle={visit.dateLabel}
        backTo="/caregiver/schedule"
        action={
          <StatusBadge
            status={
              visit.status === 'cancelled'
                ? 'warning'
                : visit.status === 'in_progress'
                  ? 'active'
                  : visit.status
            }
            label={
              visit.status === 'active' || visit.status === 'in_progress'
                ? 'In Progress'
                : visit.status.charAt(0).toUpperCase() + visit.status.slice(1)
            }
            showDot
          />
        }
      />

      {feedback && (
        <div className="rounded-[14px] border border-[#249B72]/30 bg-[#249B72]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1A7A59]">
          {feedback}
        </div>
      )}

      {/* Client Overview Card */}
      <InformationCard padding="lg">
        <div className="flex items-center gap-3.5">
          <ProfileAvatar name={visit.client} size="lg" />
          <div>
            <h2 className="text-lg font-bold text-[#123D70]">{visit.client}</h2>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#087DBB]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{visit.time}</span>
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-[#E2ECF5] pt-4 text-sm">
          <div className="flex items-start gap-2.5 text-[#17324D]">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <span>{visit.dateLabel} · {visit.time}</span>
          </div>
          <div className="flex items-start gap-2.5 text-[#17324D]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <span>{visit.address}</span>
          </div>
          <div className="flex items-start gap-2.5 text-[#17324D]">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <span>{visit.phone}</span>
          </div>
        </div>
      </InformationCard>

      {/* Assigned Care Plan & Special Instructions */}
      <InformationCard
        title="Assigned Care Plan"
        action={
          <ClipboardList className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />
        }
      >
        <p className="text-sm leading-relaxed text-[#64748B]">{visit.carePlanSummary}</p>
      </InformationCard>

      <InformationCard
        title="Special Instructions"
        action={
          <ShieldAlert className="h-5 w-5 text-[#E5A33B]" aria-hidden="true" />
        }
      >
        <p className="text-sm leading-relaxed text-[#17324D]">{visit.specialInstructions}</p>
      </InformationCard>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <PrimaryButton
          size="sm"
          icon={Play}
          disabled={visit.status === 'completed' || visit.status === 'cancelled'}
          onClick={handleStartVisit}
        >
          Start Visit
        </PrimaryButton>
        <SecondaryButton
          size="sm"
          icon={LogOut}
          disabled={!clockedIn}
          onClick={() => setClockOutOpen(true)}
        >
          Clock Out
        </SecondaryButton>
        <SecondaryButton
          size="sm"
          variant="soft"
          icon={ClipboardList}
          onClick={() => navigate(`/caregiver/clients/${visit.clientId}/care-plan`)}
        >
          View Care Plan
        </SecondaryButton>
        <PrimaryButton
          size="sm"
          variant="blue"
          icon={FileText}
          onClick={() => navigate(`/caregiver/visit/${visit.id}/report`)}
        >
          Submit Visit Report
        </PrimaryButton>
      </div>

      <ConfirmationModal
        isOpen={clockOutOpen}
        title="Confirm Clock Out"
        description="Are you sure you want to clock out from your current shift?"
        confirmLabel="Clock Out"
        cancelLabel="Cancel"
        tone="warning"
        onConfirm={() => {
          clockOut(visit.id);
          setClockOutOpen(false);
        }}
        onCancel={() => setClockOutOpen(false)}
      />
    </div>
  );
}
