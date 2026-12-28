import {
  Activity,
  AlertTriangle,
  Clock,
  Heart,
  Phone,
  ShieldCheck,
  Utensils,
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
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Read-Only Client Care Plan Screen (/caregiver/clients/:id/care-plan)
 */
export function CaregiverCarePlanPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clients } = useCaregiverDashboard();

  const client = clients.find((c) => c.id === id);

  if (!client) {
    return (
      <EmptyState
        title="Care plan not found"
        description="The requested client care plan could not be found."
        action={
          <PrimaryButton onClick={() => navigate('/caregiver/clients')}>
            Back to Clients
          </PrimaryButton>
        }
      />
    );
  }

  const { carePlan } = client;

  return (
    <div className="space-y-4">
      <PageHeader
        title="Care Plan"
        subtitle="Read-only medical & daily support guide"
        backTo="/caregiver/clients"
        action={<StatusBadge status="active" label="Read Only" />}
      />

      {/* Client Header Card */}
      <InformationCard padding="md">
        <div className="flex items-center gap-3.5">
          <ProfileAvatar name={client.name} initials={client.initials} size="lg" />
          <div>
            <h2 className="text-lg font-bold text-[#123D70]">
              {client.name}, {client.age}
            </h2>
            <p className="text-xs text-[#64748B]">{client.address}</p>
            <p className="mt-0.5 text-xs font-medium text-[#087DBB]">
              {client.scheduleSummary}
            </p>
          </div>
        </div>
      </InformationCard>

      {/* Daily Routine */}
      <InformationCard
        title="Daily Routine"
        action={<Clock className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <ul className="space-y-2 text-sm text-[#17324D]">
          {carePlan.dailyRoutine.map((step, i) => (
            <li key={i} className="flex items-start gap-2 rounded-xl bg-[#F7FAFD] px-3 py-2">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#087DBB]" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </InformationCard>

      {/* Mobility & Diet */}
      <InformationCard
        title="Mobility Requirements"
        action={<Activity className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-[#64748B]">
          {carePlan.mobilityRequirements}
        </p>
      </InformationCard>

      <InformationCard
        title="Dietary Preferences"
        action={<Utensils className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-[#64748B]">
          {carePlan.dietaryPreferences}
        </p>
      </InformationCard>

      <InformationCard
        title="Personal Care Instructions"
        action={<Heart className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-[#64748B]">
          {carePlan.personalCareInstructions}
        </p>
      </InformationCard>

      <InformationCard
        title="Allergies & Precautions"
        className="border-[#E5A33B]/40 bg-[#E5A33B]/5"
        action={<AlertTriangle className="h-5 w-5 text-[#E5A33B]" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed font-medium text-[#17324D]">
          {carePlan.allergiesAndPrecautions}
        </p>
      </InformationCard>

      <InformationCard
        title="Special Instructions"
        action={<ShieldCheck className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-[#64748B]">
          {carePlan.specialInstructions}
        </p>
      </InformationCard>

      <InformationCard
        title="Emergency Contacts"
        action={<Phone className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-2">
          {client.emergencyContacts.map((contact, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl bg-[#F7FAFD] px-3 py-2 text-sm"
            >
              <span className="font-medium text-[#17324D]">{contact.name}</span>
              <span className="font-semibold text-[#087DBB]">{contact.phone}</span>
            </div>
          ))}
        </div>
      </InformationCard>
    </div>
  );
}
