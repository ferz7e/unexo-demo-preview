import { create } from "zustand";
import { useAuth } from "../../auth/stores/useAuth";
import { demoUsers } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */
/* ---- UPDATE NAME ---- */
type UpdateNameRequest = {
  name: string;
};

type SessionDataResponseDTO = {
  id: number;
  name: string;
  email: string;
  profilePhoto: string | null;
  role: string;
  points: number;
  strikes: number;
};

/* ---- UPDATE PASSWORD ---- */
type UpdatePasswordRequest = {
  newPassword: string;
  confirmPassword: string;
};
/* ---- TOGGLE BANNED EMAIL ---- */
type ToggleBannedEmailRequest = {
  email: string;
};

/* ============================================
   STORE STATE UNIFICADO
============================================ */
interface UserState {
  /* ---- UPDATE NAME ---- */
  nameLoading: boolean;
  nameError: string | null;
  nameSuccess: boolean;
  fetchUpdateName: (data: UpdateNameRequest) => Promise<{
    success: boolean;
    data?: SessionDataResponseDTO | null;
    error?: string;
  }>;
  resetNameState: () => void;

  /* ---- UPDATE PASSWORD ---- */
  updatePasswordLoading: boolean;
  updatePasswordError: string | null;
  updatePasswordSuccess: boolean;
  fetchUpdatePassword: (data: UpdatePasswordRequest) => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetUpdatePasswordState: () => void;

  /* ---- DELETE ACCOUNT ---- */
  deleteAccountLoading: boolean;
  deleteAccountError: string | null;
  deleteAccountSuccess: boolean;
  fetchDeleteAccount: () => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetDeleteAccountState: () => void;

  /* ---- DELETE ACCOUNT BY ADMIN ---- */
  deleteUserByAdminLoading: boolean;
  deleteUserByAdminError: string | null;
  deleteUserByAdminSuccess: boolean;
  fetchDeleteUserByAdmin: (id: number | null) => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetDeleteUserByAdminState: () => void;

  /* ---- ADD STRIKE ---- */
  addStrikeLoading: boolean;
  addStrikeError: string | null;
  addStrikeSuccess: boolean;
  fetchAddStrike: (id: number | null) => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetAddStrikeState: () => void;

  /* ---- REMOVE STRIKE ---- */
  removeStrikeLoading: boolean;
  removeStrikeError: string | null;
  removeStrikeSuccess: boolean;
  fetchRemoveStrike: (id: number | null) => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetRemoveStrikeState: () => void;

  /* ---- UPDATE NEXOPOINTS---- */
  updateNexopointsLoading: boolean;
  updateNexopointsError: string | null;
  updateNexopointsSuccess: boolean;

  fetchUpdateNexopoints: (
    id: number,
    points: number,
  ) => Promise<{
    success: boolean;
    error?: string;
  }>;
  resetUpdateNexopointsState: () => void;

  /* ---- ADD ADMIN ROLE ---- */
  addAdminRoleLoading: boolean;
  addAdminRoleError: string | null;
  addAdminRoleSuccess: boolean;
  patchAddAdminRole: (email: string) => Promise<{
    success: boolean;
    error?: string;
  }>;

  resetAddAdminRoleState: () => void;

  /* ---- REMOVE ADMIN ROLE ---- */
  removeAdminRoleLoading: boolean;
  removeAdminRoleError: string | null;
  removeAdminRoleSuccess: boolean;
  patchRemoveAdminRole: (email: string) => Promise<{
    success: boolean;
    error?: string;
  }>;

  resetRemoveAdminRoleState: () => void;

  /* ---- TOGGLE BANNED EMAIL ---- */
  toggleBannedEmailLoading: boolean;
  toggleBannedEmailError: string | null;
  toggleBannedEmailSuccess: boolean;

  fetchToggleBannedEmail: (data: ToggleBannedEmailRequest) => Promise<{
    success: boolean;
    error?: string;
  }>;

