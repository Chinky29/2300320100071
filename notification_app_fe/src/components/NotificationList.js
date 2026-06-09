import React, { useEffect, useState } from "react";
import { Box, Typography, Tabs, Tab, Button, Divider, CircularProgress } from "@mui/material";
import { DoneAll as DoneAllIcon, DeleteSweep as ClearIcon } from "@mui/icons-material";
import NotificationItem from "./NotificationItem";
import { useNotifications } from "@/hooks/useNotifications";
import { Log } from "@/middleware/logging";

export default function NotificationList() {
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead, dismissNotification, clearAll } = useNotifications();
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    Log("frontend", "info", "component", `NotificationList rendered: ${notifications.length} total, ${unreadCount} unread`);
  }, [notifications.length, unreadCount]);

  const filtered = notifications.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "unread") return n.status === "unread";
    return n.severity === activeTab;
  });

  return (
    <Box>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h6" fontWeight={700}>
          Notifications
          {unreadCount > 0 && (
            <Box component="span" sx={{ ml: 1, backgroundColor: "#1A73E8", color: "#fff", borderRadius: "12px", px: 1, py: 0.2, fontSize: "0.75rem", fontWeight: 700 }}>
              {unreadCount}
            </Box>
          )}
        </Typography>
        <Box display="flex" gap={1}>
          {unreadCount > 0 && <Button size="small" startIcon={<DoneAllIcon />} onClick={markAllAsRead} sx={{ color: "#1A73E8" }}>Mark all read</Button>}
          {notifications.length > 0 && <Button size="small" startIcon={<ClearIcon />} onClick={clearAll} sx={{ color: "#9AA5B4" }}>Clear all</Button>}
        </Box>
      </Box>

      <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} variant="scrollable" scrollButtons="auto" sx={{ mb: 2, "& .MuiTab-root": { minWidth: 70, fontSize: "0.8rem", textTransform: "none" } }}>
        {["all", "unread", "info", "success", "warning", "error"].map((t) => (
          <Tab key={t} value={t} label={t === "unread" ? `Unread (${unreadCount})` : t.charAt(0).toUpperCase() + t.slice(1)} />
        ))}
      </Tabs>

      <Divider sx={{ mb: 2 }} />

      {isLoading && <Box display="flex" justifyContent="center" py={4}><CircularProgress size={32} /></Box>}

      {!isLoading && filtered.length === 0 && (
        <Box textAlign="center" py={6}>
          <Typography variant="body1" color="text.secondary" fontWeight={500}>
            {activeTab === "unread" ? "All caught up!" : "No notifications here."}
          </Typography>
          <Typography variant="body2" color="text.disabled" mt={0.5}>
            {activeTab === "unread" ? "No unread notifications." : "Add one using the form below."}
          </Typography>
        </Box>
      )}

      {!isLoading && filtered.map((n) => (
        <NotificationItem key={n.id} notification={n} onMarkAsRead={markAsRead} onDismiss={dismissNotification} />
      ))}
    </Box>
  );
}