import { useState } from 'react';
import { Camera, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

const INCIDENT_CATEGORIES = [
  'Fall',
  'Injury',
  'Sudden change in wellbeing',
  'Medication-related concern',
  'Behavioural concern',
  'Other',
];

/**
 * Incident Reporting Form Screen (/caregiver/incidents/new)
 */
export function CaregiverIncidentPage() {
  const navigate = useNavigate();
  const { clients, incidents, submitIncident, updateIncidentOfficeStatus } =
    useCaregiverDashboard();

  const [client, setClient] = useState(clients[0]?.name || 'Mary Johnson');
  const [category, setCategory] = useState(INCIDENT_CATEGORIES[0]);
  const [severity, setSeverity] = useState('Medium');
  const [dateTime, setDateTime] = useState('2026-12-28T14:00');
  const [description, setDescription] = useState('');
  const [immediateAction, setImmediateAction] = useState('');
  const [escalationStatus, setEscalationStatus] = useState('Notify Care Coordinator');
  const [visibility, setVisibility] = useState('internal');
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submittedIncident, setSubmittedIncident] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    const saved = submitIncident({
      client,
      category,
      severity,
      dateTime,
      description: description.trim(),
      immediateAction: immediateAction.trim(),
      escalationStatus,
      visibility,
      hasPhoto: Boolean(photoPreview),
    });
    setSubmittedIncident(saved);
  };

  if (submittedIncident) {
    return (
      <div className="space-y-4 py-4">
        <InformationCard padding="lg" className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#249B72]/15 text-[#249B72]">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-[#123D70]">Incident Report Submitted</h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Your <span className="font-semibold text-[#17324D]">{submittedIncident.category}</span>{' '}
            report for <span className="font-semibold text-[#17324D]">{submittedIncident.client}</span>{' '}
            has been logged ({submittedIncident.escalationStatus}).
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <PrimaryButton onClick={() => navigate('/caregiver/home')}>
              Back to Home
            </PrimaryButton>
            <SecondaryButton onClick={() => setSubmittedIncident(null)}>
              Submit Another Report
            </SecondaryButton>
          </div>
        </InformationCard>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PageHeader
        title="Report Incident"
        subtitle="Log safety, health, or care concerns"
        backTo="/caregiver/home"
      />

      <InformationCard padding="md">
        <div className="space-y-3.5">
          <div>
            <label htmlFor="inc-client" className="block text-xs font-semibold text-[#17324D]">
              Client
            </label>
            <select
              id="inc-client"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="inc-category" className="block text-xs font-semibold text-[#17324D]">
              Incident Category
            </label>
            <select
              id="inc-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              {INCIDENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="inc-severity" className="block text-xs font-semibold text-[#17324D]">
                Severity
              </label>
              <select
                id="inc-severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="inc-datetime" className="block text-xs font-semibold text-[#17324D]">
                Date &amp; Time
              </label>
              <input
                id="inc-datetime"
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-2.5 py-2 text-xs text-[#17324D] focus:border-[#087DBB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inc-desc" className="block text-xs font-semibold text-[#17324D]">
              Description
            </label>
            <textarea
              id="inc-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what occurred in clear, objective detail..."
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] placeholder:text-[#64748B] focus:border-[#087DBB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="inc-action" className="block text-xs font-semibold text-[#17324D]">
              Immediate Action Taken
            </label>
            <textarea
              id="inc-action"
              rows={2}
              value={immediateAction}
              onChange={(e) => setImmediateAction(e.target.value)}
              placeholder="e.g., Assisted client to chair, checked vitals, contacted family..."
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] placeholder:text-[#64748B] focus:border-[#087DBB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="inc-escalation" className="block text-xs font-semibold text-[#17324D]">
              Escalation Status
            </label>
            <select
              id="inc-escalation"
              value={escalationStatus}
              onChange={(e) => setEscalationStatus(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              <option value="Log Only">Log Only</option>
              <option value="Notify Care Coordinator">Notify Care Coordinator</option>
              <option value="Urgent Escalation">Urgent Escalation (Supervisor + Family)</option>
            </select>
          </div>

          <div>
            <label htmlFor="inc-visibility" className="block text-xs font-semibold text-[#17324D]">
              Family Visibility
            </label>
            <select
              id="inc-visibility"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value)}
              className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2.5 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
            >
              <option value="internal">Internal / Care Office Only (Notes Private)</option>
              <option value="family">Notify Family (Summary Only)</option>
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#17324D]">
              Photo Attachment (Optional)
            </span>
            <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#65B5E8] bg-[#E5F2FC]/40 px-4 py-3 text-xs font-semibold text-[#087DBB] hover:bg-[#E5F2FC]">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>{photoPreview ? 'Change Photo' : 'Attach Photo Preview'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>
            {photoPreview && (
              <div className="mt-2 overflow-hidden rounded-[14px] border border-[#E2ECF5]">
                <img
                  src={photoPreview}
                  alt="Incident attachment preview"
                  className="h-36 w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </InformationCard>

      <PrimaryButton type="submit" fullWidth size="lg" variant="blue">
        Submit Incident Report
      </PrimaryButton>

      {/* Incident History & Office Acknowledgement Placeholder */}
      {incidents.length > 0 && (
        <section className="pt-2">
          <SectionHeader title="Incident History" icon={ShieldAlert} />
          <div className="space-y-3">
            {incidents.map((inc) => (
              <InformationCard key={inc.id} padding="md">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#123D70]">
                      {inc.client} · {inc.category}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {inc.createdAt} · Severity: {inc.severity} · Visibility:{' '}
                      {inc.visibility === 'family' ? 'Family Notified' : 'Internal Only'}
                    </p>
                  </div>
                  <StatusBadge
                    status={
                      inc.officeStatus === 'Resolved'
                        ? 'completed'
                        : inc.officeStatus === 'Acknowledged'
                          ? 'upcoming'
                          : 'warning'
                    }
                    label={inc.officeStatus || 'Reported'}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#17324D]">
                  {inc.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E2ECF5] pt-2.5">
                  <SecondaryButton
                    size="sm"
                    variant="soft"
                    disabled={inc.officeStatus !== 'Reported'}
                    onClick={() => updateIncidentOfficeStatus(inc.id, 'Acknowledged')}
                  >
                    Office: Acknowledge
                  </SecondaryButton>
                  <SecondaryButton
                    size="sm"
                    disabled={inc.officeStatus === 'Resolved'}
                    onClick={() => updateIncidentOfficeStatus(inc.id, 'Resolved')}
                  >
                    Office: Mark Resolved
                  </SecondaryButton>
                </div>
              </InformationCard>
            ))}
          </div>
        </section>
      )}
    </form>
  );
}
