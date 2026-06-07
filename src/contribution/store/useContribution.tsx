import { create } from "zustand";
import { demoContributions } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */
/* ---- CONTRIBUTION ---- */
type GetContributionsByIdResponseDTO = {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  likesCount: number;
  downloadsCount: number;
  status: "active" | "suspended" | "deleted";
  type: {
    id: number;
    name: string;
  };
  faculty: {
    id: number;
    name: string;
  };
  degree: {
    id: number;
    name: string;
  };
  academicYear: {
    id: number;
    name: string;
  };
  subject: {
    id: number;
    name: string;
  };
  user: {
    id: number;
    name: string;
    profilePhoto: string | null;
    role: "user" | "admin" | "founder";
  };
};

/* ---- USER CONTRIBUTION ---- */
type GetContributionResponseDTO = {
  id: number;
  title: string;
  description: string;
  url: string;
  status: "active" | "suspended" | "deleted";
  isActive: boolean;
  likesCount: number;
  downloadsCount: number;
  createdAt: Date;
};

type UserContributionsMetaDTO = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/* ---- CREATE CONTRIBUTION ---- */
type CreateContributionDTO = {
  title: string;
  description: string;
  url: string;
  typeId: number;
  facultyId: number;
  degreeId: number;
  yearId: number;
  subjectId: number;
};
/* ---- UPDATE CONTRIBUTION ---- */

type UpdateContributionDTO = {
  title: string;
  description: string;
  isActive: boolean;
  url: string;
};
/* ---- UPDATE CONTRIBUTION ---- */
type UpdateStatusContributionDTO = {
  status: "active" | "suspended" | "deleted";
};

/* ============================================
   STORE STATE UNIFICADO
============================================ */
interface ContributionState {
  /* ---- CONTRIBUTION ---- */
  contributionData: GetContributionsByIdResponseDTO | null;
  contributionLoading: boolean;
  contributionError: string | null;

  fetchContribution: (id: string) => Promise<void>;
  resetContributionState: () => void;

  /* ---- USER CONTRIBUTIONS ---- */
  userContributionsData: GetContributionResponseDTO[] | null;
  userContributionsMeta: UserContributionsMetaDTO | null;
  userContributionsLoading: boolean;
  userContributionsSuccess: boolean;
  userContributionsError: string | null;

  fetchUserContributions: (page?: number) => Promise<void>;
  resetUserContributionsState: () => void;

  /* ---- DELETE CONTRIBUTIONS ---- */
  deleteContributionLoading: boolean;
  deleteContributionSuccess: boolean;
  deleteContributionError: string | null;

  fetchDeleteContribution: (id: number | null) => Promise<void>;
  resetDeleteContributionState: () => void;

  /* ----CREATE CONTRIBUTION ---- */
  createContributionLoading: boolean;
  createContributionSuccess: boolean;
  createContributionError: string | null;

  fetchCreateContribution: (data: CreateContributionDTO) => Promise<void>;
  resetCreateContributionState: () => void;

  /* ----UPDATE CONTRIBUTION ---- */
  updateContributionLoading: boolean;
  updateContributionSuccess: boolean;
  updateContributionError: string | null;

  fetchUpdateContribution: (data: UpdateContributionDTO, id: string) => Promise<void>;
  resetUpdateContributionState: () => void;

  /* ----UPDATE STATUS CONTRIBUTION ---- */
  updateStatusContributionLoading: boolean;
  updateStatusContributionSuccess: boolean;
  updateStatusContributionError: string | null;

