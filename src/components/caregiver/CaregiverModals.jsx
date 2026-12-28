import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from '../common';

/**
 * Modal for submitting a care or safety incident report.
 */
export function ReportIncidentModal({ isOpen, visits = [], onSubmit, onClose }) {
  const [client, setClient] = useState(visits[1]?.client || visits[0]?.client || 'Robert Smith');
  const [severity, setSeverity] = useState('Low');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!notes.trim()) return;
    onSubmit({ client, severity, notes: notes.trim() });
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123D70]/35 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="incident-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[420px] rounded-[22px] border border-[#E2ECF5] bg-white p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5A33B]/15 text-[#9A6612]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="incident-modal-title" className="text-base font-bold text-[#123D70]">
                Report Incident
              </h3>
              <p className="text-xs text-[#64748B]">Notify the care coordinator team</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close incident modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] hover:text-[#123D70] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label
              htmlFor="incident-client"
              className="block text-xs font-semibold text-[#17324D]"
            >
              Client
            </label>
            <select
              id="incident-client"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              {visits.map((visit) => (
                <option key={visit.id} value={visit.client}>
                  {visit.client}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="incident-severity"
              className="block text-xs font-semibold text-[#17324D]"
            >
              Severity
            </label>
            <select
              id="incident-severity"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              <option value="Low">Low — Observation only</option>
              <option value="Medium">Medium — Needs follow-up</option>
              <option value="High">High — Urgent attention</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="incident-notes"
              className="block text-xs font-semibold text-[#17324D]"
            >
              Details
            </label>
            <textarea
              id="incident-notes"
              rows={3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe what happened..."
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] placeholder:text-[#64748B] focus:border-[#087DBB] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <SecondaryButton size="sm" onClick={onClose}>
            Cancel
          </SecondaryButton>
          <PrimaryButton type="submit" size="sm" variant="blue">
            Submit Report
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}
