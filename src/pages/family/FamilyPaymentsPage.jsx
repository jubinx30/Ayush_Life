import { useState } from 'react';
import { CheckCircle2, CreditCard, Eye, FileText, Lock, X } from 'lucide-react';
import {
  ConfirmationModal,
  InformationCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  StatusBadge,
} from '../../components/common';
import { formatINR } from '../../hooks/useCaregiverDashboard';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';

/**
 * Family Invoices & Simulated Payments Screen (/family/payments)
 */
export function FamilyPaymentsPage() {
  const { invoices, isAdmin, payInvoice } = useFamilyDashboard();
  const [previewInvoice, setPreviewInvoice] = useState(null);
  const [payTarget, setPayTarget] = useState(null);
  const [paymentDoneMessage, setPaymentDoneMessage] = useState(null);

  const outstanding = invoices.filter((inv) => inv.status !== 'completed');
  const previous = invoices.filter((inv) => inv.status === 'completed');

  return (
    <div className="space-y-4">
      <PageHeader
        title="Invoices & Payments"
        subtitle="Review billing statements and payment status"
        backTo="/family/home"
      />

      {!isAdmin && (
        <div className="flex items-start gap-2.5 rounded-[16px] border border-[#E5A33B]/40 bg-[#E5A33B]/10 p-3.5 text-xs text-[#9A6612]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            You are viewing with <strong>View-Only</strong> access. Only Primary Family
            Administrators can process payments.
          </span>
        </div>
      )}

      {paymentDoneMessage && (
        <div className="flex items-center gap-2 rounded-[14px] border border-[#249B72]/30 bg-[#249B72]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1A7A59]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{paymentDoneMessage}</span>
        </div>
      )}

      {/* Outstanding Invoices */}
      <section>
        <SectionHeader title="Current Outstanding Invoice" icon={CreditCard} />
        {outstanding.length === 0 ? (
          <InformationCard padding="md">
            <p className="text-sm font-medium text-[#1A7A59]">
              All invoices are paid. Thank you!
            </p>
          </InformationCard>
        ) : (
          <div className="space-y-3">
            {outstanding.map((inv) => (
              <InformationCard key={inv.id} padding="md" className="border-[#65B5E8]/50">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#087DBB]">{inv.id}</span>
                    <h3 className="text-base font-bold text-[#123D70]">{inv.title}</h3>
                    <p className="mt-1 text-xs text-[#64748B]">{inv.serviceDetails}</p>
                    <p className="mt-1 text-xs font-medium text-[#17324D]">
                      Due: {inv.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[#123D70]">
                      {formatINR(inv.amount)}
                    </p>
                    <StatusBadge status="pending" label={inv.statusLabel} className="mt-1" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#E2ECF5] pt-3">
                  <SecondaryButton
                    size="sm"
                    variant="soft"
                    icon={Eye}
                    onClick={() => setPreviewInvoice(inv)}
                  >
                    View Invoice
                  </SecondaryButton>
                  {isAdmin && (
                    <PrimaryButton
                      size="sm"
                      variant="blue"
                      icon={CreditCard}
                      onClick={() => setPayTarget(inv)}
                    >
                      Pay Now
                    </PrimaryButton>
                  )}
                </div>
              </InformationCard>
            ))}
          </div>
        )}
      </section>

      {/* Previous Invoices */}
      <section>
        <SectionHeader title="Previous Invoices" icon={FileText} />
        <div className="space-y-2.5">
          {previous.map((inv) => (
            <InformationCard key={inv.id} padding="sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#17324D]">{inv.title}</p>
                  <p className="text-xs text-[#64748B]">
                    {inv.id} · Paid {inv.paidDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#123D70]">
                    {formatINR(inv.amount)}
                  </p>
                  <StatusBadge status="completed" label="Paid" className="mt-1" />
                </div>
              </div>
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewInvoice(inv)}
                  className="text-xs font-semibold text-[#087DBB] hover:text-[#123D70] cursor-pointer"
                >
                  View Invoice
                </button>
              </div>
            </InformationCard>
          ))}
        </div>
      </section>

      {/* Mock Invoice Preview Modal */}
      {previewInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123D70]/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[420px] rounded-[22px] border border-[#E2ECF5] bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between border-b border-[#E2ECF5] pb-3">
              <div>
                <p className="text-xs font-semibold text-[#087DBB]">
                  One Step Ahead Homecare Billing
                </p>
                <h3 className="text-base font-bold text-[#123D70]">
                  Invoice {previewInvoice.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewInvoice(null)}
                aria-label="Close invoice preview"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-[16px] bg-[#F7FAFD] p-4 text-xs">
              <p className="font-bold text-[#17324D]">{previewInvoice.title}</p>
              <p className="text-[#64748B]">{previewInvoice.serviceDetails}</p>
              <div className="flex justify-between border-t border-[#E2ECF5] pt-2 text-sm font-bold text-[#123D70]">
                <span>Total Amount</span>
                <span>{formatINR(previewInvoice.amount)}</span>
              </div>
            </div>

            <div className="mt-4">
              <SecondaryButton fullWidth size="sm" onClick={() => setPreviewInvoice(null)}>
                Close
              </SecondaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Payment Confirmation */}
      <ConfirmationModal
        isOpen={Boolean(payTarget)}
        title="Simulated Payment"
        description={
          payTarget
            ? `Simulate payment of ${formatINR(payTarget.amount)} for ${payTarget.id}? (No real payment gateway is connected.)`
            : ''
        }
        confirmLabel="Confirm Mock Payment"
        cancelLabel="Cancel"
        onConfirm={() => {
          payInvoice(payTarget.id);
          setPaymentDoneMessage(`Payment recorded for ${payTarget.id}.`);
          setPayTarget(null);
        }}
        onCancel={() => setPayTarget(null)}
      />
    </div>
  );
}
