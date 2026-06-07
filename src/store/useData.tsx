import { create } from "zustand";
import { demoData } from "../mock/demoServices";

/* ============================================
   TYPES
============================================ */

export type GetStaticDataResponseDTO = {
  types: { id: number; name: string }[];
  faculties: { id: number; name: string }[];
  degrees: { id: number; name: string; facultyId: number }[];
  years: { id: number; name: string; degreeId: number }[];
  subjects: { id: number; name: string; yearId: number }[];
};

/* ============================================
   STORE STATE
============================================ */

interface DataState {
  staticData: GetStaticDataResponseDTO | null;
  staticDataLoading: boolean;
  staticDataError: string | null;
  staticDataSuccess: boolean;

  fetchStaticData: () => Promise<void>;
}

/* ============================================
   INITIAL STATE
============================================ */

const initialStaticDataState: Omit<DataState, "fetchStaticData"> = {
  staticData: null,
  staticDataLoading: false,
  staticDataSuccess: false,
  staticDataError: null,
};

/* ============================================
   STORE
============================================ */

export const useData = create<DataState>((set) => ({
  ...initialStaticDataState,

  fetchStaticData: async () => {
    set({ staticDataLoading: true, staticDataError: null, staticDataSuccess: false });

    try {
      const data: GetStaticDataResponseDTO = await demoData.getStaticData();

      set({
        staticData: data,
        staticDataLoading: false,
        staticDataSuccess: true,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error al obtener datos estaticos";

      set({
        staticDataError: message,
        staticDataLoading: false,
        staticDataSuccess: false,
      });
    }
  },
}));
