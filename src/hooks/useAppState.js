import { MOCK_PROFILES } from '../data/mockData';
import {
  markAllNotificationsReadInState,
  useSharedPlatform,
} from './useSharedPlatform';

/**
 * Provides active profile and audience-scoped notifications from the shared platform store.
 */
export function useAppState(role = 'caregiver') {
  const { state, commit } = useSharedPlatform();

  const activeProfile =
    role === 'caregiver' ? state.caregivers[0] : MOCK_PROFILES.family;

  const notifications = state.notifications.filter((n) => n.audience === role);
  const unreadCount = notifications.filter((item) => item.unread).length;

  const markAllNotificationsRead = () => {
    commit((prev) => markAllNotificationsReadInState(prev, role));
  };

  return {
    role,
    activeProfile,
    notifications,
    unreadCount,
    markAllNotificationsRead,
  };
}
