import { create } from "zustand";
import { demoAds } from "../../mock/demoServices";

/* ============================================
   TYPES
============================================ */
/* ---- UPDATE AD ---- */
export type UpdateAdDTO = {
  imageDesktop: string | null;
  imageMobile: string | null;
  targetUrl: string | null;
  isActive: boolean;
};

/* ---- GET ADS ---- */
export interface GetAdsResponseDTO {
  page: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
  slot: "sidebar" | "banner";
  order: number;
  imageDesktop?: string | null;
  imageMobile?: string | null;
  targetUrl?: string | null;
  adStatus?: "pending" | "active" | "expired" | "canceled" | null;
}

export type GetAdsResponseListDTO = GetAdsResponseDTO[];

/* ---- CREATE CONTRACT ---- */
export interface AddAdContractDTO {
  advertiserId: number;
  price: number;
}

/* ---- UPDATE CONTRACT ---- */
export interface UpdateAdContractDTO {
  status?: "pending" | "active" | "expired" | "canceled";
  price?: number;
}

/* ============================================
   STORE STATE
============================================ */
interface AdState {
  /* ---- UPDATE AD ---- */
  updateAdLoading: boolean;
  updateAdSuccess: boolean;
  updateAdError: string | null;
  updateAd: (data: UpdateAdDTO, id: number) => Promise<void>;
  resetUpdateAdState: () => void;

  /* ---- GET ADS ---- */
  ads: GetAdsResponseListDTO | null;
  getAdsLoading: boolean;
  getAdsSuccess: boolean;
  getAdsError: string | null;
  getAds: () => Promise<void>;
  resetGetAdsState: () => void;

  /* ---- CREATE CONTRACT ---- */
  createContractLoading: boolean;
  createContractSuccess: boolean;
  createContractError: string | null;
  createContract: (id: number, data: AddAdContractDTO) => Promise<void>;
  resetCreateContractState: () => void;

  /* ---- UPDATE CONTRACT ---- */
  updateContractLoading: boolean;
  updateContractSuccess: boolean;
  updateContractError: string | null;
  updateContract: (id: number, data: UpdateAdContractDTO) => Promise<void>;
  resetUpdateContractState: () => void;

  /* ---- EXTEND CONTRACT ---- */
  extendContractLoading: boolean;
  extendContractSuccess: boolean;
  extendContractError: string | null;
  extendContract: (id: number) => Promise<void>;
  resetExtendContractState: () => void;
}

/* ============================================
   INITIAL STATES
============================================ */
/* ---- UPDATE AD ---- */
const initialUpdateAdState = {
  updateAdLoading: false,
  updateAdSuccess: false,
  updateAdError: null,
};
/* ---- GET ADS ---- */
const initialGetAdsState = {
  ads: null,
  getAdsLoading: false,
  getAdsSuccess: false,
  getAdsError: null,
};
/* ---- CREATE CONTRACT ---- */
const initialCreateContractState = {
  createContractLoading: false,
  createContractSuccess: false,
  createContractError: null,
};
/* ---- UPDATE CONTRACT ---- */
const initialUpdateContractState = {
  updateContractLoading: false,
  updateContractSuccess: false,
  updateContractError: null,
};
/* ---- EXTEND CONTRACT ---- */
const initialExtendContractState = {
  extendContractLoading: false,
  extendContractSuccess: false,
  extendContractError: null,
};
/* ============================================
   STORE
============================================ */
export const useAd = create<AdState>((set) => ({
  ...initialUpdateAdState,
  ...initialGetAdsState,
  ...initialCreateContractState,
  ...initialUpdateContractState,
  ...initialExtendContractState,

  /* ---- UPDATE AD ---- */
  updateAd: async (data, id) => {
    set({
      updateAdLoading: true,
      updateAdSuccess: false,
      updateAdError: null,
    });

    try {
      await demoAds.update(data, id);

      set({
        updateAdLoading: false,
        updateAdSuccess: true,
      });
    } catch (err) {
      set({
        updateAdLoading: false,
        updateAdSuccess: false,
        updateAdError: err instanceof Error ? err.message : "Error al editar el anuncio",
      });
    }
  },

  /* ---- GET ADS ---- */
  getAds: async () => {
    set({
      getAdsLoading: true,
      getAdsSuccess: false,
      getAdsError: null,
    });

    try {
      const data = await demoAds.listPublic();

      set({
        ads: data,
        getAdsLoading: false,
        getAdsSuccess: true,
      });
    } catch (err) {
      set({
        getAdsLoading: false,
        getAdsSuccess: false,
        getAdsError: err instanceof Error ? err.message : "Error al obtener los anuncios",
      });
    }
  },

  /* ---- CREATE CONTRACT ---- */
  createContract: async (id, data) => {
    set({
      createContractLoading: true,
      createContractSuccess: false,
      createContractError: null,
    });

    try {
      await demoAds.createContract(id, data);

      set({
        createContractLoading: false,
        createContractSuccess: true,
      });
    } catch (err) {
      set({
        createContractLoading: false,
        createContractSuccess: false,
        createContractError: err instanceof Error ? err.message : "Error al intentar crear el contrato",
      });
    }
  },

  /* ---- UPDATE CONTRACT ---- */
  updateContract: async (id, data) => {
    set({
      updateContractLoading: true,
      updateContractSuccess: false,
      updateContractError: null,
    });

    try {
      await demoAds.updateContract(id, data);

      set({
        updateContractLoading: false,
        updateContractSuccess: true,
      });
    } catch (err) {
      set({
        updateContractLoading: false,
        updateContractSuccess: false,
        updateContractError: err instanceof Error ? err.message : "Error al intentar editar el contrato",
      });
    }
  },
  /* ---- EXTEND CONTRACT ---- */
  extendContract: async (id) => {
    set({
      extendContractLoading: true,
      extendContractSuccess: false,
      extendContractError: null,
    });

    try {
      await demoAds.extendContract(id);

      set({
        extendContractLoading: false,
        extendContractSuccess: true,
      });
    } catch (err) {
      set({
        extendContractLoading: false,
        extendContractSuccess: false,
        extendContractError: err instanceof Error ? err.message : "Error al intentar extender el contrato",
      });
    }
  },

  /* ---- RESETS ---- */
  resetUpdateAdState: () => set({ ...initialUpdateAdState }),
  resetGetAdsState: () => set({ ...initialGetAdsState }),
  resetCreateContractState: () => set({ ...initialCreateContractState }),
  resetUpdateContractState: () => set({ ...initialUpdateContractState }),
  resetExtendContractState: () => set({ ...initialExtendContractState }),
}));
