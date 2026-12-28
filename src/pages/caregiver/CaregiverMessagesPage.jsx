import { useState } from 'react';
import { Send } from 'lucide-react';
import {
  InformationCard,
  ProfileAvatar,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';
import { cn } from '../../utils/cn';

/**
 * Caregiver Office Communication Thread (/caregiver/messages)
 */
export function CaregiverMessagesPage() {
  const { messages, sendMessage } = useCaregiverDashboard();
  const [draft, setDraft] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(draft);
    setDraft('');
  };

  return (
    <div className="flex flex-col space-y-4">
      <InformationCard padding="sm" className="flex items-center gap-3">
        <ProfileAvatar name="Care Office" initials="CO" size="md" />
        <div>
          <p className="text-sm font-bold text-[#123D70]">Care Office Dispatch</p>
          <p className="text-xs text-[#64748B]">Scheduling &amp; Care Support Team</p>
        </div>
      </InformationCard>

      {/* Message Thread */}
      <div className="space-y-2.5">
        {messages.map((msg) => {
          const isMe = msg.sender === 'caregiver';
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
                <div className="mb-1 flex items-center justify-between gap-3">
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
          placeholder="Write a message to Care Office..."
          aria-label="Message text"
          className="flex-1 bg-transparent px-2 py-1.5 text-sm text-[#17324D] placeholder:text-[#64748B] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087DBB] text-white transition-colors hover:bg-[#07699E] disabled:opacity-50 cursor-pointer"
          disabled={!draft.trim()}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
