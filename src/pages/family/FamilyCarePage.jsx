import { useState } from 'react';
import {
  Activity,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Heart,
  Info,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  InformationCard,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import { cn } from '../../utils/cn';

const CARE_TABS = [
  { id: 'plan', label: 'Care Plan' },
  { id: 'history', label: 'Care History' },
  { id: 'insights', label: 'Health Insights' },
];

/**
 * Central Family Care Screen (/family/care)
 * Covers Care Plan, Care History, and Health Insights with clear distinction
 * between caregiver observations and verified medical information.
 */
export function FamilyCarePage({ defaultTab = 'plan' }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || defaultTab;
  const [activeTab, setActiveTab] = useState(initialTab);

  const { carePlan, careHistory, healthInsights } = useFamilyDashboard();

  return (
    <div className="space-y-4">
      {/* Section Switcher */}
      <div className="grid grid-cols-3 gap-1.5 rounded-[16px] border border-[#E2ECF5] bg-white p-1">
        {CARE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
              activeTab === tab.id
                ? 'bg-[#123D70] text-white shadow-xs'
                : 'text-[#64748B] hover:bg-[#E5F2FC]/60 hover:text-[#123D70]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CARE PLAN */}
      {activeTab === 'plan' && (
        <div className="space-y-3.5">
          {/* Verified Medical Information Banner */}
          <div className="flex items-start gap-2.5 rounded-[16px] border border-[#65B5E8]/45 bg-[#E5F2FC]/70 p-3.5 text-xs">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#123D70]">Verified Medical Information</p>
              <p className="mt-0.5 leading-relaxed text-[#17324D]">
                {carePlan.verifiedMedicalNote}
              </p>
            </div>
          </div>

          <InformationCard
            title="Daily Routine"
            action={<Clock className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
          >
            <ul className="space-y-2 text-sm text-[#17324D]">
              {carePlan.dailyRoutine.map((item, i) => (
                <li key={i} className="flex items-start gap-2 rounded-xl bg-[#F7FAFD] px-3 py-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#087DBB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </InformationCard>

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
            title="Personal Care Needs"
            action={<Heart className="h-5 w-5 text-[#087DBB]" aria-hidden="true" />}
          >
            <p className="text-sm leading-relaxed text-[#64748B]">
              {carePlan.personalCareNeeds}
            </p>
          </InformationCard>

          <InformationCard title="Special Instructions">
            <p className="text-sm leading-relaxed text-[#64748B]">
              {carePlan.specialInstructions}
            </p>
          </InformationCard>
        </div>
      )}

      {/* TAB 2: CARE HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          {careHistory.map((entry) => (
            <InformationCard key={entry.id} padding="md">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#087DBB]">{entry.date}</span>
                <StatusBadge status="completed" label="Completed" />
              </div>
              <h3 className="mt-1.5 text-base font-bold text-[#123D70]">
                {entry.visitTitle}
              </h3>
              <p className="text-xs text-[#64748B]">Caregiver: {entry.caregiver}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.tasksCompleted.map((task) => (
                  <span
                    key={task}
                    className="inline-flex items-center gap-1 rounded-full bg-[#249B72]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#1A7A59]"
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                    {task}
                  </span>
                ))}
              </div>

              <div className="mt-3 rounded-[12px] bg-[#F7FAFD] p-3 text-xs leading-relaxed text-[#17324D]">
                <span className="font-semibold text-[#087DBB]">Caregiver Observation: </span>
                {entry.observation}
              </div>
            </InformationCard>
          ))}
        </div>
      )}

      {/* TAB 3: HEALTH INSIGHTS */}
      {activeTab === 'insights' && (
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 rounded-[16px] border border-[#DCE7F2] bg-white p-3.5 text-xs text-[#64748B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <span>
              Insights below summarize <strong className="text-[#17324D]">caregiver observations</strong>{' '}
              and visit logs. They are not medical diagnoses or clinical recommendations.
            </span>
          </div>

          {healthInsights.map((item) => (
            <InformationCard key={item.id} padding="md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#E5F2FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#087DBB]">
                    {item.source}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-[#123D70]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.detail}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F7FAFD] px-3 py-1 text-xs font-bold text-[#123D70] ring-1 ring-[#E2ECF5]">
                  {item.value}
                </span>
              </div>
            </InformationCard>
          ))}
        </div>
      )}

      {/* Care Records & Documents Shortcut */}
      <button
        type="button"
        onClick={() => navigate('/family/care-records')}
        className="w-full text-left cursor-pointer"
      >
        <InformationCard interactive padding="sm" className="border-[#CFE2F3] bg-[#E5F2FC]/55">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#087DBB] shadow-xs">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#123D70]">Care Records &amp; Documents</p>
                <p className="text-xs text-[#64748B]">
                  View visit reports, care plan &amp; emergency contacts
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#123D70]" aria-hidden="true" />
          </div>
        </InformationCard>
      </button>
    </div>
  );
}
