import { useEffect } from "react";
import { useNotificationStore } from "@/state/notificationStore";
import { Log } from "@/middleware/logging";

export function useNotifications() {
  const store = useNotificationStore();

  useEffect(() => {
    Log("frontend", "debug", "hook", `useNotifications mounted — ${store.notifications.length} notifications in state`);
  }, []);

  return {
    notifications: store.notifications,
    unreadCount: store.unreadCount,
    isLoading: store.isLoading,
    addNotification: store.addNotification,
    markAsRead: store.markAsRead,
    markAllAsRead: store.markAllAsRead,
    dismissNotification: store.dismissNotification,
    clearAll: store.clearAll,
  };
}