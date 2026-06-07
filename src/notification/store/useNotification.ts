import { create } from "zustand";
import { demoNotifications } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */

/* ---- GET USER NOTIFICATIONS ---- */
type GetUserNotificationsResponseDTO = {
  id: number;
  message: string;
  notificationTypeId: number;
  createdAt: Date;
};
export type GetUserNotificationsListResponseDTO = GetUserNotificationsResponseDTO[];

/* ============================================
   STORE 
============================================ */

interface NotificationState {
  /* ---- GET USER NOTIFICATIONS ---- */
  getUserNotificationsData: GetUserNotificationsListResponseDTO | null;
  getUserNotificationsLoading: boolean;
  getUserNotificationsSuccess: boolean;
  getUserNotificationsError: string | null;

  fetchUserNotifications: () => Promise<void>;
  resetGetUserNotificationsState: () => void;

  /* ----UPDATE VISIBILITY CONTRIBUTION ---- */
  updateVisibilityNotificationLoading: boolean;
  updateVisibilityNotificationSuccess: boolean;
  updateVisibilityNotificationError: string | null;

  fetchUpdateVisibilityNotification: (id: string) => Promise<void>;
  resetUpdateVisibilityNotificationState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GET USER NOTIFICATIONS ---- */
const initialGetUserNotificationsState = {
  getUserNotificationsData: null,
  getUserNotificationsLoading: false,
  getUserNotificationsSuccess: false,
  getUserNotificationsError: null,
};
/* ----UPDATE VISIBILITY CONTRIBUTION ---- */
const initialUpdateVisibilityNotificationState = {
  updateVisibilityNotificationLoading: false,
  updateVisibilityNotificationSuccess: false,
  updateVisibilityNotificationError: null,
};

/* ============================================
   STORE
============================================ */
export const useNotifications = create<NotificationState>((set) => ({
  ...initialGetUserNotificationsState,
  ...initialUpdateVisibilityNotificationState,

  /* ---- GET USER NOTIFICATIONS ---- */
  fetchUserNotifications: async () => {
    set({
      getUserNotificationsLoading: true,
      getUserNotificationsSuccess: false,
      getUserNotificationsError: null,
    });

    try {
      const data: GetUserNotificationsListResponseDTO = await demoNotifications.list();

      set({
        getUserNotificationsData: data,
        getUserNotificationsLoading: false,
        getUserNotificationsSuccess: true,
      });
    } catch (err) {
      set({
        getUserNotificationsError: err instanceof Error ? err.message : "Error al obtener las notificaciónes",
        getUserNotificationsLoading: false,
        getUserNotificationsSuccess: false,
      });
    }
  },
  /* ----UPDATE VISIBILITY CONTRIBUTION ---- */

  fetchUpdateVisibilityNotification: async (id: string) => {
    set({
      updateVisibilityNotificationLoading: true,
      updateVisibilityNotificationSuccess: false,
      updateVisibilityNotificationError: null,
    });

    try {
      await demoNotifications.hide(id);

      set({
        updateVisibilityNotificationLoading: false,
        updateVisibilityNotificationSuccess: true,
      });
    } catch (err) {
      set({
        updateVisibilityNotificationError: err instanceof Error ? err.message : "Error al actualizar la notificación",
        updateVisibilityNotificationLoading: false,
        updateVisibilityNotificationSuccess: false,
      });
    }
  },

  /* ---- RESET STATE ---- */
  resetGetUserNotificationsState: () => set({ ...initialGetUserNotificationsState }),
  resetUpdateVisibilityNotificationState: () => set({ ...initialUpdateVisibilityNotificationState }),
}));
