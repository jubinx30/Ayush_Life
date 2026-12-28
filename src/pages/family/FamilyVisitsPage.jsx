import { useMemo, useState } from 'react';
import { AlertTriangle, Calendar, ChevronRight, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  ProfileAvatar,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import { cn } from '../../utils/cn';

const STATUS_FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

const CALENDAR_DAYS = [
  { label: 'Sat', day: 26, date: '2026-12-26' },
  { label: 'Sun', day: 27, date: '2026-12-27' },
  { label: 'Mon', day: 28, date: '2026-12-28' },
  { label: 'Tue', day: 29, date: '2026-12-29' },
  { label: 'Wed', day: 30, date: '2026-12-30' },
  { label: 'Thu', day: 31, date: '2026-12-31' },
  { label: 'Fri', day: 1, date: '2027-01-01' },
];

/**
 * Family Visits Screen with Calendar & Status Filters (/family/visits)
 */
export function FamilyVisitsPage() {
  const navigate = useNavigate();
  const { visitsHistory } = useFamilyDashboard();
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredVisits = useMemo(() => {
    return visitsHistory.filter((visit) => {
      if (selectedDate && visit.date !== selectedDate) return false;
      if (statusFilter !== 'All' && visit.status.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [visitsHistory, statusFilter, selectedDate]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Visits"
        subtitle="Track upcoming, completed, and past visits"
        backTo="/family/home"
      />

      {/* Visit Calendar Strip */}
      <InformationCard
        padding="sm"
        title="December 2026"
        action={
          selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="text-xs font-semibold text-[#087DBB] hover:text-[#123D70] cursor-pointer"
            >
              Show All Dates
            </button>
          )
        }
      >
        <div className="grid grid-cols-7 gap-1 text-center">
          {CALENDAR_DAYS.map((d) => {
            const hasVisit = visitsHistory.some((v) => v.date === d.date);
            const isSelected = selectedDate === d.date;
            return (
              <button
                key={d.date}
                type="button"
                onClick={() => setSelectedDate(isSelected ? null : d.date)}
                className={cn(
                  'flex flex-col items-center rounded-xl py-2 transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[#123D70] text-white'
                    : d.date === '2026-12-28'
                      ? 'bg-[#E5F2FC] text-[#123D70]'
                      : 'text-[#17324D] hover:bg-[#F1F5F9]'
                )}
              >
                <span
                  className={cn(
                    'text-[10px] font-medium',
                    isSelected ? 'text-white/80' : 'text-[#64748B]'
                  )}
                >
                  {d.label}
                </span>
                <span className="mt-0.5 text-sm font-bold">{d.day}</span>
                <span
                  className={cn(
                    'mt-1 h-1.5 w-1.5 rounded-full',
                    hasVisit ? (isSelected ? 'bg-white' : 'bg-[#087DBB]') : 'bg-transparent'
                  )}
                />
              </button>
            );
          })}
        </div>
      </InformationCard>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setStatusFilter(filter)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              statusFilter === filter
                ? 'border-[#087DBB] bg-[#087DBB] text-white'
                : 'border-[#DCE7F2] bg-white text-[#64748B] hover:border-[#65B5E8] hover:text-[#123D70]'
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Visits List */}
      {filteredVisits.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No visits for this selection"
          description="Try clearing the date selection or switching the status filter."
        />
      ) : (
        <div className="space-y-3">
          {filteredVisits.map((visit) => {
            const isCompleted = visit.status === 'completed';
            const isCancelled = visit.status === 'cancelled';

            return (
              <button
                key={visit.id}
                type="button"
                onClick={() => navigate(`/family/visits/${visit.id}`)}
                className="w-full text-left cursor-pointer"
              >
                <InformationCard interactive padding="md">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <ProfileAvatar
                        src={visit.caregiverAvatar}
                        name={visit.caregiverName}
                        size="md"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#087DBB]">
                            {visit.dateLabel}
                          </span>
                          <StatusBadge
                            status={
                              isCancelled
                                ? 'warning'
                                : visit.status === 'in_progress'
                                  ? 'active'
                                  : visit.status
                            }
                            label={
                              isCompleted
                                ? 'Completed'
                                : isCancelled
                                  ? 'Cancelled'
                                  : visit.status === 'in_progress'
                                    ? 'In Progress'
                                    : 'Upcoming'
                            }
                            showDot
                          />
                        </div>
                        <h3 className="text-base font-bold text-[#123D70]">
                          {visit.caregiverName}
                        </h3>
                        <p className="flex items-center gap-1.5 text-sm text-[#17324D]">
                          <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                          <span>{visit.time}</span>
                        </p>
                        <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{visit.location}</span>
                        </p>
                        {visit.isDelayed && (
                          <p className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#E5A33B]/15 px-2 py-0.5 text-[11px] font-semibold text-[#9A6612]">
                            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                            <span>Delay Notice</span>
                          </p>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#64748B]" aria-hidden="true" />
                  </div>
                </InformationCard>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
