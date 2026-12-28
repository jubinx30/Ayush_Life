import { Clock, Info, Pill } from 'lucide-react';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  StatusBadge,
} from '../../components/common';
import {
  formatReminderTime,
  useMedicationReminders,
} from '../../hooks/useMedicationReminders';

/**
 * Caregiver Medication Reminders Screen (/caregiver/reminders)
 * Read-only list of scheduled reminders for assigned clients.
 */
export function CaregiverRemindersPage() {
  const { reminders } = useMedicationReminders();

  return (
    <div className="space-y-4">
      <PageHeader
        title="Medication Reminders"
        subtitle="Scheduled reminders for your assigned clients"
        backTo="/caregiver/home"
      />

      <div className="flex items-start gap-2.5 rounded-[16px] border border-[#DCE7F2] bg-white p-3.5 text-xs text-[#64748B]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
        <span>
          View-only schedule configured by authorised family members. Reminders trigger while
          the app is open in your browser.
        </span>
      </div>

      {reminders.length === 0 ? (
        <EmptyState
          icon={Pill}
          title="No medication reminders"
          description="No medication reminders have been configured for your assigned clients."
        />
      ) : (
        <div className="space-y-3">
          {reminders.map((rem) => (
            <InformationCard key={rem.id} padding="md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FC] text-[#087DBB]">
                    <Pill className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#087DBB]">
                      {rem.clientName}
                    </p>
                    <h3 className="text-base font-bold text-[#123D70]">
                      {rem.medicationName}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#17324D]">
                      <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                      <span>{formatReminderTime(rem.time)}</span>
                      <span className="text-[#64748B]">
                        ·{' '}
                        {rem.frequency === 'daily'
                          ? 'Daily'
                          : (rem.days || []).join(', ')}
                      </span>
                    </p>
                  </div>
                </div>
                <StatusBadge
                  status={rem.enabled ? 'completed' : 'neutral'}
                  label={rem.enabled ? 'Active' : 'Paused'}
                  showDot
                />
              </div>
            </InformationCard>
          ))}
        </div>
      )}
    </div>
  );
}
