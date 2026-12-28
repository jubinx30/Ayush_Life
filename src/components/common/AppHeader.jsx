import { useRef } from 'react';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { NotificationBell } from './NotificationBell';
import { ProfileDetailsModal } from './OverlayPanels';
import { ProfileAvatar } from './ProfileAvatar';
import { cn } from '../../utils/cn';

/**
 * Compact, responsive top application header with brand logo,
 * notification bell, and profile dropdown menu.
 */
export function AppHeader({
  profile,
  title,
  backTo,
  unreadCount = 0,
  onNotificationClick,
  onProfileClick,
  profileMenuOpen = false,
  onCloseProfileMenu,
  credentialsPath,
  rightSlot,
  showProfileName = false,
  containerClassName = 'max-w-[460px]',
  className,
}) {
  const navigate = useNavigate();
  const profileBtnRef = useRef(null);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else if (backTo) {
      navigate(backTo);
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-30 border-b border-[#E2ECF5] bg-white/95 backdrop-blur-md',
        className
      )}
    >
      <div
        className={cn(
          'mx-auto flex h-16 items-center justify-between gap-2 px-4',
          containerClassName
        )}
      >
        {title ? (
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2ECF5] bg-white text-[#123D70] transition-colors hover:bg-[#E5F2FC] active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <h2 className="truncate text-lg font-bold tracking-tight text-[#123D70]">
              {title}
            </h2>
          </div>
        ) : (
          <Link
            to="/"
            aria-label="One Step Ahead Homecare Home"
            className="min-w-0 rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-[#087DBB]"
          >
            <BrandLogo size="md" />
          </Link>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {rightSlot}
          <NotificationBell count={unreadCount} onClick={onNotificationClick} />
          {profile && (
            <div className="relative">
              <button
                ref={profileBtnRef}
                type="button"
                onClick={onProfileClick}
                aria-expanded={profileMenuOpen}
                aria-label={`Open profile menu for ${profile.name}`}
                className="inline-flex items-center gap-1.5 rounded-full py-1 pr-1.5 pl-1 transition-colors hover:bg-[#E5F2FC]/70 active:scale-95 cursor-pointer"
              >
                <ProfileAvatar
                  src={profile.avatarUrl}
                  name={profile.name}
                  initials={profile.initials}
                  size="md"
                />
                {showProfileName && (
                  <span className="hidden text-xs font-semibold text-[#17324D] xs:inline sm:inline">
                    {profile.name}
                  </span>
                )}
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-[#64748B] transition-transform duration-150',
                    profileMenuOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              <ProfileDetailsModal
                isOpen={profileMenuOpen}
                profile={profile}
                credentialsPath={credentialsPath}
                anchorRef={profileBtnRef}
                onClose={onCloseProfileMenu}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
