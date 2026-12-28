import { useMemo, useState } from 'react';
import { Calendar, Check, ChevronRight, Clock, MapPin, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  StatusBadge,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';
import { cn } from '../../utils/cn';

const VIEW_TABS = [
  { id: 'today', label: "Today's" },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
];

const STATUS_FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

const WEEK_DAYS = [
  { label: 'Sun', day: 27, date: '2026-12-27' },
  { label: 'Mon', day: 28, date: '2026-12-28' },
  { label: 'Tue', day: 29, date: '2026-12-29' },
  { label: 'Wed', day: 30, date: '2026-12-30' },
  { label: 'Thu', day: 31, date: '2026-12-31' },
  { label: 'Fri', day: 1, date: '2027-01-01' },
  { label: 'Sat', day: 2, date: '2027-01-02' },
];

/**
 * Caregiver Schedule screen (/caregiver/schedule)
 */
export function CaregiverSchedulePage() {
  const navigate = useNavigate();
  const { allVisits } = useCaregiverDashboard();
  const [viewMode, setViewMode] = useState('today');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedDate, setSelectedDate] = useState('2026-12-28');

  const filteredVisits = useMemo(() => {
    return allVisits.filter((visit) => {
      if (viewMode === 'today' && visit.date !== '2026-12-28') return false;
      if (viewMode === 'weekly' && selectedDate && visit.date !== selectedDate) return false;
      if (statusFilter !== 'All' && visit.status.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [allVisits, viewMode, statusFilter, selectedDate]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Schedule"
        subtitle="Dec 2026 · Manage your visits"
        backTo="/caregiver/home"
      />

      {/* View Switcher: Today / Weekly / Monthly */}
      <div className="grid grid-cols-3 gap-1.5 rounded-[16px] border border-[#E2ECF5] bg-white p-1">
        {VIEW_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setViewMode(tab.id)}
            className={cn(
              'rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
              viewMode === tab.id
                ? 'bg-[#123D70] text-white shadow-xs'
                : 'text-[#64748B] hover:bg-[#E5F2FC]/60 hover:text-[#123D70]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Weekly Calendar Strip */}
      {viewMode === 'weekly' && (
        <InformationCard padding="sm">
          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEK_DAYS.map((d) => {
              const hasVisits = allVisits.some((v) => v.date === d.date);
              const isSelected = selectedDate === d.date;
              return (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => setSelectedDate(d.date)}
                  className={cn(
                    'flex flex-col items-center rounded-xl py-2 transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-[#087DBB] text-white'
                      : 'text-[#17324D] hover:bg-[#E5F2FC]'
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
                      hasVisits
                        ? isSelected
                          ? 'bg-white'
                          : 'bg-[#087DBB]'
                        : 'bg-transparent'
                    )}
                  />
                </button>
              );
            })}
          </div>
        </InformationCard>
      )}

      {/* Monthly Calendar Overview */}
      {viewMode === 'monthly' && (
        <InformationCard padding="sm" title="December 2026" subtitle="Tap a day with a blue dot to inspect">
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#64748B] mb-2">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => {
              const dateKey = `2026-12-${String(dayNum).padStart(2, '0')}`;
              const hasVisit = allVisits.some((v) => v.date === dateKey);
              const isToday = dayNum === 28;
              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => {
                    setSelectedDate(dateKey);
                    setViewMode('weekly');
                  }}
                  className={cn(
                    'flex flex-col items-center justify-center rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    isToday
                      ? 'bg-[#123D70] text-white'
                      : hasVisit
                        ? 'bg-[#E5F2FC] text-[#087DBB]'
                        : 'text-[#17324D] hover:bg-[#F1F5F9]'
                  )}
                >
                  <span>{dayNum}</span>
                </button>
              );
            })}
          </div>
        </InformationCard>
      )}

      {/* Status Filter Pills */}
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
          title="No visits match this filter"
          description="Try switching the date range or status filter to view other scheduled visits."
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
                onClick={() => navigate(`/caregiver/visit/${visit.id}`)}
                className="w-full text-left cursor-pointer"
              >
                <InformationCard
                  interactive
                  padding="md"
                  className={cn(
                    'border-l-4',
                    isCompleted
                      ? 'border-l-[#249B72]'
                      : isCancelled
                        ? 'border-l-[#E5A33B] opacity-85'
                        : 'border-l-[#087DBB]'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#087DBB]">
                          {visit.dateLabel}
                        </span>
                        <StatusBadge
                          status={isCancelled ? 'warning' : visit.status}
                          label={
                            isCompleted
                              ? 'Completed'
                              : isCancelled
                                ? 'Cancelled'
                                : 'Upcoming'
                          }
                          showDot
                        />
                      </div>
                      <h3 className="text-base font-bold text-[#17324D]">{visit.client}</h3>
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#17324D]">
                        <Clock className="h-3.5 w-3.5 text-[#087DBB]" aria-hidden="true" />
                        <span>{visit.time}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                        <MapPin className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                        <span>{visit.address}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {isCompleted ? (
                        <Check className="h-5 w-5 text-[#249B72]" aria-hidden="true" />
                      ) : isCancelled ? (
                        <XCircle className="h-5 w-5 text-[#E5A33B]" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
                      )}
                    </div>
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
