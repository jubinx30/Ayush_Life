import { useState } from 'react';
import { Calendar, Clock, LogIn, LogOut } from 'lucide-react';
import {
  ConfirmationModal,
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Dedicated Clock-In / Clock-Out Attendance Screen (/caregiver/attendance)
 */
export function CaregiverAttendancePage() {
  const {
    clockedIn,
    clockedInAt,
    clockedOutAt,
    attendanceRecords,
    clockIn,
    clockOut,
    feedback,
  } = useCaregiverDashboard();
  const [confirmClockOut, setConfirmClockOut] = useState(false);
  const [todayDisplay] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Attendance"
        subtitle="Track your daily shift clock-in and clock-out"
        backTo="/caregiver/home"
      />

      {feedback && (
        <div className="rounded-[14px] border border-[#249B72]/30 bg-[#249B72]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1A7A59]">
          {feedback}
        </div>
      )}

      {/* Current Attendance Status Card */}
      <InformationCard padding="lg">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#64748B]">Current Status</p>
            <h2 className="mt-0.5 text-lg font-bold text-[#123D70]">
              {clockedIn ? 'On Shift (Clocked In)' : 'Off Shift (Clocked Out)'}
            </h2>
          </div>
          <StatusBadge
            status={clockedIn ? 'completed' : 'neutral'}
            label={clockedIn ? 'Active' : 'Inactive'}
            showDot
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-[16px] bg-[#F7FAFD] p-3.5 text-xs">
          <div>
            <span className="text-[#64748B]">Date</span>
            <p className="mt-0.5 font-semibold text-[#17324D]">{todayDisplay}</p>
          </div>
          <div>
            <span className="text-[#64748B]">Total Hours (Today)</span>
            <p className="mt-0.5 font-semibold text-[#17324D]">
              {clockedIn ? 'In progress' : clockedOutAt ? '1h 00m' : '0h 00m'}
            </p>
          </div>
          <div>
            <span className="text-[#64748B]">Clock-In Time</span>
            <p className="mt-0.5 font-bold text-[#123D70]">{clockedInAt || '—'}</p>
          </div>
          <div>
            <span className="text-[#64748B]">Clock-Out Time</span>
            <p className="mt-0.5 font-bold text-[#123D70]">{clockedOutAt || '—'}</p>
          </div>
        </div>

        {/* Large Clock In / Clock Out Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <PrimaryButton
            size="lg"
            variant="blue"
            icon={LogIn}
            disabled={clockedIn}
            onClick={clockIn}
          >
            Clock In
          </PrimaryButton>
          <SecondaryButton
            size="lg"
            icon={LogOut}
            disabled={!clockedIn}
            onClick={() => setConfirmClockOut(true)}
          >
            Clock Out
          </SecondaryButton>
        </div>
      </InformationCard>

      {/* Previous Attendance Records */}
      <section>
        <SectionHeader title="Previous Attendance" icon={Calendar} />
        <div className="space-y-2.5">
          {attendanceRecords.map((record) => (
            <InformationCard key={record.id} padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#17324D]">{record.date}</p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                    <span>
                      {record.clockIn} – {record.clockOut}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#123D70]">{record.totalHours}</p>
                  <StatusBadge status="completed" label="Logged" className="mt-1" />
                </div>
              </div>
            </InformationCard>
          ))}
        </div>
      </section>

      <ConfirmationModal
        isOpen={confirmClockOut}
        title="Confirm Clock Out"
        description="Are you sure you want to clock out and log your shift hours?"
        confirmLabel="Clock Out"
        cancelLabel="Cancel"
        tone="warning"
        onConfirm={() => {
          clockOut();
          setConfirmClockOut(false);
        }}
        onCancel={() => setConfirmClockOut(false)}
      />
    </div>
  );
}