  resetToggleBannedEmailState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
/* ---- UPDATE NAME ---- */
const initialNameState = {
  nameLoading: false,
  nameError: null,
  nameSuccess: false,
};
/* ---- UPDATE PASSWORD ---- */
const initialUpdatePasswordState = {
  updatePasswordLoading: false,
  updatePasswordError: null,
  updatePasswordSuccess: false,
};
/* ---- DELETE ACCOUNT ---- */
const initialDeleteAccountState = {
  deleteAccountLoading: false,
  deleteAccountError: null,
  deleteAccountSuccess: false,
};
/* ---- DELETE ACCOUNT BY ADMIN ---- */
const initialDeleteUserByAdminState = {
  deleteUserByAdminLoading: false,
  deleteUserByAdminError: null,
  deleteUserByAdminSuccess: false,
};
/* ---- ADD STRIKE ---- */
const initialAddStrikeState = {
  addStrikeLoading: false,
  addStrikeError: null,
  addStrikeSuccess: false,
};
/* ---- REMOVE STRIKE ---- */
const initialRemoveStrikeState = {
  removeStrikeLoading: false,
  removeStrikeError: null,
  removeStrikeSuccess: false,
};
/* ---- UPDATE NEXOPOINTS---- */
const initialUpdateNexopointsState = {
  updateNexopointsLoading: false,
  updateNexopointsError: null,
  updateNexopointsSuccess: false,
};
/* ---- ADD ADMIN ROLE ---- */
const initialAddAdminRoleState = {
  addAdminRoleLoading: false,
  addAdminRoleError: null,
  addAdminRoleSuccess: false,
};
/* ---- REMOVE ADMIN ROLE ---- */
const initialRemoveAdminRoleState = {
  removeAdminRoleLoading: false,
  removeAdminRoleError: null,
  removeAdminRoleSuccess: false,
};
/* ---- TOGGLE BANNED EMAIL ---- */
const initialToggleBannedEmailState = {
  toggleBannedEmailLoading: false,
  toggleBannedEmailError: null as string | null,
  toggleBannedEmailSuccess: false,
};

/* ============================================
   STORE
============================================ */
export const useUser = create<UserState>()((set) => ({
  ...initialNameState,
  ...initialUpdatePasswordState,
  ...initialDeleteAccountState,
  ...initialDeleteUserByAdminState,
  ...initialAddStrikeState,
  ...initialRemoveStrikeState,
  ...initialUpdateNexopointsState,
  ...initialAddAdminRoleState,
  ...initialRemoveAdminRoleState,
  ...initialToggleBannedEmailState,

  /* ---- UPDATE NAME ---- */

  fetchUpdateName: async (data: UpdateNameRequest) => {
    set({
      nameLoading: true,
      nameError: null,
      nameSuccess: false,
    });

    try {
      const updatedUser: SessionDataResponseDTO = await demoUsers.updateName(data);
      useAuth.getState().setUser(updatedUser);

      set({
        nameLoading: false,
        nameSuccess: true,
        nameError: null,
      });

      return { success: true, data: updatedUser };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al actualizar el nombre";

      set({
        nameLoading: false,
        nameError: message,
        nameSuccess: false,
      });

      return { success: false, error: message };
    }
  },

  /* ---- UPDATE PASSWORD ---- */

  fetchUpdatePassword: async (data: UpdatePasswordRequest) => {
    set({
      updatePasswordLoading: true,
      updatePasswordSuccess: false,
      updatePasswordError: null,
    });

    try {
      await demoUsers.updatePassword(data);
      set({
        updatePasswordLoading: false,
        updatePasswordSuccess: true,
        updatePasswordError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar actualizar la contraseña";

      set({
        updatePasswordLoading: false,
        updatePasswordError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- DELETE ACCOUNT ---- */

  fetchDeleteAccount: async () => {
    set({
      deleteAccountLoading: true,
      deleteAccountSuccess: false,
      deleteAccountError: null,
    });

    try {
      await demoUsers.deleteOwnAccount();
      set({
        deleteAccountLoading: false,
        deleteAccountSuccess: true,
        deleteAccountError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar borrar la cuenta";

      set({
        deleteAccountLoading: false,
        deleteAccountError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- DELETE ACCOUNT BY ADMIN ---- */

  fetchDeleteUserByAdmin: async (id) => {
    set({
      deleteUserByAdminLoading: true,
      deleteUserByAdminSuccess: false,
      deleteUserByAdminError: null,
    });

    try {
      await demoUsers.deleteByAdmin(id);
      set({
        deleteUserByAdminLoading: false,
        deleteUserByAdminSuccess: true,
        deleteUserByAdminError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar borrar la cuenta";

      set({
        deleteUserByAdminLoading: false,
        deleteUserByAdminError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- ADD STRIKE ---- */

  fetchAddStrike: async (id) => {
    set({
      addStrikeLoading: true,
      addStrikeSuccess: false,
      addStrikeError: null,
    });

    try {
      await demoUsers.addStrike(id);
      set({
        addStrikeLoading: false,
        addStrikeSuccess: true,
        addStrikeError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar agregar un strike";

      set({
        addStrikeLoading: false,
        addStrikeError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- REMOVE STRIKE ---- */

  fetchRemoveStrike: async (id) => {
    set({
      removeStrikeLoading: true,
      removeStrikeSuccess: false,
      removeStrikeError: null,
    });

    try {
      await demoUsers.removeStrike(id);
      set({
        removeStrikeLoading: false,
        removeStrikeSuccess: true,
        removeStrikeError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar remover un strike";

      set({
        removeStrikeLoading: false,
        removeStrikeError: message,
      });

      return { success: false, error: message };
    }
  },
  /* ---- UPDATE NEXOPOINTS ---- */
  fetchUpdateNexopoints: async (id, points) => {
    set({
      updateNexopointsLoading: true,
      updateNexopointsSuccess: false,
      updateNexopointsError: null,
    });

    try {
      await demoUsers.updatePoints(id, points);
      set({
        updateNexopointsLoading: false,
        updateNexopointsSuccess: true,
        updateNexopointsError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar actualizar los Nexopoints";

      set({
        updateNexopointsLoading: false,
        updateNexopointsError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- ADD ADMIN ROLE ---- */

  patchAddAdminRole: async (email: string) => {
    set({
      addAdminRoleLoading: true,
      addAdminRoleSuccess: false,
      addAdminRoleError: null,
    });

    try {
      await demoUsers.addAdminRole(email);
      set({
        addAdminRoleLoading: false,
        addAdminRoleSuccess: true,
        addAdminRoleError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar agregar el rol de administrador";

      set({
        addAdminRoleLoading: false,
        addAdminRoleError: message,
      });

      return { success: false, error: message };
    }
  },

  /* ---- REMOVE ADMIN ROLE ---- */

  patchRemoveAdminRole: async (email: string) => {
    set({
      removeAdminRoleLoading: true,
      removeAdminRoleSuccess: false,
      removeAdminRoleError: null,
    });

    try {
      await demoUsers.removeAdminRole(email);
      set({
        removeAdminRoleLoading: false,
        removeAdminRoleSuccess: true,
        removeAdminRoleError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar agregar el rol de administrador";

      set({
        removeAdminRoleLoading: false,
        removeAdminRoleError: message,
      });

      return { success: false, error: message };
    }
  },
  /* ---- TOGGLE BANNED EMAIL ---- */
  fetchToggleBannedEmail: async (data: ToggleBannedEmailRequest) => {
    set({
      toggleBannedEmailLoading: true,
      toggleBannedEmailError: null,
      toggleBannedEmailSuccess: false,
    });

    try {
      await demoUsers.toggleBannedEmail(data);
      set({
        toggleBannedEmailLoading: false,
        toggleBannedEmailSuccess: true,
        toggleBannedEmailError: null,
      });
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al alternar el email baneado";

      set({
        toggleBannedEmailLoading: false,
        toggleBannedEmailError: message,
      });
      return { success: false, error: message };
    }
  },

  /* ---- RESET STATE ---- */

  resetNameState: () => set({ ...initialNameState }),
  resetUpdatePasswordState: () => set({ ...initialUpdatePasswordState }),
  resetDeleteAccountState: () => set({ ...initialDeleteAccountState }),
  resetDeleteUserByAdminState: () => set({ ...initialDeleteUserByAdminState }),
  resetAddStrikeState: () => set({ ...initialAddStrikeState }),
  resetRemoveStrikeState: () => set({ ...initialRemoveStrikeState }),
  resetUpdateNexopointsState: () => {
    set({ ...initialUpdateNexopointsState });
  },
  resetAddAdminRoleState: () => set({ ...initialAddAdminRoleState }),
  resetRemoveAdminRoleState: () => set({ ...initialRemoveAdminRoleState }),
  resetToggleBannedEmailState: () => set({ ...initialToggleBannedEmailState }),
}));
