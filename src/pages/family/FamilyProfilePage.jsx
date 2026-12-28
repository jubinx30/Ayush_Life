import { Bell, Mail, Phone, Shield, UserCheck, Users } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  ProfileAvatar,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';

/**
 * Family Profile & Authorised Family Access Management (/family/profile)
 */
export function FamilyProfilePage() {
  const {
    familyProfile,
    familyMembers,
    activeMember,
    isAdmin,
    settings,
    setActiveMember,
    toggleMemberPermission,
    updateSettings,
  } = useFamilyDashboard();

  return (
    <div className="space-y-4">
      <PageHeader
        title="Family Profile"
        subtitle={`Caring for ${familyProfile.clientName} (Age ${familyProfile.clientAge})`}
        backTo="/family/home"
      />

      {/* Active Family Member Card */}
      <InformationCard padding="lg">
        <div className="flex items-center gap-4">
          <ProfileAvatar
            name={activeMember.name}
            initials={activeMember.initials}
            size="xl"
          />
          <div>
            <h2 className="text-lg font-bold text-[#123D70]">{activeMember.name}</h2>
            <p className="text-sm text-[#64748B]">{activeMember.roleLabel}</p>
            <div className="mt-1.5">
              <StatusBadge
                status={isAdmin ? 'completed' : 'upcoming'}
                label={isAdmin ? 'Administrator' : 'View-Only'}
                showDot
              />
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2 border-t border-[#E2ECF5] pt-4 text-sm">
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <Mail className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>{familyProfile.email}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <Phone className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>{familyProfile.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#17324D]">
            <Users className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
            <span>Relationship: {familyProfile.relationship}</span>
          </div>
        </div>
      </InformationCard>

      {/* Notification Preferences */}
      <InformationCard
        title="Notification Preferences"
        action={<Bell className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-3 text-sm">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#17324D]">Visit arrival &amp; completion alerts</span>
            <input
              type="checkbox"
              checked={settings.notifyVisits}
              onChange={(e) => updateSettings({ notifyVisits: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-[#17324D]">Visit delay notifications</span>
            <input
              type="checkbox"
              checked={settings.notifyDelays}
              onChange={(e) => updateSettings({ notifyDelays: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
        </div>
      </InformationCard>

      {/* Family Access Section */}
      <section>
        <SectionHeader title="Family Access" icon={Shield} />
        <div className="space-y-3">
          {familyMembers.map((member) => {
            const isCurrent = member.id === activeMember.id;
            const memberIsAdmin = member.permission === 'admin';
            return (
              <InformationCard key={member.id} padding="md">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <ProfileAvatar
                      name={member.name}
                      initials={member.initials}
                      size="md"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#123D70]">
                        {member.name} {isCurrent && '(Active)'}
                      </p>
                      <p className="text-xs text-[#64748B]">{member.roleLabel}</p>
                    </div>
                  </div>
                  <StatusBadge
                    status={memberIsAdmin ? 'completed' : 'neutral'}
                    label={memberIsAdmin ? 'Admin' : 'View-Only'}
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E2ECF5] pt-3">
                  {!isCurrent && (
                    <SecondaryButton
                      size="sm"
                      variant="soft"
                      icon={UserCheck}
                      onClick={() => setActiveMember(member.id)}
                    >
                      Preview as {member.name.split(' ')[0]}
                    </SecondaryButton>
                  )}
                  {isAdmin && member.id !== 'fam-john' && (
                    <SecondaryButton
                      size="sm"
                      onClick={() => toggleMemberPermission(member.id)}
                    >
                      {memberIsAdmin ? 'Set View-Only' : 'Grant Admin'}
                    </SecondaryButton>
                  )}
                </div>
              </InformationCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
