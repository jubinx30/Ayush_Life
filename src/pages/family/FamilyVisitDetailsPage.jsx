import {
  AlertTriangle,
  Calendar,
  Clock,
  LogIn,
  LogOut,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  PrimaryButton,
  ProfileAvatar,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';

/**
 * Family Visit Details Screen (/family/visits/:id)
 */
export function FamilyVisitDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { visitsHistory } = useFamilyDashboard();

  const visit = visitsHistory.find((v) => v.id === id);

  if (!visit) {
    return (
      <EmptyState
        title="Visit not found"
        description="We couldn't find details for this care visit."
        action={
          <PrimaryButton onClick={() => navigate('/family/visits')}>
            View All Visits
          </PrimaryButton>
        }
      />
    );
  }

  const isCompleted = visit.status === 'completed';
  const isCancelled = visit.status === 'cancelled';

  return (
    <div className="space-y-4">
      <PageHeader
        title="Visit Details"
        subtitle={visit.dateLabel}
        backTo="/family/visits"
        action={
          <StatusBadge
            status={
              isCancelled
                ? 'warning'
                : visit.status === 'in_progress'
                  ? 'active'
                  : visit.status
            }
            label={
              isCompleted
                ? 'Completed'
                : isCancelled
                  ? 'Cancelled'
                  : visit.status === 'in_progress'
                    ? 'In Progress'
                    : 'Upcoming'
            }
            showDot
          />
        }
      />

      {/* Delay Notification Banner */}
      {visit.isDelayed && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[18px] border border-[#E5A33B]/45 bg-[#E5A33B]/15 p-4 text-[#9A6612]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold">Visit Delay Notice</p>
            <p className="mt-0.5 text-xs leading-relaxed">
              {visit.delayReason || 'Your caregiver is running slightly behind schedule.'}
            </p>
          </div>
        </div>
      )}

      {/* Caregiver & Visit Info */}
      <InformationCard padding="lg">
        <div className="flex items-center gap-3.5">
          <ProfileAvatar
            src={visit.caregiverAvatar}
            name={visit.caregiverName}
            size="lg"
          />
          <div>
            <p className="text-xs font-semibold text-[#087DBB]">Assigned Caregiver</p>
            <h2 className="text-lg font-bold text-[#123D70]">{visit.caregiverName}</h2>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-[#E2ECF5] pt-4 text-sm">
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <Calendar className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>{visit.dateLabel}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <Clock className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>Scheduled: {visit.time}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <MapPin className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>{visit.location}</span>
          </div>
        </div>

        {/* Actual Arrival & Departure Timestamps */}
        {(visit.actualArrival || visit.actualDeparture) && (
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-[16px] bg-[#F7FAFD] p-3.5 text-xs">
            <div className="flex items-start gap-2">
              <LogIn className="mt-0.5 h-4 w-4 text-[#249B72]" aria-hidden="true" />
              <div>
                <span className="text-[#64748B]">Actual Arrival</span>
                <p className="mt-0.5 font-bold text-[#17324D]">
                  {visit.actualArrival || 'Pending'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <LogOut className="mt-0.5 h-4 w-4 text-[#087DBB]" aria-hidden="true" />
              <div>
                <span className="text-[#64748B]">Actual Departure</span>
                <p className="mt-0.5 font-bold text-[#17324D]">
                  {visit.actualDeparture || 'Pending'}
                  {visit.visitDuration ? ` (${visit.visitDuration})` : ''}
                </p>
              </div>
            </div>
          </div>
        )}
      </InformationCard>

      {/* Care Summary */}
      {visit.summary && (
        <InformationCard title="Care Summary">
          <p className="text-sm leading-relaxed text-[#64748B]">{visit.summary}</p>
        </InformationCard>
      )}

      <PrimaryButton
        fullWidth
        size="lg"
        variant="blue"
        icon={MessageSquare}
        onClick={() => navigate('/family/messages')}
      >
        Message {visit.caregiverName}
      </PrimaryButton>
    </div>
  );
}
