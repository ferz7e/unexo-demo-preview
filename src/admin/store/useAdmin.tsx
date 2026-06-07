import { create } from "zustand";
import { demoAdmin } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */

/* ---- GET ADMINS---- */
export type GetAdminResponseDTO = {
  id: number;
  email: string;
  name: string;
  logsCount: number;
};

export type GetAdminsResponseListDTO = GetAdminResponseDTO[];

/* ============================================
   STORE STATE
============================================ */
interface FounderState {
  /* ---- GET ADMINS---- */
  adminsData: GetAdminsResponseListDTO;
  adminsLoading: boolean;
  adminsError: string | null;
  adminsSuccess: boolean;

  getAdmins: () => Promise<void>;
  resetAdminsState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GET ADMINS---- */
const initialAdminsState = {
  adminsData: [],
  adminsLoading: false,
  adminsError: null,
  adminsSuccess: false,
};

/* ============================================
   STORE
============================================ */
export const useAdmin = create<FounderState>((set) => ({
  ...initialAdminsState,

  /* ---- GET ADMINS---- */
  getAdmins: async () => {
    set({ adminsLoading: true, adminsError: null });

    try {
      const data: GetAdminsResponseListDTO = await demoAdmin.listAdmins();

      set({
        adminsData: data,
        adminsLoading: false,
        adminsSuccess: true,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error al obtener los administradores";

      set({
        adminsError: message,
        adminsLoading: false,
        adminsSuccess: false,
      });
    }
  },

  resetAdminsState: () => set({ ...initialAdminsState }),
}));
