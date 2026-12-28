import { AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  StatusBadge,
} from '../../components/common';
import { CREDENTIALS_LIST } from '../../data/mockData';

/**
 * Caregiver Credentials & Certifications Screen (/caregiver/profile/credentials)
 */
export function CaregiverCredentialsPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Credentials"
        subtitle="Certifications & identity verification"
        backTo="/caregiver/home"
      />

      <div className="space-y-3">
        {CREDENTIALS_LIST.map((cred) => {
          const isExpiring = cred.status === 'warning';
          return (
            <InformationCard
              key={cred.id}
              padding="md"
              className={isExpiring ? 'border-[#E5A33B]/45 bg-[#E5A33B]/5' : ''}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={
                      isExpiring
                        ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5A33B]/15 text-[#9A6612]'
                        : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FC] text-[#087DBB]'
                    }
                  >
                    {isExpiring ? (
                      <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#123D70]">{cred.name}</h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">{cred.issuer}</p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#17324D]">
                      <CheckCircle2
                        className={
                          isExpiring
                            ? 'h-3.5 w-3.5 text-[#E5A33B]'
                            : 'h-3.5 w-3.5 text-[#249B72]'
                        }
                        aria-hidden="true"
                      />
                      <span>Expires: {cred.expiryDate}</span>
                    </p>
                  </div>
                </div>

                <StatusBadge
                  status={cred.status}
                  label={cred.statusLabel}
                  showDot
                />
              </div>
            </InformationCard>
          );
        })}
      </div>
    </div>
  );
}
