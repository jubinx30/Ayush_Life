import { useEffect, useState } from 'react';
import {
  INITIAL_ATTENDANCE_RECORDS,
  INITIAL_SHIFT_OFFERS,
} from '../data/mockData';
import {
  SHARED_CAREGIVERS,
  SHARED_CLIENTS,
  SHARED_CONVERSATIONS,
  SHARED_MEDICATION_REMINDERS,
  SHARED_NOTIFICATIONS,
  SHARED_VISITS,
} from '../data/sharedMockData';

export const PLATFORM_STORAGE_KEY = 'caregiver_connected_platform_v1';
const PLATFORM_SYNC_EVENT = 'caregiver-platform-updated';

export function buildDefaultPlatformState() {
  return {
    version: 1,
    caregivers: SHARED_CAREGIVERS,
    clients: SHARED_CLIENTS,
    visits: SHARED_VISITS,
    conversations: SHARED_CONVERSATIONS,
    medicationReminders: SHARED_MEDICATION_REMINDERS,
    triggeredReminderKeys: [],
    notifications: SHARED_NOTIFICATIONS,
    incidents: [],
    attendance: {
      clockedIn: false,
      clockedInAt: null,
      clockedInMs: null,
      clockedOutAt: null,
      activeVisitId: null,
      records: INITIAL_ATTENDANCE_RECORDS,
    },
    arrivalStatus: 'Not Arrived',
    lastArrivalTime: null,
    shiftOffers: INITIAL_SHIFT_OFFERS,
    family: {
      activeMemberId: 'fam-john',
      familyProfile: {
        name: 'John Davis',
        initials: 'JD',
        email: 'john.davis@family.app',
        phone: '+91 98450 11223',
        relationship: 'Son & Primary Coordinator',
        clientId: 'client-2',
      },
      familyMembers: [
        {
          id: 'fam-john',
          name: 'John Davis',
          initials: 'JD',
          relationship: 'Son',
          roleLabel: 'Primary family administrator',
          permission: 'admin',
        },
        {
          id: 'fam-emily',
          name: 'Emily Davis',
          initials: 'ED',
          relationship: 'Daughter',
          roleLabel: 'Family member with view-only access',
          permission: 'view-only',
        },
      ],
      invoices: [
        {
          id: 'INV-2026-12',
          title: 'Weekly Home Care Services (Dec 21 – Dec 27)',
          serviceDetails:
            '5 scheduled visits · Mobility support, wellness checks & care reporting',
          dueDate: 'Dec 31, 2026',
          paidDate: null,
          amount: 4250.0,
          status: 'pending',
          statusLabel: 'Outstanding',
        },
        {
          id: 'INV-2026-11',
          title: 'Weekly Home Care Services (Dec 14 – Dec 20)',
          serviceDetails: '5 scheduled visits · Personal care & physiotherapy support',
          dueDate: 'Dec 21, 2026',
          paidDate: 'Dec 20, 2026',
          amount: 4250.0,
          status: 'completed',
          statusLabel: 'Paid',
        },
      ],
      settings: {
        notifyVisits: true,
        notifyDelays: true,
        notifyBilling: true,
        language: 'English',
        textSize: 'standard',
        highContrast: false,
        reducedMotion: false,
        shareCareSummaryWithFamily: true,
      },
    },
  };
}

/**
 * Reads shared platform state from localStorage with graceful corruption recovery.
 */
export function readPlatformState() {
  const fallback = buildDefaultPlatformState();
  try {
    const raw = window.localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.visits)) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      caregivers: Array.isArray(parsed.caregivers)
        ? parsed.caregivers.map((cg, idx) =>
            idx === 0
              ? { ...cg, avatarUrl: fallback.caregivers[0].avatarUrl }
              : cg
          )
        : fallback.caregivers,
      attendance: { ...fallback.attendance, ...(parsed.attendance || {}) },
      family: { ...fallback.family, ...(parsed.family || {}) },
      conversations: { ...fallback.conversations, ...(parsed.conversations || {}) },
      medicationReminders: Array.isArray(parsed.medicationReminders)
        ? parsed.medicationReminders
        : fallback.medicationReminders,
      triggeredReminderKeys: Array.isArray(parsed.triggeredReminderKeys)
        ? parsed.triggeredReminderKeys
        : [],
    };
  } catch {
    return fallback;
  }
}

