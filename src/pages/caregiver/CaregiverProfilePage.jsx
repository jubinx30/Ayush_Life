import { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Clock,
  Edit3,
  LogOut,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  InformationCard,
  PageHeader,
  PrimaryButton,
  ProfileAvatar,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Editable Caregiver Profile Screen (/caregiver/profile)
 */
export function CaregiverProfilePage() {
  const navigate = useNavigate();
  const { profile, updateProfile, feedback } = useCaregiverDashboard();
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    phone: profile.phone,
    email: profile.email,
    address: profile.address,
    serviceArea: profile.serviceArea,
    availability: profile.availability,
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Caregiver Profile"
        subtitle={`Employee ID: ${profile.id}`}
        backTo="/caregiver/home"
        action={
          !editing && (
            <SecondaryButton
              size="sm"
              icon={Edit3}
              onClick={() => setEditing(true)}
            >
              Edit
            </SecondaryButton>
          )
        }
      />

      {feedback && (
        <div className="flex items-center gap-2 rounded-[14px] border border-[#249B72]/30 bg-[#249B72]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1A7A59]">
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Header Card */}
      <InformationCard padding="lg">
        <div className="flex items-center gap-4">
          <ProfileAvatar
            src={profile.avatarUrl}
            name={profile.name}
            initials={profile.initials}
            size="xl"
          />
          <div>
            <h2 className="text-lg font-bold text-[#123D70]">{profile.name}</h2>
            <p className="text-sm text-[#64748B]">{profile.title}</p>
            <div className="mt-1.5">
              <StatusBadge status="completed" label="Active Caregiver" showDot />
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-[#E2ECF5] pt-3.5">
          <SecondaryButton
            fullWidth
            size="sm"
            icon={LogOut}
            onClick={() => navigate('/')}
          >
            Log Out
          </SecondaryButton>
        </div>
      </InformationCard>

      {/* Contact & Service Details */}
      {editing ? (
        <form onSubmit={handleSave} className="space-y-4">
          <InformationCard title="Edit Contact & Availability">
            <div className="space-y-3">
              <div>
                <label htmlFor="cg-phone" className="block text-xs font-semibold text-[#17324D]">
                  Phone
                </label>
                <input
                  id="cg-phone"
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cg-email" className="block text-xs font-semibold text-[#17324D]">
                  Email
                </label>
                <input
                  id="cg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cg-address" className="block text-xs font-semibold text-[#17324D]">
                  Address
                </label>
                <input
                  id="cg-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cg-area" className="block text-xs font-semibold text-[#17324D]">
                  Assigned Service Area
                </label>
                <input
                  id="cg-area"
                  type="text"
                  value={form.serviceArea}
                  onChange={(e) => setForm({ ...form, serviceArea: e.target.value })}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cg-availability" className="block text-xs font-semibold text-[#17324D]">
                  Availability
                </label>
                <input
                  id="cg-availability"
                  type="text"
                  value={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.value })}
                  className="mt-1 w-full rounded-[14px] border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-2 text-sm text-[#17324D] focus:border-[#087DBB] focus:outline-none"
                />
              </div>
            </div>
          </InformationCard>

          <div className="grid grid-cols-2 gap-2.5">
            <SecondaryButton type="button" onClick={() => setEditing(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton type="submit" variant="blue">
              Save Changes
            </PrimaryButton>
          </div>
        </form>
      ) : (
        <InformationCard title="Details & Availability">
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#17324D]">{profile.phone}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#17324D]">{profile.email}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#17324D]">{profile.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#64748B]">
                <strong className="text-[#17324D]">Experience:</strong> {profile.experience}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#64748B]">
                <strong className="text-[#17324D]">Service Area:</strong> {profile.serviceArea}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
              <span className="text-[#64748B]">
                <strong className="text-[#17324D]">Availability:</strong> {profile.availability}
              </span>
            </div>
          </div>
        </InformationCard>
      )}

      {/* Qualifications */}
      <InformationCard
        title="Qualifications"
        action={<Award className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <ul className="space-y-2 text-sm text-[#17324D]">
          {profile.qualifications.map((qual, idx) => (
            <li key={idx} className="flex items-center gap-2 rounded-xl bg-[#F7FAFD] px-3 py-2">
              <Check className="h-4 w-4 shrink-0 text-[#249B72]" aria-hidden="true" />
              <span>{qual}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <SecondaryButton
            fullWidth
            size="sm"
            variant="soft"
            icon={ShieldCheck}
            onClick={() => navigate('/caregiver/profile/credentials')}
          >
            View Credentials &amp; Expirations
          </SecondaryButton>
        </div>
      </InformationCard>
    </div>
  );
}
