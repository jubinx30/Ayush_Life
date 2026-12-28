import { useState } from 'react';
import { Send } from 'lucide-react';
import {
  InformationCard,
  PageHeader,
  ProfileAvatar,
  StatusBadge,
} from '../../components/common';
import { useFamilyDashboard } from '../../hooks/useFamilyDashboard';
import { cn } from '../../utils/cn';

/**
 * Family Messaging Screen with Caregiver & Care Office threads (/family/messages)
 */
export function FamilyMessagesPage() {
  const { messageThreads, nextVisit, sendFamilyMessage } = useFamilyDashboard();
  const [activeThread, setActiveThread] = useState('caregiver');
  const [draft, setDraft] = useState('');

  const messages = messageThreads[activeThread] || [];
  const caregiverUnread = (messageThreads.caregiver || []).filter((m) => m.unread).length;
  const officeUnread = (messageThreads.office || []).filter((m) => m.unread).length;

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendFamilyMessage(activeThread, draft);
    setDraft('');
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Messages"
        subtitle="Stay in touch with your care team"
        backTo="/family/home"
      />

      {/* Thread Switcher */}
      <div className="grid grid-cols-2 gap-1.5 rounded-[16px] border border-[#E2ECF5] bg-white p-1">
        <button
          type="button"
          onClick={() => setActiveThread('caregiver')}
          className={cn(
            'flex items-center justify-center gap-1.5 rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
            activeThread === 'caregiver'
              ? 'bg-[#123D70] text-white'
              : 'text-[#64748B] hover:bg-[#E5F2FC]/60'
          )}
        >
          <span>Caregiver</span>
          {caregiverUnread > 0 && (
            <span className="h-2 w-2 rounded-full bg-[#E11D48]" aria-label="Unread" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveThread('office')}
          className={cn(
            'flex items-center justify-center gap-1.5 rounded-[12px] py-2 text-xs font-semibold transition-colors cursor-pointer',
            activeThread === 'office'
              ? 'bg-[#123D70] text-white'
              : 'text-[#64748B] hover:bg-[#E5F2FC]/60'
          )}
        >
          <span>Care Office</span>
          {officeUnread > 0 && (
            <span className="h-2 w-2 rounded-full bg-[#E11D48]" aria-label="Unread" />
          )}
        </button>
      </div>

      {/* Active Contact Header */}
      <InformationCard padding="sm" className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ProfileAvatar
            src={activeThread === 'caregiver' ? nextVisit.caregiverAvatar : null}
            name={activeThread === 'caregiver' ? nextVisit.caregiverName : 'Care Office'}
            initials={activeThread === 'caregiver' ? 'SM' : 'CO'}
            size="md"
          />
          <div>
            <p className="text-sm font-bold text-[#123D70]">
              {activeThread === 'caregiver' ? nextVisit.caregiverName : 'Care Office Support'}
            </p>
            <p className="text-xs text-[#64748B]">
              {activeThread === 'caregiver' ? 'Assigned Caregiver' : 'Scheduling & Billing Team'}
            </p>
          </div>
        </div>
        <StatusBadge status="completed" label="Online" showDot />
      </InformationCard>

      {/* Message History */}
      <div className="space-y-2.5">
        {messages.map((msg) => {
          const isMe = msg.sender === 'family';
          return (
            <div
              key={msg.id}
              className={cn('flex flex-col', isMe ? 'items-end' : 'items-start')}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-[18px] px-4 py-2.5 text-sm shadow-xs',
                  isMe
                    ? 'rounded-br-sm bg-[#123D70] text-white'
                    : 'rounded-bl-sm border border-[#E2ECF5] bg-white text-[#17324D]'
                )}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'text-[11px] font-semibold',
                      isMe ? 'text-[#65B5E8]' : 'text-[#087DBB]'
                    )}
                  >
                    {msg.senderName}
                  </span>
                  {msg.unread && (
                    <span className="h-2 w-2 rounded-full bg-[#E11D48]" aria-label="Unread" />
                  )}
                </div>
                <p className="leading-relaxed">{msg.text}</p>
                <p
                  className={cn(
                    'mt-1 text-right text-[10px]',
                    isMe ? 'text-white/70' : 'text-[#64748B]'
                  )}
                >
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 rounded-[18px] border border-[#DCE7F2] bg-white p-2 shadow-xs"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            activeThread === 'caregiver'
              ? `Message ${nextVisit.caregiverName}...`
              : 'Message Care Office...'
          }
          aria-label="Message text"
          className="flex-1 bg-transparent px-2 py-1.5 text-sm text-[#17324D] placeholder:text-[#64748B] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087DBB] text-white transition-colors hover:bg-[#07699E] disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
