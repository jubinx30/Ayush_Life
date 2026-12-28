import { Calendar, Check, Clock, MapPin, Timer, X } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Available Shift Offers Screen (/caregiver/shifts)
 */
export function CaregiverShiftOffersPage() {
  const { shiftOffers, respondToShiftOffer } = useCaregiverDashboard();

  return (
    <div className="space-y-4">
      <PageHeader
        title="Shift Offers"
        subtitle="Review and respond to open care shifts"
        backTo="/caregiver/home"
      />

      <div className="space-y-3">
        {shiftOffers.map((shift) => {
          const isAccepted = shift.status === 'accepted';
          const isDeclined = shift.status === 'declined';

          return (
            <InformationCard key={shift.id} padding="md">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#123D70]">{shift.client}</h3>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#087DBB]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{shift.date}</span>
                  </p>
                </div>
                <StatusBadge
                  status={
                    isAccepted ? 'completed' : isDeclined ? 'neutral' : 'upcoming'
                  }
                  label={
                    isAccepted ? 'Accepted' : isDeclined ? 'Declined' : 'Available'
                  }
                  showDot={!isDeclined}
                />
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-[#64748B]">
                <p className="flex items-center gap-1.5 text-[#17324D]">
                  <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                  <span>{shift.time}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                  <span>{shift.location}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Timer className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                  <span>Estimated duration: {shift.duration}</span>
                </p>
              </div>

              <p className="mt-3 rounded-[12px] bg-[#F7FAFD] px-3 py-2 text-xs leading-relaxed text-[#64748B]">
                {shift.details}
              </p>

              {isAccepted ? (
                <div className="mt-3 flex items-center gap-2 rounded-[12px] bg-[#249B72]/10 px-3 py-2 text-xs font-semibold text-[#1A7A59]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Shift confirmed and added to your upcoming schedule.</span>
                </div>
              ) : isDeclined ? (
                <p className="mt-3 text-xs font-medium text-[#64748B]">
                  You declined this shift offer.
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <PrimaryButton
                    size="sm"
                    variant="blue"
                    icon={Check}
                    onClick={() => respondToShiftOffer(shift.id, 'accepted')}
                  >
                    Accept
                  </PrimaryButton>
                  <SecondaryButton
                    size="sm"
                    icon={X}
                    onClick={() => respondToShiftOffer(shift.id, 'declined')}
                  >
                    Decline
                  </SecondaryButton>
                </div>
              )}
            </InformationCard>
          );
        })}
      </div>
    </div>
  );
}
