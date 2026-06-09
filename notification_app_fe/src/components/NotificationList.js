import React, { useEffect } from "react";
import {
  Box, Typography, ToggleButton, ToggleButtonGroup, Button,
  Paper, Chip, CircularProgress, Alert, Pagination
} from "@mui/material";
import { DoneAll as DoneAllIcon, Refresh as RefreshIcon } from "@mui/icons-material";
import { useNotificationStore } from "@/state/notificationStore";
import { Log } from "@/middleware/logging";

const TYPE_CONFIG = {
  "": { label: "All", color: "#1A73E8" },
  Placement: { label: "💼 Placements", color: "#1565C0" },
  Event: { label: "📅 Events", color: "#2E7D32" },
  Result: { label: "📊 Results", color: "#E65100" },
};

const TYPE_BADGE = {
  Placement: { bg: "#E3F2FD", color: "#1565C0" },
  Event: { bg: "#E8F5E9", color: "#2E7D32" },
  Result: { bg: "#FFF3E0", color: "#E65100" },
};

export default function NotificationList() {
  const { notifications, viewedIds, isLoading, error, activeType, page, loadNotifications, markViewed, markAllViewed, setActiveType } = useNotificationStore();

  const handleTypeChange = (_, newType) => {
    if (newType === null) return;
    setActiveType(newType);
    loadNotifications({ notification_type: newType, page: 1 });
    Log("frontend", "info", "component", `Filter changed to: ${newType || "all"}`);
  };

  const handlePageChange = (_, newPage) => {
    loadNotifications({ page: newPage });
  };

  const unviewedCount = notifications.filter((n) => !viewedIds.has(n.ID)).length;

  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #E0E0E0", backgroundColor: "#fff" }}>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6" fontWeight={700}>All Notifications</Typography>
          {unviewedCount > 0 && (
            <Chip label={`${unviewedCount} new`} size="small" sx={{ backgroundColor: "#E3F2FD", color: "#1565C0", fontWeight: 700 }} />
          )}
        </Box>
        <Box display="flex" gap={1}>
          {unviewedCount > 0 && (
            <Button size="small" startIcon={<DoneAllIcon />} onClick={markAllViewed} sx={{ color: "#1A73E8" }}>
              Mark all viewed
            </Button>
          )}
          <Button size="small" startIcon={<RefreshIcon />} onClick={() => loadNotifications()} sx={{ color: "#666" }}>
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Type Filter */}
      <ToggleButtonGroup value={activeType} exclusive onChange={handleTypeChange} size="small" sx={{ mb: 2, flexWrap: "wrap" }}>
        {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
          <ToggleButton key={type} value={type} sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.8rem",
            "&.Mui-selected": { backgroundColor: cfg.color + "18", color: cfg.color, borderColor: cfg.color + "44" } }}>
            {cfg.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {/* Error */}
      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      {/* Loading */}
      {isLoading && <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>}

      {/* Empty state */}
      {!isLoading && !error && notifications.length === 0 && (
        <Box textAlign="center" py={6}>
          <Typography variant="body1" color="text.secondary" fontWeight={500}>No notifications found.</Typography>
          <Typography variant="body2" color="text.disabled" mt={0.5}>Try a different filter or refresh.</Typography>
        </Box>
      )}

      {/* Notification Items */}
      {!isLoading && notifications.map((n) => {
        const isNew = !viewedIds.has(n.ID);
        const badge = TYPE_BADGE[n.Type] ?? { bg: "#F5F5F5", color: "#555" };
        return (
          <Box key={n.ID} onClick={() => markViewed(n.ID)}
            sx={{
              p: 2, mb: 1, borderRadius: 2, cursor: "pointer",
              border: `1px solid ${isNew ? "#1A73E833" : "#EEEEEE"}`,
              backgroundColor: isNew ? "#F8FBFF" : "#FAFAFA",
              transition: "all 0.15s",
              "&:hover": { backgroundColor: "#F0F4FF", borderColor: "#1A73E855" },
              position: "relative"
            }}>
            {isNew && <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, backgroundColor: "#1A73E8", borderRadius: "8px 0 0 8px" }} />}
            <Box display="flex" alignItems="flex-start" gap={1.5} pl={isNew ? 1 : 0}>
              <Box flex={1}>
                <Box display="flex" alignItems="center" gap={1} mb={0.5} flexWrap="wrap">
                  <Chip label={n.Type} size="small" sx={{ backgroundColor: badge.bg, color: badge.color, fontWeight: 700, fontSize: "0.7rem", height: 20 }} />
                  {isNew && <Chip label="NEW" size="small" sx={{ backgroundColor: "#E3F2FD", color: "#1565C0", fontWeight: 700, fontSize: "0.65rem", height: 18 }} />}
                </Box>
                <Typography variant="body2" fontWeight={isNew ? 600 : 400} sx={{ color: "#1A1A2E" }}>{n.Message}</Typography>
                <Typography variant="caption" color="text.disabled" mt={0.3} display="block">
                  {new Date(n.Timestamp).toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      })}

      {/* Pagination */}
      {!isLoading && notifications.length > 0 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination count={10} page={page} onChange={handlePageChange} color="primary" size="small" />
        </Box>
      )}
    </Paper>
  );
}