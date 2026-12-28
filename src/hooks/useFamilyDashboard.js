import {
  createNotification,
  markAllNotificationsReadInState,
  markNotificationReadInState,
  useSharedPlatform,
} from './useSharedPlatform';

/**
 * Family state hook connected to the shared CareGiver platform store.
 */
export function useFamilyDashboard() {
  const { state, commit, resetDemo } = useSharedPlatform();

  const caregiver = state.caregivers[0];
  const familyState = state.family;
  const activeMember =
    familyState.familyMembers.find((m) => m.id === familyState.activeMemberId) ||
    familyState.familyMembers[0];
  const isAdmin = activeMember?.permission === 'admin';

  const client =
    state.clients.find((c) => c.id === familyState.familyProfile.clientId) ||
    state.clients[1] ||
    state.clients[0];

  const visitsHistory = state.visits.map((v) => {
    const visitClient = state.clients.find((c) => c.id === v.clientId);
    return {
      ...v,
      date: v.scheduledDate,
      time: `${v.scheduledStartTime} – ${v.scheduledEndTime}`,
      actualArrival: v.actualArrivalTime,
      actualDeparture: v.actualDepartureTime,
      caregiverName: caregiver.name,
      caregiverAvatar: caregiver.avatarUrl,
      location: visitClient?.address || client.address,
      summary: v.careReport?.notes || v.notes,
    };
  });

  const featuredVisit =
    visitsHistory.find((v) => v.id === 'visit-2') || visitsHistory[0];

  const nextVisit = {
    id: featuredVisit.id,
    caregiverName: caregiver.name,
    caregiverTitle: 'Your Caregiver',
    caregiverRating: caregiver.rating,
    caregiverReviews: caregiver.reviewCount,
    caregiverAvatar: caregiver.avatarUrl,
    dateLabel: featuredVisit.dateLabel,
    time: featuredVisit.time,
    location: featuredVisit.location,
    status: featuredVisit.status,
    careFocus: featuredVisit.notes,
  };

  const completedVisits = visitsHistory.filter((v) => v.status === 'completed');
  const latestCompleted = completedVisits[0];

  const careStatusFeed = [
    latestCompleted
      ? {
          id: `cs-${latestCompleted.id}`,
          title:
            featuredVisit.status === 'in_progress'
              ? 'Visit in progress'
              : 'Visit completed',
          description:
            featuredVisit.status === 'in_progress'
              ? `${caregiver.name} arrived at ${featuredVisit.actualArrivalTime || 'the home'} and is currently providing care.`
              : `Completed at ${latestCompleted.actualDepartureTime || latestCompleted.scheduledEndTime}. ${latestCompleted.summary}`,
          timestamp: latestCompleted.actualDepartureTime || '1h ago',
          status: featuredVisit.status === 'in_progress' ? 'upcoming' : 'completed',
        }
      : {
          id: 'cs-default',
          title: 'Scheduled care active',
          description: 'Upcoming visit scheduled for today.',
          timestamp: 'Today',
          status: 'upcoming',
        },
  ];

  const careHistory = completedVisits.map((v) => ({
    id: `ch-${v.id}`,
    date: `${v.dateLabel} · ${v.actualDepartureTime || v.scheduledEndTime}`,
    visitTitle: v.clientId === client.id ? 'Scheduled Care Visit' : 'Wellness Visit',
    caregiver: caregiver.name,
    tasksCompleted:
      v.completedTasks && v.completedTasks.length > 0
        ? v.completedTasks
        : ['Wellness check'],
    observation: v.careReport?.wellbeing || v.notes,
  }));

  const healthInsights = [
    {
      id: 'hi-1',
      title: 'General Wellbeing Observations',
      value: 'Positive & Alert',
      source: 'Caregiver Observation',
      detail:
        careHistory[0]?.observation ||
        'Consistent calm mood and active engagement across recent visits.',
    },
    {
      id: 'hi-2',
      title: 'Activity Trends',
      value: `${completedVisits.length} Completed`,
      source: 'Visit Logs',
      detail: 'Scheduled mobility and wellness routines tracked across visits.',
    },
    {
      id: 'hi-3',
      title: 'Meal & Hydration Records',
      value: 'Well Hydrated',
      source: 'Caregiver Observation',
      detail: 'Meals and water intake logged in daily care checklists.',
    },
  ];

  const careRecordsDocs = [
    {
      id: 'doc-1',
      category: 'Client Profile',
      title: `${client.name} — Personal & Care Summary`,
      date: 'Updated Dec 20, 2026',
      previewText: `Client: ${client.name} (Age ${client.age}) · Address: ${client.address} · Assigned Caregiver: ${caregiver.name}.`,
    },
    {
      id: 'doc-2',
      category: 'Care Plan',
      title: 'Verified Mobility & Daily Support Plan',
      date: 'Signed Dec 15, 2026',
      previewText: client.carePlan.verifiedMedicalNote,
    },
    ...completedVisits.slice(0, 2).map((v, idx) => ({
      id: `doc-vr-${idx}`,
      category: 'Visit Report',
      title: `Visit Report — ${v.dateLabel}`,
      date: v.dateLabel,
      previewText: `Caregiver ${caregiver.name} (${v.actualArrivalTime || v.scheduledStartTime} – ${v.actualDepartureTime || v.scheduledEndTime}). Tasks: ${(v.completedTasks || []).join(', ') || 'Routine check'}. Notes: ${v.summary}`,
    })),
    {
      id: 'doc-5',
      category: 'Emergency Contacts',
      title: 'Authorised Emergency Contact Directory',
      date: 'Verified Dec 2026',
      previewText: client.emergencyContacts
        .map((c, idx) => `${idx + 1}. ${c.name} — ${c.phone}`)
        .join(' · '),
    },
  ];

  const familyNotifications = state.notifications.filter(
    (n) => n.audience === 'family'
  );

  const familyVisibleIncidents = state.incidents.filter(
    (inc) => inc.visibility === 'family'
  );

  const messageThreads = {
    caregiver: (state.conversations['conv-family-caregiver'] || []).map((m) => ({
      ...m,
      sender: m.senderRole === 'family' ? 'family' : 'other',
    })),
    office: (state.conversations['conv-family-office'] || []).map((m) => ({
      ...m,
      sender: m.senderRole === 'family' ? 'family' : 'other',
    })),
  };

  const sendFamilyMessage = (threadKey, text) => {
    if (!text.trim()) return;
    const convId =
      threadKey === 'office' ? 'conv-family-office' : 'conv-family-caregiver';
    const msg = {
      id: `fmsg-${Date.now()}`,
      senderRole: 'family',
      senderName: activeMember.name,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false,
    };

    commit((prev) => {
      let next = {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convId]: [
            ...(prev.conversations[convId] || []).map((m) => ({ ...m, unread: false })),
            msg,
          ],
        },
      };

      if (threadKey === 'caregiver') {
        next = createNotification(next, {
          audience: 'caregiver',
          category: 'Messages',
          type: 'New message',
          title: 'New family message',
          description: `${activeMember.name} sent you a message.`,
          targetPath: '/caregiver/messages',
        });
      }
      return next;
    });
  };

  const markNotificationRead = (notifId) => {
    commit((prev) => markNotificationReadInState(prev, notifId));
  };

  const markAllFamilyNotificationsRead = () => {
    commit((prev) => markAllNotificationsReadInState(prev, 'family'));
  };

  const setActiveMember = (memberId) => {
    commit((prev) => ({
      ...prev,
      family: { ...prev.family, activeMemberId: memberId },
    }));
  };

  const toggleMemberPermission = (memberId) => {
    commit((prev) => ({
      ...prev,
      family: {
        ...prev.family,
        familyMembers: prev.family.familyMembers.map((m) => {
          if (m.id !== memberId) return m;
          const nextPerm = m.permission === 'admin' ? 'view-only' : 'admin';
          return {
            ...m,
            permission: nextPerm,
            roleLabel:
              nextPerm === 'admin'
                ? 'Primary family administrator'
                : 'Family member with view-only access',
          };
        }),
      },
    }));
  };

  const payInvoice = (invoiceId) => {
    if (!isAdmin) return;
    const todayStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    commit((prev) => ({
      ...prev,
      family: {
        ...prev.family,
        invoices: prev.family.invoices.map((inv) =>
          inv.id === invoiceId
            ? { ...inv, status: 'completed', statusLabel: 'Paid', paidDate: todayStr }
            : inv
        ),
      },
    }));
  };

  const updateSettings = (updates) => {
    commit((prev) => ({
      ...prev,
      family: {
        ...prev.family,
        settings: { ...prev.family.settings, ...updates },
      },
    }));
  };

  return {
    familyProfile: {
      ...familyState.familyProfile,
      clientName: client.name,
      clientAge: client.age,
      clientAddress: client.address,
    },
    familyMembers: familyState.familyMembers,
    activeMember,
    isAdmin,
    nextVisit,
    visitsHistory,
    carePlan: {
      ...client.carePlan,
      personalCareNeeds: client.carePlan.personalCareInstructions,
    },
    careHistory,
    healthInsights,
    careRecordsDocs,
    careStatusFeed,
    familyVisibleIncidents,
    messageThreads,
    notifications: familyNotifications,
    invoices: familyState.invoices,
    settings: familyState.settings,
    sendFamilyMessage,
    markNotificationRead,
    markAllFamilyNotificationsRead,
    setActiveMember,
    toggleMemberPermission,
    payInvoice,
    updateSettings,
    resetDemo,
  };
}
