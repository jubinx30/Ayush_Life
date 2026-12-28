import { useState } from 'react';
import {
  Bell,
  Clock,
  Edit3,
  Info,
  Lock,
  Pill,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  ConfirmationModal,
  EmptyState,
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import {
  formatReminderTime,
  useMedicationReminders,
} from '../../hooks/useMedicationReminders';
import { cn } from '../../utils/cn';

const ALL_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Family Medication Reminders Screen (/family/reminders)
 * Allows authorised family administrators to view, add, edit, delete, and toggle reminders.
 */
export function FamilyRemindersPage() {
  const { isAdmin, familyProfile } = useFamilyDashboard();
  const {
    reminders,
    clients,
    permission,
    requestBrowserPermission,
    addReminder,
    updateReminder,
    toggleReminder,
    deleteReminder,
  } = useMedicationReminders();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [clientId, setClientId] = useState('client-2');
  const [medicationName, setMedicationName] = useState('');
  const [time, setTime] = useState('08:00');
  const [frequency, setFrequency] = useState('daily');
  const [days, setDays] = useState(['Mon', 'Wed', 'Fri']);

  const clientReminders = reminders.filter((r) => r.clientId === 'client-2');

  const openAddForm = () => {
    setEditingId(null);
    setClientId('client-2');
    setMedicationName('');
    setTime('08:00');
    setFrequency('daily');
    setDays(['Mon', 'Wed', 'Fri']);
    setFormOpen(true);
  };

  const openEditForm = (rem) => {
    setEditingId(rem.id);
    setClientId(rem.clientId);
    setMedicationName(rem.medicationName);
    setTime(rem.time);
    setFrequency(rem.frequency);
    setDays(rem.days || ['Mon', 'Wed', 'Fri']);
    setFormOpen(true);
  };

  const toggleDay = (day) => {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!medicationName.trim()) return;
    if (frequency === 'selected' && days.length === 0) return;

    if (editingId) {
      updateReminder(editingId, {
        clientId,
        medicationName: medicationName.trim(),
        time,
        frequency,
        days,
      });
    } else {
      addReminder({
        clientId,
        medicationName: medicationName.trim(),
        time,
        frequency,
        days,
      });
    }
    setFormOpen(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Medication Reminders"
        subtitle={`Scheduled reminders for ${familyProfile.clientName}`}
        backTo="/family/home"
        action={
          isAdmin && (
            <PrimaryButton size="sm" variant="blue" icon={Plus} onClick={openAddForm}>
              Add
            </PrimaryButton>
          )
        }
      />

      {!isAdmin && (
        <div className="flex items-start gap-2.5 rounded-[16px] border border-[#E5A33B]/40 bg-[#E5A33B]/10 p-3.5 text-xs text-[#9A6612]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            You are viewing with <strong>View-Only</strong> access. Only Primary Family
            Administrators can add, edit, or toggle reminders.
          </span>
        </div>
      )}

      {/* Browser Notification Permission Banner */}
      <InformationCard padding="sm" className="border-[#CFE2F3] bg-[#E5F2FC]/55">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <div className="text-xs">
              <p className="font-bold text-[#123D70]">
                {permission === 'granted'
                  ? 'Browser alerts enabled'
                  : 'Browser notifications'}
              </p>
              <p className="text-[#64748B]">
                Reminders notify in-app while the browser is open.
              </p>
            </div>
          </div>
          {permission === 'default' && (
            <SecondaryButton size="sm" onClick={requestBrowserPermission}>
              Enable
            </SecondaryButton>
          )}
        </div>
      </InformationCard>

      {clientReminders.length === 0 ? (
        <EmptyState
          icon={Pill}
          title="No reminders scheduled"
          description="Add a simple medication reminder to receive timely in-app alerts."
          action={
            isAdmin && (
              <PrimaryButton size="sm" icon={Plus} onClick={openAddForm}>
                Add Reminder
              </PrimaryButton>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {clientReminders.map((rem) => (
            <InformationCard key={rem.id} padding="md">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FC] text-[#087DBB]">
                    <Pill className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#123D70]">
                      {rem.medicationName}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#17324D]">
                      <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                      <span>{formatReminderTime(rem.time)}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {rem.frequency === 'daily'
                        ? 'Repeats Daily'
                        : `Days: ${(rem.days || []).join(', ')}`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <StatusBadge
                    status={rem.enabled ? 'completed' : 'neutral'}
                    label={rem.enabled ? 'Active' : 'Paused'}
                    showDot
                  />
                  {isAdmin && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rem.enabled}
                      aria-label={`Toggle ${rem.medicationName} reminder`}
                      onClick={() => toggleReminder(rem.id)}
                      className={cn(
                        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer',
                        rem.enabled ? 'bg-[#087DBB]' : 'bg-[#CBD5E1]'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                          rem.enabled ? 'translate-x-6' : 'translate-x-1'
                        )}
                      />
                    </button>
                  )}
                </div>
              </div>

              {isAdmin && (
                <div className="mt-3 flex justify-end gap-2 border-t border-[#E2ECF5] pt-2.5">
                  <SecondaryButton
                    size="sm"
                    variant="ghost"
                    icon={Edit3}
                    onClick={() => openEditForm(rem)}
                  >
                    Edit
                  </SecondaryButton>
                  <SecondaryButton
                    size="sm"
                    variant="ghost"
                    icon={Trash2}
                    onClick={() => setDeleteTarget(rem)}
                  >
                    Delete
                  </SecondaryButton>
                </div>
              )}
            </InformationCard>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 text-[11px] text-[#64748B]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087DBB]" aria-hidden="true" />
        <span>
          Reminders are stored locally and trigger only while the One Step Ahead Homecare web app is open.
        </span>
      </div>

      {/* Add / Edit Reminder Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123D70]/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="med-form-title"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-[370px] rounded-[22px] border border-[#E2ECF5] bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E2ECF5] pb-3">
              <h3 id="med-form-title" className="text-base font-bold text-[#123D70]">
                {editingId ? 'Edit Reminder' : 'Add Medication Reminder'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close reminder form"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="rem-client" className="block text-xs font-semibold text-[#17324D]">
                  Client
                </label>
                <select
                  id="rem-client"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D]"
                >
                  {clients
                    .filter((c) => c.id === 'client-2')
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label htmlFor="rem-med-name" className="block text-xs font-semibold text-[#17324D]">
                  Medication Name
                </label>
                <input
                  id="rem-med-name"
                  type="text"
                  required
                  value={medicationName}
                  onChange={(e) => setMedicationName(e.target.value)}
                  placeholder="e.g., Metformin"
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rem-time" className="block text-xs font-semibold text-[#17324D]">
                  Reminder Time
                </label>
                <input
                  id="rem-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#17324D]">
                  Repeat Frequency
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFrequency('daily')}
                    className={cn(
                      'rounded-xl border py-2 text-xs font-semibold cursor-pointer',
                      frequency === 'daily'
                        ? 'border-[#087DBB] bg-[#087DBB] text-white'
                        : 'border-[#DCE7F2] bg-[#F7FAFD] text-[#17324D]'
                    )}
                  >
                    Daily
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('selected')}
                    className={cn(
                      'rounded-xl border py-2 text-xs font-semibold cursor-pointer',
                      frequency === 'selected'
                        ? 'border-[#087DBB] bg-[#087DBB] text-white'
                        : 'border-[#DCE7F2] bg-[#F7FAFD] text-[#17324D]'
                    )}
                  >
                    Selected Days
                  </button>
                </div>
              </div>

              {frequency === 'selected' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ALL_DAYS.map((day) => {
                    const active = days.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={cn(
                          'rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer',
                          active
                            ? 'border-[#087DBB] bg-[#E5F2FC] text-[#123D70]'
                            : 'border-[#DCE7F2] bg-white text-[#64748B]'
                        )}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <SecondaryButton size="sm" onClick={() => setFormOpen(false)}>
                Cancel
              </SecondaryButton>
              <PrimaryButton type="submit" size="sm" variant="blue">
                {editingId ? 'Save Changes' : 'Add Reminder'}
              </PrimaryButton>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Reminder"
        description={
          deleteTarget
            ? `Remove the ${deleteTarget.medicationName} (${formatReminderTime(deleteTarget.time)}) reminder?`
            : ''
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        tone="warning"
        onConfirm={() => {
          deleteReminder(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
