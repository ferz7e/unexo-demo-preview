import { create } from "zustand";
import { demoLikes } from "../../mock/demoServices";

/* ============================================
   STORE STATE
============================================ */

interface LikeState {
  isLiked: boolean;
  loading: boolean;
  error: string | null;

  fetchLikeStatus: (id: number) => Promise<void>;
  toggleLike: (id: number) => Promise<void>;
}

/* ============================================
   STORE
============================================ */

export const useLike = create<LikeState>((set, get) => ({
  isLiked: false,
  loading: false,
  error: null,

  /* ---- LIKE STATUS ---- */
  fetchLikeStatus: async (id: number) => {
    set({ loading: true, error: null });

    try {
      const isLiked = await demoLikes.getStatus(id);

      set({
        isLiked,
        loading: false,
      });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al obtener like",
        loading: false,
      });
    }
  },

  /* ---- LIKE TOGGLE ---- */
  toggleLike: async (id: number) => {
    set({ loading: true, error: null });

    try {
      const prevLiked = get().isLiked;

      await demoLikes.toggle(id);

      // Solo actualiza isLiked real, sin tocar contador
      set({
        isLiked: !prevLiked,
        loading: false,
      });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Error al togglear like",
        loading: false,
      });
    }
  },
}));
