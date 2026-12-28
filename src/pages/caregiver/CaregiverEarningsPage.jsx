import { Calendar, Download, Wallet } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { PAYMENT_HISTORY, WEEKLY_EARNINGS } from '../../data/mockData';
import { downloadTimesheetCSV, formatINR } from '../../hooks/useCaregiverDashboard';

/**
 * Caregiver Earnings & Payment History Screen (/caregiver/earnings)
 */
export function CaregiverEarningsPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Earnings"
        subtitle="Weekly pay summary & payment history"
        backTo="/caregiver/home"
      />

      {/* Current Earnings Card */}
      <InformationCard
        padding="lg"
        className="border-[#CBE3F7] bg-gradient-to-br from-[#E5F2FC] to-white"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#64748B]">
              Current Earnings ({WEEKLY_EARNINGS.periodLabel})
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-[#123D70]">
              {formatINR(WEEKLY_EARNINGS.amount)}
            </p>
            <p className="mt-1 text-xs font-medium text-[#087DBB]">
              {WEEKLY_EARNINGS.hoursLogged} hours logged
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#087DBB] shadow-xs">
            <Wallet className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4">
          <SecondaryButton
            size="sm"
            icon={Download}
            onClick={downloadTimesheetCSV}
          >
            Export Timesheet CSV
          </SecondaryButton>
        </div>
      </InformationCard>

      {/* Payment History */}
      <section>
        <SectionHeader title="Payment History" icon={Calendar} />
        <div className="space-y-2.5">
          {PAYMENT_HISTORY.map((payment) => (
            <InformationCard key={payment.id} padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#17324D]">{payment.period}</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">{payment.hours}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-[#123D70]">
                    {formatINR(payment.amount)}
                  </p>
                  <StatusBadge
                    status={payment.status}
                    label={payment.statusLabel}
                    className="mt-1"
                  />
                </div>
              </div>
            </InformationCard>
          ))}
        </div>
      </section>
    </div>
  );
}
