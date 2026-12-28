/**
 * Responsive phone device wrapper on tablet/desktop viewports.
 * On mobile (< 640px), renders full-screen without extra bezel.
 */
export function PhoneFrame({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#F7FAFD] sm:flex sm:items-center sm:justify-center sm:bg-gradient-to-br sm:from-[#E5F2FC] sm:via-[#DCEBF8] sm:to-[#CEE3F5] sm:p-6">
      {/* Phone Chassis */}
      <div className="relative flex min-h-screen w-full flex-col bg-[#F7FAFD] sm:h-[844px] sm:min-h-0 sm:max-h-[92vh] sm:w-[398px] sm:overflow-hidden sm:rounded-[48px] sm:border-[10px] sm:border-[#0F294A] sm:shadow-[0_28px_70px_rgba(18,61,112,0.24)] sm:ring-1 sm:ring-white/70">
        {/* Fixed-positioning boundary + scrollable app viewport */}
        <div className="relative flex flex-1 flex-col overflow-hidden sm:transform-gpu">
          <div className="no-scrollbar flex-1 overflow-y-auto overflow-x-hidden">
            {children}
          </div>
        </div>

        {/* Home Indicator (visible on sm+) */}
        <div
          className="hidden shrink-0 items-center justify-center bg-white py-2 sm:flex"
          aria-hidden="true"
        >
          <div className="h-1 w-32 rounded-full bg-[#123D70]/25" />
        </div>
      </div>
    </div>
  );
}