export function writePlatformState(nextState) {
  try {
    window.localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(nextState));
    window.dispatchEvent(new CustomEvent(PLATFORM_SYNC_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetDemoData() {
  const fresh = buildDefaultPlatformState();
  writePlatformState(fresh);
  return fresh;
}

/* ---------- Pure Shared State Helper Functions ---------- */

export function createNotification(state, payload) {
  const newNotif = {
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: 'Just now',
    unread: true,
    ...payload,
  };
  return {
    ...state,
    notifications: [newNotif, ...state.notifications],
  };
}

export function markNotificationReadInState(state, notificationId) {
  return {
    ...state,
    notifications: state.notifications.map((n) =>
      n.id === notificationId ? { ...n, unread: false } : n
    ),
  };
}

export function markAllNotificationsReadInState(state, audience) {
  return {
    ...state,
    notifications: state.notifications.map((n) =>
      !audience || n.audience === audience ? { ...n, unread: false } : n
    ),
  };
}

export function updateVisitStatusInState(state, visitId, status) {
  return {
    ...state,
    visits: state.visits.map((v) => (v.id === visitId ? { ...v, status } : v)),
  };
}

export function formatVisitDuration(startMs, endMs = Date.now()) {
  if (!startMs || endMs <= startMs) return '1m';
  const totalMinutes = Math.max(1, Math.round((endMs - startMs) / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function recordArrivalInState(state, visitId, timeStr) {
  const targetVisit = state.visits.find((v) => v.id === visitId);
  const client = state.clients.find((c) => c.id === targetVisit?.clientId);
  const caregiver = state.caregivers[0];

  let next = {
    ...state,
    arrivalStatus: client ? `Arrived at ${client.name}` : 'Arrived',
    lastArrivalTime: timeStr,
    attendance: {
      ...state.attendance,
      clockedIn: true,
      clockedInAt: state.attendance.clockedInAt || timeStr,
      clockedInMs: state.attendance.clockedInMs || Date.now(),
      clockedOutAt: null,
      activeVisitId: visitId,
    },
    visits: state.visits.map((v) =>
      v.id === visitId
        ? { ...v, status: 'in_progress', actualArrivalTime: timeStr }
        : v
    ),
  };

  next = createNotification(next, {
    audience: 'family',
    category: 'Visits',
    type: 'Caregiver arrived',
    title: 'Caregiver arrived',
    description: `${caregiver?.name || 'Your caregiver'} arrived at ${client?.address || 'the home'} at ${timeStr}.`,
    targetPath: `/family/visits/${visitId}`,
  });

  return next;
}

export function recordDepartureInState(state, visitId, timeStr) {
  const targetVisit = state.visits.find((v) => v.id === visitId);
  const client = state.clients.find((c) => c.id === targetVisit?.clientId);
  const caregiver = state.caregivers[0];
  const durationStr = formatVisitDuration(state.attendance.clockedInMs);
  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const newRecord = {
    id: `att-${Date.now()}`,
    date: todayLabel,
    clockIn: state.attendance.clockedInAt || timeStr,
    clockOut: timeStr,
    totalHours: durationStr,
    status: 'completed',
  };

  let next = {
    ...state,
    arrivalStatus: client ? `Departed ${client.name}` : 'Departed',
    lastArrivalTime: timeStr,
    attendance: {
      ...state.attendance,
      clockedIn: false,
      clockedInAt: null,
      clockedInMs: null,
      clockedOutAt: timeStr,
      activeVisitId: null,
      records: [newRecord, ...state.attendance.records],
    },
    visits: state.visits.map((v) =>
      v.id === visitId
        ? {
            ...v,
            status: 'completed',
            actualDepartureTime: timeStr,
            visitDuration: durationStr,
          }
        : v
    ),
  };

  next = createNotification(next, {
    audience: 'family',
    category: 'Visits',
    type: 'Caregiver departed',
    title: 'Caregiver departed',
    description: `${caregiver?.name || 'Your caregiver'} clocked out at ${timeStr} (Duration: ${durationStr}).`,
    targetPath: `/family/visits/${visitId}`,
  });

  return next;
}

export function saveCareReportInState(state, visitId, report) {
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const completedTasks = (report.tasks || [])
    .filter((t) => t.completed)
    .map((t) => t.label);

  let next = {
    ...state,
    visits: state.visits.map((v) =>
      v.id === visitId
        ? {
          ...v,
          status: 'completed',
          actualDepartureTime: v.actualDepartureTime || timeStr,
          completedTasks,
          notes: report.notes || report.wellbeing || v.notes,
          careReport: {
            ...report,
            submittedAt: timeStr,
          },
        }
        : v
    ),
  };

  next = createNotification(next, {
    audience: 'family',
    category: 'Visits',
    type: 'Visit completed',
    title: 'Visit completed',
    description: `Today's visit was completed at ${timeStr}.`,
    targetPath: `/family/visits/${visitId}`,
  });

  next = createNotification(next, {
    audience: 'family',
    category: 'Care & Reports',
    type: 'New care report',
    title: 'New care report',
    description: `A daily care report (${completedTasks.length} tasks completed) is now available.`,
    targetPath: '/family/care',
  });

  return next;
}

/**
 * React hook subscribing to the shared connected CareGiver platform state.
 */
export function useSharedPlatform() {
  const [state, setState] = useState(readPlatformState);

  useEffect(() => {
    const sync = () => setState(readPlatformState());
    window.addEventListener(PLATFORM_SYNC_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PLATFORM_SYNC_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const commit = (updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writePlatformState(next);
      return next;
    });
  };

  return { state, commit, resetDemo: () => setState(resetDemoData()) };
}
