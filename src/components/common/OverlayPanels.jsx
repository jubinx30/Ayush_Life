import { useEffect, useRef } from 'react';
import { CheckCircle2, LogOut, Mail, ShieldCheck, Star, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ProfileAvatar } from './ProfileAvatar';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { StatusBadge } from './StatusBadge';

/**
 * Notification slide-down / modal panel displaying unread & read care updates.
 */
export function NotificationPanel({
  isOpen,
  notifications = [],
  onMarkAllRead,
  onClose,
}) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#123D70]/35 p-4 pt-16 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-panel-title"
    >
      <div className="w-full max-w-[430px] rounded-[22px] border border-[#E2ECF5] bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E2ECF5] pb-3">
          <div className="flex items-center gap-2">
            <h3 id="notif-panel-title" className="text-base font-bold text-[#123D70]">
              Notifications
            </h3>
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#E11D48] px-2 py-0.5 text-xs font-bold text-white">
                {unreadCount} new
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="text-xs font-semibold text-[#087DBB] hover:text-[#123D70] cursor-pointer"
              >
                Mark all read
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] hover:text-[#123D70] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-3 max-h-80 space-y-2.5 overflow-y-auto pr-1">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={
                item.unread
                  ? 'rounded-[16px] border border-[#65B5E8]/45 bg-[#E5F2FC]/55 p-3.5'
                  : 'rounded-[16px] border border-[#E2ECF5] bg-[#F7FAFD] p-3.5'
              }
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-[#17324D]">{item.title}</p>
                <span className="shrink-0 text-[11px] font-medium text-[#64748B]">
                  {item.time}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <SecondaryButton fullWidth size="sm" onClick={onClose}>
            Close
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}

/**
 * Profile details dropdown anchored directly below the header profile icon.
 */
export function ProfileDetailsModal({
  isOpen,
  profile,
  onClose,
  credentialsPath,
  anchorRef,
}) {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        (!anchorRef?.current || !anchorRef.current.contains(event.target))
      ) {
        onClose();
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen || !profile) return null;

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-label={`Profile menu for ${profile.name}`}
      className="absolute top-full right-0 z-50 mt-2 w-[310px] origin-top-right rounded-[20px] border border-[#E2ECF5] bg-white p-4 shadow-[0_14px_38px_rgba(18,61,112,0.16)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <ProfileAvatar
            src={profile.avatarUrl}
            name={profile.name}
            initials={profile.initials}
            size="lg"
          />
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-[#123D70]">
              {profile.name}
            </h3>
            <p className="truncate text-xs text-[#64748B]">{profile.title}</p>
            {profile.rating && (
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#17324D]">
                <Star className="h-3.5 w-3.5 fill-[#E5A33B] text-[#E5A33B]" aria-hidden="true" />
                <span>{profile.rating.toFixed(1)}</span>
                <span className="text-[#64748B]">({profile.reviewCount} reviews)</span>
              </div>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile menu"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5F2FC] hover:text-[#123D70] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3.5 space-y-2 rounded-[14px] bg-[#F7FAFD] p-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-[#64748B]">Status</span>
          <StatusBadge status="completed" label="Verified Active" showDot />
        </div>
        {profile.email && (
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </span>
            <span className="truncate font-medium text-[#17324D]">{profile.email}</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[#64748B]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#249B72]" aria-hidden="true" />
            Role ID
          </span>
          <span className="font-medium text-[#17324D] uppercase">{profile.id}</span>
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-2">
        {profile.role === 'caregiver' && (
          <SecondaryButton
            fullWidth
            size="sm"
            onClick={() => {
              onClose();
              navigate('/caregiver/profile');
            }}
          >
            View Full Profile
          </SecondaryButton>
        )}
        {credentialsPath && (
          <SecondaryButton
            fullWidth
            size="sm"
            variant="soft"
            icon={ShieldCheck}
            onClick={() => {
              onClose();
              navigate(credentialsPath);
            }}
          >
            View Credentials &amp; Certifications
          </SecondaryButton>
        )}
        <PrimaryButton
          fullWidth
          size="sm"
          icon={LogOut}
          onClick={() => {
            onClose();
            navigate('/');
          }}
        >
          Log Out
        </PrimaryButton>
      </div>
    </div>
  );
}
