import { create } from "zustand";
import { demoSavedContributions } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */
type SavedContributionResponseDTO = {
  id: number;
  userId: number;
  contributionId: number;
  savedAt: Date;
  contribution: {
    title: string;
    description: string;
    status: "active" | "suspended" | "deleted";
    type: { name: string };
    user: { name: string };
  };
};

type UserSavedContributionsMetaDTO = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/* ============================================
   STORE STATE
============================================ */
interface SavedState {
  /* SAVED */
  isSaved: boolean;
  loading: boolean;
  error: string | null;
  toggleSavedSuccess: boolean;

  fetchSavedStatus: (id: number) => Promise<void>;
  toggleSaved: (id: number) => Promise<void>;
  resetSavedState: () => void;

  /* USER SAVED CONTRIBUTIONS */
  userSavedContributionsData: SavedContributionResponseDTO[] | null;
  userSavedContributionsMeta: UserSavedContributionsMetaDTO | null;
  userSavedContributionsLoading: boolean;
  userSavedContributionsSuccess: boolean;
  userSavedContributionsError: string | null;

  fetchUserSavedContributions: (page?: number) => Promise<void>;
  resetUserSavedContributionsState: () => void;

  /* DELETE SAVED CONTRIBUTION */
  deleteSavedContributionLoading: boolean;
  deleteSavedContributionSuccess: boolean;
  deleteSavedContributionError: string | null;

  deleteSavedContribution: (id: number) => Promise<void>;
  resetDeleteSavedContributionState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
/* SAVED */
const initialSavedState = {
  isSaved: false,
  loading: false,
  error: null as string | null,
  toggleSavedSuccess: false,
};
/* USER SAVED CONTRIBUTIONS */
const initialUserSavedContributionsState = {
  userSavedContributionsData: null as SavedContributionResponseDTO[] | null,
  userSavedContributionsMeta: null as UserSavedContributionsMetaDTO | null,
  userSavedContributionsLoading: false,
  userSavedContributionsSuccess: false,
  userSavedContributionsError: null as string | null,
};

/* DELETE SAVED CONTRIBUTION */
const initialDeleteSavedContributionState = {
  deleteSavedContributionLoading: false,
  deleteSavedContributionSuccess: false,
  deleteSavedContributionError: null as string | null,
};

/* ============================================
   STORE
============================================ */
export const useSavedContribution = create<SavedState>((set, get) => ({
  ...initialSavedState,
  ...initialUserSavedContributionsState,
  ...initialDeleteSavedContributionState,

  /* ---- SAVED ---- */

  fetchSavedStatus: async (id: number) => {
    set({ loading: true });

    try {
      const isSaved = await demoSavedContributions.getStatus(id);

      set({
        isSaved,
        loading: false,
      });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al obtener estado de guardado",
        loading: false,
      });
    }
  },

  toggleSaved: async (id: number) => {
    set({ loading: true, toggleSavedSuccess: false });

    const prevSaved = get().isSaved;
    const newSaved = !prevSaved;

    try {
      await demoSavedContributions.toggle(id);

      set({
        isSaved: newSaved,
        loading: false,
        toggleSavedSuccess: true,
      });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al togglear guardado",
        loading: false,
      });
    }
  },

  /* ---- USER SAVED CONTRIBUTIONS ---- */

  fetchUserSavedContributions: async (page = 1) => {
    set({
      userSavedContributionsLoading: true,
      userSavedContributionsError: null,
      userSavedContributionsSuccess: false,
    });

    try {
      const data = await demoSavedContributions.list(page);

      set({
        userSavedContributionsData: data.data,
        userSavedContributionsMeta: data.meta,
        userSavedContributionsLoading: false,
        userSavedContributionsSuccess: true,
      });
    } catch (err) {
      set({
        userSavedContributionsError: err instanceof Error ? err.message : "Error al obtener contribuciones guardadas",
        userSavedContributionsLoading: false,
        userSavedContributionsSuccess: false,
      });
    }
  },

  /* ---- DELETE SAVED CONTRIBUTION ---- */

  deleteSavedContribution: async (id: number) => {
    set({
      deleteSavedContributionLoading: true,
      deleteSavedContributionError: null,
      deleteSavedContributionSuccess: false,
    });

    try {
      await demoSavedContributions.remove(id);

      set({
        deleteSavedContributionLoading: false,
        deleteSavedContributionSuccess: true,
        isSaved: false,
      });
    } catch (err) {
      set({
        deleteSavedContributionError: err instanceof Error ? err.message : "Error al borrar contribución guardada",
        deleteSavedContributionLoading: false,
      });
    }
  },

  /* ---- RESET ---- */

  resetSavedState: () => set({ ...initialSavedState }),
  resetUserSavedContributionsState: () => set({ ...initialUserSavedContributionsState }),
  resetDeleteSavedContributionState: () => set({ ...initialDeleteSavedContributionState }),
}));
