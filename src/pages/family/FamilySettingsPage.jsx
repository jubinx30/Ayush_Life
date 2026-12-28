import {
  Accessibility,
  Bell,
  Globe,
  HelpCircle,
  Lock,
  LogOut,
  Type,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  InformationCard,
  PageHeader,
  SecondaryButton,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import { cn } from '../../utils/cn';

/**
 * Family Settings & Accessibility Screen (/family/settings)
 */
export function FamilySettingsPage() {
  const navigate = useNavigate();
  const { settings, updateSettings } = useFamilyDashboard();

  const textSizes = [
    { id: 'standard', label: 'Standard' },
    { id: 'large', label: 'Large' },
    { id: 'xlarge', label: 'Extra Large' },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Settings"
        subtitle="Preferences, accessibility & support"
        backTo="/family/home"
      />

      {/* Notifications */}
      <InformationCard
        title="Notification Preferences"
        action={<Bell className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-2.5 text-sm">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[#17324D]">Visit arrival &amp; completion</span>
            <input
              type="checkbox"
              checked={settings.notifyVisits}
              onChange={(e) => updateSettings({ notifyVisits: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[#17324D]">Delay &amp; schedule alerts</span>
            <input
              type="checkbox"
              checked={settings.notifyDelays}
              onChange={(e) => updateSettings({ notifyDelays: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[#17324D]">Billing &amp; invoice reminders</span>
            <input
              type="checkbox"
              checked={settings.notifyBilling}
              onChange={(e) => updateSettings({ notifyBilling: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
        </div>
      </InformationCard>

      {/* Text Size & Accessibility */}
      <InformationCard
        title="Text Size & Accessibility"
        action={<Type className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {textSizes.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() => updateSettings({ textSize: size.id })}
                className={cn(
                  'rounded-xl border py-2 text-xs font-semibold transition-colors cursor-pointer',
                  settings.textSize === size.id
                    ? 'border-[#087DBB] bg-[#087DBB] text-white'
                    : 'border-[#DCE7F2] bg-[#F7FAFD] text-[#17324D]'
                )}
              >
                {size.label}
              </button>
            ))}
          </div>

          <label className="flex items-center justify-between pt-1 text-sm cursor-pointer">
            <span className="inline-flex items-center gap-2 text-[#17324D]">
              <Accessibility className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
              High contrast labels
            </span>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(e) => updateSettings({ highContrast: e.target.checked })}
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
        </div>
      </InformationCard>

      {/* Language & Privacy */}
      <InformationCard
        title="Language & Privacy"
        action={<Globe className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#17324D]">Language</span>
            <select
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value })}
              aria-label="Language preference"
              className="rounded-xl border border-[#DCE7F2] bg-[#F7FAFD] px-3 py-1.5 text-xs font-semibold text-[#17324D]"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Kannada">Kannada</option>
            </select>
          </div>
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="inline-flex items-center gap-2 text-[#17324D]">
              <Lock className="h-4 w-4 text-[#087DBB]" aria-hidden="true" />
              Share daily care summaries with authorised family
            </span>
            <input
              type="checkbox"
              checked={settings.shareCareSummaryWithFamily}
              onChange={(e) =>
                updateSettings({ shareCareSummaryWithFamily: e.target.checked })
              }
              className="h-4 w-4 accent-[#087DBB]"
            />
          </label>
        </div>
      </InformationCard>

      {/* Help & Support */}
      <InformationCard
        title="Help & Support"
        action={<HelpCircle className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
      >
        <p className="text-xs leading-relaxed text-[#64748B]">
          Need assistance with visits or billing? Contact Care Office Support at{' '}
          <strong className="text-[#123D70]">+91 80000 11223</strong> or message us directly.
        </p>
      </InformationCard>

      {/* Logout Placeholder */}
      <SecondaryButton
        fullWidth
        size="lg"
        icon={LogOut}
        onClick={() => navigate('/')}
      >
        Log Out (Return to Profile Selection)
      </SecondaryButton>
    </div>
  );
}
