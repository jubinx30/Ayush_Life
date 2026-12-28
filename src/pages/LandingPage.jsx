import { useState } from 'react';
import { ArrowRight, RotateCcw, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  BrandLogo,
  InformationCard,
  PrimaryButton,
  SecondaryButton,
} from '../components/common';
import {
  CaregiverIllustration,
  FamilyIllustration,
} from '../components/common/ProfileIllustrations';
import { BRAND } from '../data/mockData';
import { resetDemoData } from '../hooks/useSharedPlatform';

/**
 * Phase 2 Welcome & Profile Selection Entry Screen.
 */
export function LandingPage() {
  const navigate = useNavigate();
  const [resetMessage, setResetMessage] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E5F2FC]/80 via-[#F7FAFD] to-white px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Welcome Header */}
        <header className="mb-8 flex max-w-xl flex-col items-center text-center sm:mb-10">
          <BrandLogo size="lg" subtitle={BRAND.tagline} className="mb-5 items-center" />

          <h1 className="text-2xl font-bold tracking-tight text-[#123D70] sm:text-3xl">
            Welcome to One Step Ahead Homecare
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
            Your connected platform for compassionate elderly care.
          </p>
        </header>

        {/* Two Profile Selection Cards */}
        <section
          aria-label="Choose your One Step Ahead Homecare profile"
          className="grid w-full grid-cols-1 gap-4"
        >
          {/* Card 1: Caregiver */}
          <InformationCard
            interactive
            padding="lg"
            className="flex flex-col justify-between rounded-[22px]"
          >
            <div>
              <div className="mb-5 overflow-hidden rounded-[16px]">
                <CaregiverIllustration className="h-40 w-full sm:h-44" />
              </div>

              <span className="inline-block rounded-full bg-[#E5F2FC] px-3 py-1 text-xs font-semibold text-[#087DBB]">
                Care Team
              </span>

              <h2 className="mt-3 text-xl font-bold text-[#123D70] sm:text-2xl">
                I&apos;m a Caregiver
              </h2>

              <p className="mt-2 text-base leading-relaxed text-[#64748B]">
                Manage your visits, daily schedule, attendance and care responsibilities.
              </p>
            </div>

            <div className="mt-6 pt-2">
              <PrimaryButton
                fullWidth
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/caregiver/home')}
              >
                Continue as Caregiver
              </PrimaryButton>
            </div>
          </InformationCard>

          {/* Card 2: Client / Family */}
          <InformationCard
            interactive
            padding="lg"
            className="flex flex-col justify-between rounded-[22px]"
          >
            <div>
              <div className="mb-5 overflow-hidden rounded-[16px]">
                <FamilyIllustration className="h-40 w-full sm:h-44" />
              </div>

              <span className="inline-block rounded-full bg-[#E5F2FC] px-3 py-1 text-xs font-semibold text-[#087DBB]">
                Client &amp; Family
              </span>

              <h2 className="mt-3 text-xl font-bold text-[#123D70] sm:text-2xl">
                I&apos;m a Client or Family Member
              </h2>

              <p className="mt-2 text-base leading-relaxed text-[#64748B]">
                Stay connected with your loved one&apos;s care, visits and caregiver.
              </p>
            </div>

            <div className="mt-6 pt-2">
              <SecondaryButton
                fullWidth
                size="lg"
                variant="soft"
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/family/home')}
              >
                Continue as Family
              </SecondaryButton>
            </div>
          </InformationCard>
        </section>

        {/* Reassuring Footer Note */}
        <footer className="mt-8 flex flex-col items-center gap-3 text-center text-sm text-[#64748B]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#087DBB]" aria-hidden="true" />
            <span>Select a profile above to continue. You can switch profiles anytime.</span>
          </div>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setResetMessage(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#087DBB] transition-colors hover:bg-[#E5F2FC] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{resetMessage ? 'Demo Data Restored' : 'Reset Demo Data'}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
