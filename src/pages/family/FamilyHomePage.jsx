import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Heart,
  Info,
  MapPin,
  MessageSquare,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import elderlyPortrait from '../../assets/elderly-portrait.jpg';
import {
  InformationCard,
  ProfileAvatar,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';

/**
 * Client & Family Home Dashboard (/family/home)
 */
export function FamilyHomePage() {
  const navigate = useNavigate();
  const { nextVisit, careStatusFeed } = useFamilyDashboard();
  const latestCareStatus = careStatusFeed[0];

  const quickActions = [
    {
      id: 'schedule',
      label: 'View Schedule',
      icon: Calendar,
      to: '/family/visits',
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      to: '/family/messages',
    },
    {
      id: 'records',
      label: 'Care Records',
      icon: FileText,
      to: '/family/care-records',
    },
    {
      id: 'insights',
      label: 'Health Insights',
      icon: BarChart3,
      to: '/family/care?tab=insights',
    },
  ];

  return (
    <div className="space-y-4">
      {/* 1. Welcome Banner */}
      <section className="relative overflow-hidden rounded-[22px] border border-[#B2D7F3] bg-[#C5E3F8] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <div className="flex items-center justify-between gap-3.5">
          <div className="min-w-0 flex-1 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold tracking-wider text-[#087DBB] uppercase">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              <span>Upcoming Visit</span>
            </span>

            <div>
              <h1 className="text-2xl leading-tight font-bold tracking-tight text-[#123D70]">
                Hello, John!
              </h1>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[#17324D] sm:text-sm">
                Your next visit is today at 2:00 PM.
              </p>
            </div>

            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => navigate(`/family/visits/${nextVisit.id}`)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#123D70] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0D2E57] active:scale-95 cursor-pointer"
              >
                <span>View Visit Details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="h-[138px] w-[106px] shrink-0 overflow-hidden rounded-[16px] bg-[#E5F2FC] ring-2 ring-white/80">
            <img
              src={elderlyPortrait}
              alt="Portrait of an elderly man smiling"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* 2. Next Visit Card */}
      <section>
        <SectionHeader
          title="Next Visit"
          icon={Calendar}
          actionLabel="Full Details"
          actionTo={`/family/visit/${nextVisit.id}`}
        />
        <InformationCard padding="md">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#123D70]">
                {nextVisit.caregiverName}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#17324D]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                  {nextVisit.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                  {nextVisit.time}
                </span>
              </div>
              <p className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                <MapPin className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                <span>{nextVisit.location}</span>
              </p>
            </div>
            <StatusBadge
              status={
                nextVisit.status === 'in_progress' ? 'active' : nextVisit.status
              }
              label={
                nextVisit.status === 'completed'
                  ? 'Completed'
                  : nextVisit.status === 'in_progress'
                    ? 'In Progress'
                    : 'Upcoming'
              }
              showDot
            />
          </div>

          <div className="mt-3.5 border-t border-[#E2ECF5] pt-3">
            <SecondaryButton
              fullWidth
              size="sm"
              variant="soft"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => navigate(`/family/visit/${nextVisit.id}`)}
            >
              View Full Visit Details
            </SecondaryButton>
          </div>
        </InformationCard>
      </section>

      {/* 3. Care Status */}
      <section>
        <SectionHeader
          title="Care Status"
          icon={Heart}
          actionLabel="View All"
          actionTo="/family/care"
        />
        {latestCareStatus && (
          <InformationCard padding="md">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#249B72]/15 text-[#249B72]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#17324D]">
                    {latestCareStatus.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                    {latestCareStatus.description}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-medium text-[#64748B]">
                {latestCareStatus.timestamp}
              </span>
            </div>
          </InformationCard>
        )}
      </section>

      {/* 4. Caregiver Information */}
      <section>
        <SectionHeader title="Caregiver Information" icon={Users} />
        <InformationCard padding="md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ProfileAvatar
                src={nextVisit.caregiverAvatar}
                name={nextVisit.caregiverName}
                size="lg"
              />
              <div>
                <h3 className="text-base font-bold text-[#123D70]">
                  {nextVisit.caregiverName}
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  {nextVisit.caregiverTitle}
                </p>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  <Star
                    className="h-3.5 w-3.5 fill-[#E5A33B] text-[#E5A33B]"
                    aria-hidden="true"
                  />
                  <span className="font-bold text-[#17324D]">
                    {nextVisit.caregiverRating.toFixed(1)}
                  </span>
                  <span className="text-[#64748B]">
                    ({nextVisit.caregiverReviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            <SecondaryButton
              size="sm"
              variant="soft"
              icon={MessageSquare}
              onClick={() => navigate('/family/messages')}
              className="rounded-full text-xs"
            >
              Message
            </SecondaryButton>
          </div>
        </InformationCard>
      </section>

      {/* 5. Quick Actions (2-column grid) */}
      <section>
        <SectionHeader title="Quick Actions" icon={Zap} />
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => navigate(action.to)}
                className="flex flex-col items-center justify-center gap-2 rounded-[18px] border border-[#D7E9F8] bg-[#E5F2FC]/80 px-3 py-4 text-center transition-all duration-150 hover:border-[#65B5E8] hover:bg-[#D8ECFB] active:scale-[0.98] cursor-pointer"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 text-[#123D70]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-[#17324D]">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Stay Informed Information Card */}
      <button
        type="button"
        onClick={() => navigate('/family/notifications')}
        className="w-full text-left cursor-pointer"
      >
        <InformationCard
          interactive
          padding="sm"
          className="border-[#CFE2F3] bg-[#E5F2FC]/70"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#087DBB] text-white">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#123D70]">Stay Informed</p>
                <p className="text-xs text-[#64748B]">
                  Get updates, track visits, and view care history.
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-[#123D70]" aria-hidden="true" />
          </div>
        </InformationCard>
      </button>
    </div>
  );
}
