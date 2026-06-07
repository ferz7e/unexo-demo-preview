import { create } from "zustand";
import { demoReports } from "../../mock/demoServices";
/* ============================================
   TYPES
============================================ */

/* ---- CREATE REPORT ---- */
export interface CreateReportDTO {
  id: number;
  description: string;
  reason: number;
}
/* ---- UPDATE STATUS REPORT---- */
type UpdateStatusReportDTO = {
  status: "pending" | "reviewing" | "resolved";
};
/* ============================================
   STORE STATE UNIFICADO
============================================ */

interface ReportState {
  /* ---- CREATE REPORT ---- */
  reportLoading: boolean;
  reportError: string | null;
  reportSuccess: boolean;

  postReport: (data: CreateReportDTO) => Promise<void>;
  resetReportState: () => void;

  /* ---- UPDATE STATUS REPORT---- */
  updateStatusReportLoading: boolean;
  updateStatusReportError: string | null;
  updateStatusReportSuccess: boolean;

  fetchUpdateStatusReport: (data: UpdateStatusReportDTO, id: string) => Promise<void>;
  resetUpdateStatusReportState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- CREATE REPORT ---- */
const initialReportState = {
  reportLoading: false,
  reportError: null,
  reportSuccess: false,
};

/* ---- UPDATE STATUS REPORT---- */
const initialUpdateStatusReportState = {
  updateStatusReportLoading: false,
  updateStatusReportError: null,
  updateStatusReportSuccess: false,
};

/* ============================================
   STORE ÚNICO
============================================ */

export const useReport = create<ReportState>((set) => ({
  ...initialReportState,
  ...initialUpdateStatusReportState,

  /* ---- CREATE REPORT ---- */

  postReport: async (data) => {
    set({
      reportLoading: true,
      reportError: null,
      reportSuccess: false,
    });

    try {
      await demoReports.create(data);
      set({
        reportLoading: false,
        reportSuccess: true,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al intentar generar un reporte";

      set({
        reportLoading: false,
        reportError: message,
      });
    }
  },

  /* ---- UPDATE STATUS REPORT---- */
  fetchUpdateStatusReport: async (status: UpdateStatusReportDTO, id: string) => {
    set({
      updateStatusReportLoading: true,
      updateStatusReportSuccess: false,
      updateStatusReportError: null,
    });

    try {
      await demoReports.updateStatus(status, id);

      set({
        updateStatusReportLoading: false,
        updateStatusReportSuccess: true,
      });
    } catch (err) {
      set({
        updateStatusReportError: err instanceof Error ? err.message : "Error al actualizar el reporte",
        updateStatusReportLoading: false,
        updateStatusReportSuccess: false,
      });
    }
  },

  /* ---- RESET ---- */

  resetReportState: () => set({ ...initialReportState }),
  resetUpdateStatusReportState: () => set({ ...initialUpdateStatusReportState }),
}));
