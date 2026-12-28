import { useState } from 'react';
import { Eye, FileText, X } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  SecondaryButton,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';

/**
 * Family Care Records & Document Preview Screen (/family/care-records)
 */
export function FamilyCareRecordsPage() {
  const { careRecordsDocs } = useFamilyDashboard();
  const [previewDoc, setPreviewDoc] = useState(null);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Care Records"
        subtitle="Organised care plans, visit reports & documents"
        backTo="/family/home"
      />

      <div className="space-y-3">
        {careRecordsDocs.map((doc) => (
          <InformationCard key={doc.id} interactive padding="md">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FC] text-[#087DBB]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status="upcoming" label={doc.category} />
                    <span className="text-[11px] font-medium text-[#64748B]">
                      {doc.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#123D70]">
                    {doc.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-end border-t border-[#E2ECF5] pt-2.5">
              <SecondaryButton
                size="sm"
                variant="soft"
                icon={Eye}
                onClick={() => setPreviewDoc(doc)}
              >
                Preview Document
              </SecondaryButton>
            </div>
          </InformationCard>
        ))}
      </div>

      {/* Mock Document Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123D70]/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-preview-title"
        >
          <div className="w-full max-w-[420px] rounded-[22px] border border-[#E2ECF5] bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#E2ECF5] pb-3">
              <div>
                <span className="text-[11px] font-semibold text-[#087DBB]">
                  {previewDoc.category} · {previewDoc.date}
                </span>
                <h3 id="doc-preview-title" className="text-base font-bold text-[#123D70]">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close document preview"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] hover:text-[#123D70] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 rounded-[16px] bg-[#F7FAFD] p-4 text-sm leading-relaxed text-[#17324D]">
              {previewDoc.previewText}
            </div>

            <div className="mt-5">
              <SecondaryButton fullWidth size="sm" onClick={() => setPreviewDoc(null)}>
                Close Preview
              </SecondaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
