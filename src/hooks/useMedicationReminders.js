import { useEffect, useState } from 'react';
import { createNotification, useSharedPlatform } from './useSharedPlatform';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Formats 24h 'HH:MM' string into readable local 12h time (e.g. '2:00 PM').
 */
export function formatReminderTime(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return timeStr || '';
  const [hStr, mStr] = timeStr.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Hook for managing shared medication reminders and checking due occurrences
 * while the app is open in the browser.
 */
export function useMedicationReminders() {
  const { state, commit } = useSharedPlatform();
  const [permission, setPermission] = useState(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? window.Notification.permission
      : 'unsupported'
  );

  const reminders = (state.medicationReminders || []).map((r) => {
    const client = state.clients.find((c) => c.id === r.clientId);
    return {
      ...r,
      clientName: client?.name || 'Client',
    };
  });

  const requestBrowserPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPermission('unsupported');
      return 'unsupported';
    }
    const result = await window.Notification.requestPermission();
    setPermission(result);
    return result;
  };

  const addReminder = ({ clientId, medicationName, time, frequency, days }) => {
    const newReminder = {
      id: `med-${Date.now()}`,
      clientId,
      medicationName: medicationName.trim(),
      time,
      frequency,
      days: frequency === 'daily' ? DAY_NAMES : days,
      enabled: true,
    };
    commit((prev) => ({
      ...prev,
      medicationReminders: [newReminder, ...(prev.medicationReminders || [])],
    }));
  };

  const updateReminder = (id, updates) => {
    commit((prev) => ({
      ...prev,
      medicationReminders: (prev.medicationReminders || []).map((r) =>
        r.id === id
          ? {
              ...r,
              ...updates,
              days: updates.frequency === 'daily' ? DAY_NAMES : updates.days || r.days,
            }
          : r
      ),
    }));
  };

  const toggleReminder = (id) => {
    commit((prev) => ({
      ...prev,
      medicationReminders: (prev.medicationReminders || []).map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      ),
    }));
  };

  const deleteReminder = (id) => {
    commit((prev) => ({
      ...prev,
      medicationReminders: (prev.medicationReminders || []).filter((r) => r.id !== id),
    }));
  };

  // Check local time every 20 seconds for due reminders (no duplicate firing per occurrence)
  useEffect(() => {
    const checkDueReminders = () => {
      const now = new Date();
      const currentDay = DAY_NAMES[now.getDay()];
      const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        '0'
      )}-${String(now.getDate()).padStart(2, '0')}`;

      const due = (state.medicationReminders || []).filter((r) => {
        if (!r.enabled) return false;
        if (r.time !== currentHHMM) return false;
        if (r.frequency === 'selected' && !(r.days || []).includes(currentDay)) {
          return false;
        }
        const occKey = `${r.id}_${dateKey}_${currentHHMM}`;
        return !(state.triggeredReminderKeys || []).includes(occKey);
      });

      if (due.length === 0) return;

      due.forEach((r) => {
        const client = state.clients.find((c) => c.id === r.clientId);
        const clientName = client?.name || 'Client';
        const formattedTime = formatReminderTime(r.time);
        const occKey = `${r.id}_${dateKey}_${currentHHMM}`;
        const bodyText = `One Step Ahead Homecare · ${clientName} — ${r.medicationName} (${formattedTime}). It is time for the scheduled medication reminder.`;

        if (
          typeof window !== 'undefined' &&
          'Notification' in window &&
          window.Notification.permission === 'granted'
        ) {
          try {
            new window.Notification('One Step Ahead Homecare · Medication Reminder', {
              body: bodyText,
            });
          } catch {
            // Ignore browser notification errors in restricted contexts
          }
        }

        commit((prev) => {
          if ((prev.triggeredReminderKeys || []).includes(occKey)) return prev;
          let next = {
            ...prev,
            triggeredReminderKeys: [...(prev.triggeredReminderKeys || []), occKey],
          };
          next = createNotification(next, {
            audience: 'family',
            category: 'Care & Reports',
            type: 'Medication reminder',
            title: `Medication Reminder: ${r.medicationName}`,
            description: `${clientName} · ${formattedTime} — It is time for the scheduled medication reminder.`,
            targetPath: '/family/reminders',
          });
          next = createNotification(next, {
            audience: 'caregiver',
            category: 'Visits',
            type: 'Medication reminder',
            title: `Medication Reminder: ${r.medicationName}`,
            description: `${clientName} · ${formattedTime} — It is time for the scheduled medication reminder.`,
            targetPath: '/caregiver/reminders',
          });
          return next;
        });
      });
    };

    checkDueReminders();
    const timer = window.setInterval(checkDueReminders, 20000);
    return () => window.clearInterval(timer);
  }, [state.medicationReminders, state.triggeredReminderKeys, state.clients, commit]);

  return {
    reminders,
    clients: state.clients,
    permission,
    requestBrowserPermission,
    addReminder,
    updateReminder,
    toggleReminder,
    deleteReminder,
  };
}
