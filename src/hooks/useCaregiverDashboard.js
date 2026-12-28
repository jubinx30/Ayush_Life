import { useState } from 'react';
import { TIMESHEET_ENTRIES } from '../data/mockData';
import {
  createNotification,
  recordArrivalInState,
  recordDepartureInState,
  saveCareReportInState,
  updateVisitStatusInState,
  useSharedPlatform,
} from './useSharedPlatform';

/**
 * Formats an amount in Indian Rupees (e.g., ₹680.50).
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Generates and downloads a CSV file of monthly timesheet entries.
 */
export function downloadTimesheetCSV() {
  const headers = ['Date', 'Client', 'Hours', 'Status'];
  const rows = TIMESHEET_ENTRIES.map((entry) => [
    entry.date,
    `"${entry.client}"`,
    entry.hours.toFixed(1),
    entry.status,
  ]);
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'caregiver-timesheet-december-2026.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function hydrateVisit(visit, clients) {
  const client = clients.find((c) => c.id === visit.clientId);
  return {
    ...visit,
    date: visit.scheduledDate,
    time: `${visit.scheduledStartTime} – ${visit.scheduledEndTime}`,
    client: client?.name || 'Client',
    address: client?.address || '',
    phone: client?.phone || '',
    carePlanSummary: visit.notes,
    specialInstructions: client?.carePlan?.specialInstructions || '',
  };
}

/**
 * Caregiver state hook connected to the shared CareGiver platform store.
 */
export function useCaregiverDashboard() {
  const { state, commit, resetDemo } = useSharedPlatform();
  const [feedback, setFeedback] = useState(null);

  const showToast = (message) => {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback((current) => (current === message ? null : current));
    }, 3200);
  };

  const allVisits = state.visits.map((v) => hydrateVisit(v, state.clients));
  const visits = allVisits.filter((v) => v.scheduledDate === '2026-12-28');

  const visitReports = state.visits.reduce((acc, v) => {
    if (v.careReport) acc[v.id] = v.careReport;
    return acc;
  }, {});

  const getDefaultTargetVisitId = () => {
    const activeOrUpcoming =
      state.visits.find((v) => v.status === 'in_progress') ||
      state.visits.find((v) => v.scheduledDate === '2026-12-28' && v.status === 'upcoming') ||
      state.visits[0];
    return activeOrUpcoming?.id;
  };

  const clockIn = (visitId) => {
    const targetId = visitId || getDefaultTargetVisitId();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    commit((prev) => recordArrivalInState(prev, targetId, timeStr));
    showToast(`Clocked in at ${timeStr}. Visit is now In Progress.`);
  };

  const clockOut = (visitId) => {
    const targetId = visitId || state.attendance.activeVisitId || getDefaultTargetVisitId();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    commit((prev) => recordDepartureInState(prev, targetId, timeStr));
    showToast(`Clocked out at ${timeStr}. Visit marked Completed.`);
  };

  const updateVisitStatus = (visitId, status) => {
    commit((prev) => updateVisitStatusInState(prev, visitId, status));
    showToast(`Visit status updated.`);
  };

  const saveVisitReport = (visitId, report) => {
    commit((prev) => saveCareReportInState(prev, visitId, report));
    showToast('Daily care report submitted and shared.');
  };

  const submitIncident = (incident) => {
    const notifyFamily =
      incident.severity === 'High' ||
      incident.escalationStatus === 'Urgent Escalation' ||
      incident.visibility === 'family';

    const newIncident = {
      id: `inc-${Date.now()}`,
      ...incident,
      visibility: notifyFamily ? 'family' : 'internal',
      officeStatus: 'Reported',
      createdAt: new Date().toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    commit((prev) => {
      let next = {
        ...prev,
        incidents: [newIncident, ...prev.incidents],
      };
      if (notifyFamily) {
        next = createNotification(next, {
          audience: 'family',
          category: 'Care & Reports',
          type: 'Incident notification',
          title: 'Incident notification',
          description: `A ${incident.severity.toLowerCase()}-priority ${incident.category.toLowerCase()} update was logged and escalated to the care office.`,
          targetPath: '/family/care',
        });
      }
      return next;
    });

    showToast(`Incident report submitted for ${incident.client}.`);
    return newIncident;
  };

  const updateIncidentOfficeStatus = (incidentId, officeStatus) => {
    commit((prev) => ({
      ...prev,
      incidents: prev.incidents.map((inc) =>
        inc.id === incidentId ? { ...inc, officeStatus } : inc
      ),
    }));
    showToast(`Office status updated to ${officeStatus}.`);
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const caregiver = state.caregivers[0];
    const newMsg = {
      id: `msg-${Date.now()}`,
      senderRole: 'caregiver',
      senderName: caregiver.name,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false,
    };
    commit((prev) => ({
      ...prev,
      conversations: {
        ...prev.conversations,
        'conv-caregiver-office': [
          ...(prev.conversations['conv-caregiver-office'] || []).map((m) => ({
            ...m,
            unread: false,
          })),
          newMsg,
        ],
      },
    }));
  };

  const respondToShiftOffer = (shiftId, decision) => {
    commit((prev) => ({
      ...prev,
      shiftOffers: prev.shiftOffers.map((offer) =>
        offer.id === shiftId ? { ...offer, status: decision } : offer
      ),
    }));
  };

  const updateProfile = (updates) => {
    commit((prev) => ({
      ...prev,
      caregivers: prev.caregivers.map((cg, idx) =>
        idx === 0 ? { ...cg, ...updates } : cg
      ),
    }));
    showToast('Profile details updated.');
  };

  const rawMessages = state.conversations['conv-caregiver-office'] || [];
  const messages = rawMessages.map((m) => ({
    ...m,
    sender: m.senderRole,
  }));

  return {
    visits,
    allVisits,
    clients: state.clients,
    clockedIn: state.attendance.clockedIn,
    clockedInAt: state.attendance.clockedInAt,
    clockedOutAt: state.attendance.clockedOutAt,
    attendanceRecords: state.attendance.records,
    visitReports,
    incidents: state.incidents,
    messages,
    shiftOffers: state.shiftOffers,
    profile: state.caregivers[0],
    feedback,
    clockIn,
    clockOut,
    updateVisitStatus,
    saveVisitReport,
    submitIncident,
    updateIncidentOfficeStatus,
    sendMessage,
    respondToShiftOffer,
    updateProfile,
    showToast,
    resetDemo,
  };
}
