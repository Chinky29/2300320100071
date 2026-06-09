import { create } from "zustand";
import { Log } from "@/middleware/logging";

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  addNotification: (n) => {
    const newNotif = {
      ...n,
      id: generateId(),
      status: "unread",
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    }));
    Log("frontend", "info", "state", `New notification added: [${n.severity}] ${n.title}`);
  },

  markAsRead: (id) => {
    const notif = get().notifications.find((n) => n.id === id);
    if (!notif || notif.status === "read") return;
    set((state) => ({
      notifications: state.notifications.map((n) => n.id === id ? { ...n, status: "read" } : n),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
    Log("frontend", "debug", "state", `Notification ${id} marked as read`);
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, status: "read" })),
      unreadCount: 0,
    }));
    Log("frontend", "info", "state", "All notifications marked as read");
  },

  dismissNotification: (id) => {
    const notif = get().notifications.find((n) => n.id === id);
    const wasUnread = notif?.status === "unread";
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
      unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
    }));
    Log("frontend", "debug", "state", `Notification ${id} dismissed`);
  },

  clearAll: () => {
    const count = get().notifications.length;
    set({ notifications: [], unreadCount: 0 });
    Log("frontend", "info", "state", `All ${count} notifications cleared`);
  },
}));