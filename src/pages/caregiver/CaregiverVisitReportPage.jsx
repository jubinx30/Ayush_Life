import { useState } from 'react';
import { Check, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { DEFAULT_CHECKLIST_TASKS } from '../../data/mockData';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';
import { cn } from '../../utils/cn';

/**
 * Visit Checklist & Daily Care Report Screen (/caregiver/visit/:id/report)
 */
export function CaregiverVisitReportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allVisits, visitReports, saveVisitReport } = useCaregiverDashboard();

  const visit = allVisits.find((v) => v.id === id);
  const existingReport = visitReports[id];

  const [tasks, setTasks] = useState(
    existingReport?.tasks || DEFAULT_CHECKLIST_TASKS
  );
  const [notes, setNotes] = useState(existingReport?.notes || '');
  const [wellbeing, setWellbeing] = useState(
    existingReport?.wellbeing || 'Calm, alert, and responsive throughout the visit.'
  );
  const [concerns, setConcerns] = useState(existingReport?.concerns || '');
  const [submitted, setSubmitted] = useState(false);

  const completedCount = tasks.filter((t) => t.completed).length;

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveVisitReport(id, { tasks, notes, wellbeing, concerns });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="space-y-4 py-4">
        <InformationCard padding="lg" className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#249B72]/15 text-[#249B72]">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#123D70]">Visit Report Submitted</h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Your care checklist ({completedCount}/{tasks.length} tasks) and observations for{' '}
            <span className="font-semibold text-[#17324D]">
              {visit?.client || 'the client'}
            </span>{' '}
            have been saved.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <PrimaryButton onClick={() => navigate('/caregiver/schedule')}>
              Return to Schedule
            </PrimaryButton>
            <SecondaryButton onClick={() => navigate('/caregiver/home')}>
              Back to Home
            </SecondaryButton>
          </div>
        </InformationCard>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PageHeader
        title="Visit Care Report"
        subtitle={visit ? `${visit.client} · ${visit.time}` : 'Daily Care Checklist'}
        backTo={`/caregiver/visit/${id}`}
        action={
          <StatusBadge
            status={completedCount === tasks.length ? 'completed' : 'upcoming'}
            label={`${completedCount}/${tasks.length} Done`}
          />
        }
      />

      {/* Checklist */}
      <InformationCard
        title="Assigned Care Tasks"
        subtitle="Tap each task to mark it completed"
        action={<ClipboardCheck className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-2">
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className={cn(
                'flex w-full items-center gap-3 rounded-[14px] border px-3.5 py-3 text-left transition-colors cursor-pointer',
                task.completed
                  ? 'border-[#249B72]/35 bg-[#249B72]/10 text-[#17324D]'
                  : 'border-[#E2ECF5] bg-[#F7FAFD] text-[#17324D] hover:border-[#65B5E8]'
              )}
            >
              <span
                className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
                  task.completed
                    ? 'border-[#249B72] bg-[#249B72] text-white'
                    : 'border-[#CBD5E1] bg-white'
                )}
              >
                {task.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span className="text-sm font-medium">{task.label}</span>
            </button>
          ))}
        </div>
      </InformationCard>

      {/* Observations & Notes */}
      <InformationCard title="Observations & Notes">
        <div className="space-y-3">
          <div>
            <label htmlFor="wellbeing-input" className="block text-xs font-semibold text-[#17324D]">
              General Wellbeing Observations
            </label>
            <textarea
              id="wellbeing-input"
              rows={2}
              value={wellbeing}
              onChange={(e) => setWellbeing(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="notes-input" className="block text-xs font-semibold text-[#17324D]">
              Care Notes
            </label>
            <textarea
              id="notes-input"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add meal intake, mood, or routine details..."
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] placeholder:text-[#64748B] focus:border-[#087DBB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="concerns-input" className="block text-xs font-semibold text-[#17324D]">
              Concerns or Incidents (Optional)
            </label>
            <textarea
              id="concerns-input"
              rows={2}
              value={concerns}
              onChange={(e) => setConcerns(e.target.value)}
              placeholder="Note any concerns or follow-up needed..."
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] placeholder:text-[#64748B] focus:border-[#087DBB] focus:outline-none"
            />
          </div>
        </div>
      </InformationCard>

      <PrimaryButton type="submit" fullWidth size="lg" variant="blue">
        Submit Report
      </PrimaryButton>
    </form>
  );
}