  fetchUpdateStatusContribution: (data: UpdateStatusContributionDTO, id: string) => Promise<void>;
  resetUpdateStatusContributionState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- CONTRIBUTION ---- */
const initialContributionState = {
  contributionData: null,
  contributionLoading: false,
  contributionError: null,
};

/* ---- USER CONTRIBUTIONS ---- */
const initialUserContributionsState = {
  userContributionsData: null,
  userContributionsMeta: null,
  userContributionsLoading: false,
  userContributionsSuccess: false,
  userContributionsError: null,
};

/* ---- DELETE CONTRIBUTIONS ---- */
const initialDeleteContributionState = {
  deleteContributionLoading: false,
  deleteContributionSuccess: false,
  deleteContributionError: null,
};

/* ----CREATE CONTRIBUTION ---- */
const initialCreateContributionState = {
  createContributionLoading: false,
  createContributionSuccess: false,
  createContributionError: null,
};

/* ----UPDATE CONTRIBUTION ---- */
const initialUpdateContributionState = {
  updateContributionLoading: false,
  updateContributionSuccess: false,
  updateContributionError: null,
};
/* ----UPDATE STATUS CONTRIBUTION ---- */
const initialUpdateStatusContributionState = {
  updateStatusContributionLoading: false,
  updateStatusContributionSuccess: false,
  updateStatusContributionError: null,
};
/* ============================================
   STORE
============================================ */
export const useContribution = create<ContributionState>((set) => ({
  ...initialContributionState,
  ...initialUserContributionsState,
  ...initialDeleteContributionState,
  ...initialCreateContributionState,
  ...initialUpdateContributionState,
  ...initialUpdateStatusContributionState,

  /* ---- CONTRIBUTION ---- */
  fetchContribution: async (id: string) => {
    set({ contributionLoading: true, contributionError: null });

    try {
      const data: GetContributionsByIdResponseDTO = await demoContributions.getById(id);

      set({ contributionData: data, contributionLoading: false });
    } catch (err) {
      set({
        contributionError: err instanceof Error ? err.message : "Error al obtener la contribución",
        contributionLoading: false,
      });
    }
  },

  /* ---- USER CONTRIBUTIONS ---- */
  fetchUserContributions: async (page = 1) => {
    set({
      userContributionsLoading: true,
      userContributionsSuccess: false,
      userContributionsError: null,
    });

    try {
      const data = await demoContributions.getUserContributions(page);

      set({
        userContributionsData: data.data,
        userContributionsMeta: data.meta,
        userContributionsLoading: false,
        userContributionsSuccess: true,
      });
    } catch (err) {
      set({
        userContributionsError: err instanceof Error ? err.message : "Error al obtener las contribuciones",
        userContributionsLoading: false,
        userContributionsSuccess: false,
      });
    }
  },

  /* ---- DELETE CONTRIBUTIONS ---- */
  fetchDeleteContribution: async (id) => {
    set({ deleteContributionLoading: true, deleteContributionSuccess: false, deleteContributionError: null });

    try {
      await demoContributions.remove(id);

      set({
        deleteContributionLoading: false,
        deleteContributionSuccess: true,
      });
    } catch (err) {
      set({
        deleteContributionError: err instanceof Error ? err.message : "Error al eliminar la contribución",
        deleteContributionLoading: false,
        deleteContributionSuccess: false,
      });
    }
  },
  /* ----CREATE CONTRIBUTION ---- */

  fetchCreateContribution: async (data: CreateContributionDTO) => {
    set({ createContributionLoading: true, createContributionSuccess: false, createContributionError: null });

    try {
      await demoContributions.create(data);

      set({
        createContributionLoading: false,
        createContributionSuccess: true,
      });
    } catch (err) {
      set({
        createContributionError: err instanceof Error ? err.message : "Error al intentar crear la contribución",
        createContributionLoading: false,
        createContributionSuccess: false,
      });
    }
  },
  /* ---- UPDATE CONTRIBUTION ---- */
  fetchUpdateContribution: async (data: UpdateContributionDTO, id: string) => {
    set({
      updateContributionLoading: true,
      updateContributionSuccess: false,
      updateContributionError: null,
    });

    try {
      await demoContributions.update(data, id);

      set({
        updateContributionLoading: false,
        updateContributionSuccess: true,
      });
    } catch (err) {
      set({
        updateContributionError: err instanceof Error ? err.message : "Error al actualizar la contribución",
        updateContributionLoading: false,
        updateContributionSuccess: false,
      });
    }
  },
  /* ----UPDATE STATUS CONTRIBUTION ---- */
  fetchUpdateStatusContribution: async (status: UpdateStatusContributionDTO, id: string) => {
    set({
      updateStatusContributionLoading: true,
      updateStatusContributionSuccess: false,
      updateStatusContributionError: null,
    });

    try {
      await demoContributions.updateStatus(status, id);

      set({
        updateStatusContributionLoading: false,
        updateStatusContributionSuccess: true,
      });
    } catch (err) {
      set({
        updateStatusContributionError: err instanceof Error ? err.message : "Error al actualizar la contribución",
        updateStatusContributionLoading: false,
        updateStatusContributionSuccess: false,
      });
    }
  },

  /* ---- RESET STATE ---- */

  resetContributionState: () => set({ ...initialContributionState }),
  resetUserContributionsState: () => set({ ...initialUserContributionsState }),
  resetDeleteContributionState: () => set({ ...initialDeleteContributionState }),
  resetCreateContributionState: () => set({ ...initialCreateContributionState }),
  resetUpdateContributionState: () => set({ ...initialUpdateContributionState }),
  resetUpdateStatusContributionState: () => set({ ...initialUpdateStatusContributionState }),
}));
