import { create } from "zustand";
import { Log } from "@/middleware/logging";
import { fetchNotifications } from "@/api/notificationsApi";

const TYPE_WEIGHT = { Placement: 3, Event: 2, Result: 1 };

function scoreNotification(n) {
  const weight = TYPE_WEIGHT[n.Type] ?? 0;
  const recency = new Date(n.Timestamp).getTime() / 1000;
  return weight * 1_000_000 + recency;
}

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  viewedIds: new Set(),
  isLoading: false,
  error: null,
  page: 1,
  limit: 20,
  activeType: "",
  priorityTopN: 10,

  loadNotifications: async ({ limit, page, notification_type } = {}) => {
    const state = get();
    const resolvedLimit = limit ?? state.limit;
    const resolvedPage = page ?? state.page;
    const resolvedType = notification_type ?? state.activeType;

    set({ isLoading: true, error: null });
    await Log("frontend", "info", "store", `Loading notifications page=${resolvedPage}`);
    try {
      const data = await fetchNotifications({ limit: resolvedLimit, page: resolvedPage, notification_type: resolvedType });
      set({
        notifications: data,
        isLoading: false,
        page: resolvedPage,
        limit: resolvedLimit,
        activeType: resolvedType,
      });
      await Log("frontend", "info", "store", `Loaded ${data.length} notifications`);
    } catch (err) {
      set({ error: err.message, isLoading: false });
      await Log("frontend", "error", "store", `Load failed: ${err.message}`);
    }
  },

  markViewed: (id) => {
    set((state) => {
      const next = new Set(state.viewedIds);
      next.add(id);
      return { viewedIds: next };
    });
    Log("frontend", "debug", "store", `Notification ${id} marked as viewed`);
  },

  markAllViewed: () => {
    set((state) => ({
      viewedIds: new Set(state.notifications.map((n) => n.ID)),
    }));
    Log("frontend", "info", "store", "All notifications marked as viewed");
  },

  getPriorityNotifications: (topN) => {
    const { notifications } = get();
    const scored = notifications.map((n) => ({ ...n, _score: scoreNotification(n) }));
    scored.sort((a, b) => b._score - a._score);
    return scored.slice(0, topN ?? get().priorityTopN);
  },

  setPriorityTopN: (n) => set({ priorityTopN: n }),
  setActiveType: (t) => set({ activeType: t }),
}));