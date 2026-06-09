import React, { useEffect, useState } from "react";
import {
  Box, Container, Typography, Button, Slider, Paper,
  Chip, IconButton, Tooltip, Alert, CircularProgress
} from "@mui/material";
import { ArrowBack as BackIcon, Star as StarIcon, DoneAll as DoneAllIcon } from "@mui/icons-material";
import { useRouter } from "next/router";
import { useNotificationStore } from "@/state/notificationStore";
import { Log } from "@/middleware/logging";

const TYPE_CONFIG = {
  Placement: { color: "#1565C0", bg: "#E3F2FD", label: "💼 Placement", weight: 3 },
  Event:     { color: "#2E7D32", bg: "#E8F5E9", label: "📅 Event",     weight: 2 },
  Result:    { color: "#E65100", bg: "#FFF3E0", label: "📊 Result",    weight: 1 },
};

export default function PriorityPage() {
  const router = useRouter();
  const { getPriorityNotifications, priorityTopN, setPriorityTopN, viewedIds, markViewed, markAllViewed, isLoading, notifications } = useNotificationStore();
  const [topN, setTopN] = useState(priorityTopN);
  const priorityList = getPriorityNotifications(topN);

  useEffect(() => {
    Log("frontend", "info", "page", `Priority page mounted, topN=${topN}`);
  }, []);

  const handleApply = () => {
    setPriorityTopN(topN);
    Log("frontend", "info", "page", `Priority topN changed to ${topN}`);
  };

  if (notifications.length === 0 && !isLoading) {
    return (
      <Box sx={{ minHeight: "100vh", backgroundColor: "#F0F4F8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Box textAlign="center">
          <Typography variant="h6" color="text.secondary" mb={2}>No notifications loaded yet.</Typography>
          <Button variant="contained" onClick={() => router.push("/")}>Go to Home & Authenticate</Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F0F4F8", py: 4 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <IconButton onClick={() => router.push("/")} sx={{ border: "1px solid #E0E0E0", backgroundColor: "#fff" }}>
            <BackIcon />
          </IconButton>
          <Box flex={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <StarIcon sx={{ color: "#F9A825" }} />
              <Typography variant="h5" fontWeight={700}>Priority Inbox</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Top notifications ranked by importance + recency
            </Typography>
          </Box>
          {priorityList.some(n => !viewedIds.has(n.ID)) && (
            <Button size="small" startIcon={<DoneAllIcon />} onClick={markAllViewed} variant="outlined">
              Mark all viewed
            </Button>
          )}
        </Box>

        {/* Ranking Legend */}
        <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: 2, border: "1px solid #E0E0E0", backgroundColor: "#fff" }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" mb={1}>
            RANKING WEIGHTS
          </Typography>
          <Box display="flex" gap={1} flexWrap="wrap">
            {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
              <Chip key={type} label={`${cfg.label} — ${cfg.weight}pts`} size="small"
                sx={{ backgroundColor: cfg.bg, color: cfg.color, fontWeight: 600 }} />
            ))}
            <Chip label="+ Recency" size="small" sx={{ backgroundColor: "#F3E5F5", color: "#6A1B9A", fontWeight: 600 }} />
          </Box>
        </Paper>

        {/* Top N Slider */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 2, border: "1px solid #E0E0E0", backgroundColor: "#fff" }}>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
            <Typography variant="subtitle2" fontWeight={600}>Show top N notifications</Typography>
            <Typography variant="h6" fontWeight={700} color="primary">{topN}</Typography>
          </Box>
          <Slider value={topN} min={5} max={20} step={5} marks
            onChange={(_, v) => setTopN(v)}
            valueLabelDisplay="auto"
            sx={{ color: "#1A73E8" }}
          />
          <Box display="flex" justifyContent="flex-end" mt={1}>
            <Button variant="contained" size="small" onClick={handleApply} sx={{ borderRadius: 2 }}>
              Apply
            </Button>
          </Box>
        </Paper>

        {/* Priority List */}
        {isLoading ? (
          <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>
        ) : (
          priorityList.map((n, i) => {
            const cfg = TYPE_CONFIG[n.Type] ?? { color: "#555", bg: "#F5F5F5", label: n.Type };
            const isNew = !viewedIds.has(n.ID);
            return (
              <Paper key={n.ID} elevation={0} onClick={() => markViewed(n.ID)}
                sx={{
                  p: 2.5, mb: 1.5, borderRadius: 2, cursor: "pointer",
                  border: `1px solid ${isNew ? cfg.color + "55" : "#E0E0E0"}`,
                  backgroundColor: isNew ? cfg.bg + "88" : "#fff",
                  transition: "all 0.2s",
                  "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.1)", transform: "translateY(-1px)" },
                  position: "relative", overflow: "hidden"
                }}>
                {isNew && (
                  <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, backgroundColor: cfg.color, borderRadius: "8px 0 0 8px" }} />
                )}
                <Box display="flex" alignItems="flex-start" gap={2} pl={isNew ? 1 : 0}>
                  <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: cfg.bg, border: `2px solid ${cfg.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Typography variant="caption" fontWeight={700} sx={{ color: cfg.color }}>{i + 1}</Typography>
                  </Box>
                  <Box flex={1}>
                    <Box display="flex" alignItems="center" gap={1} mb={0.5} flexWrap="wrap">
                      <Chip label={cfg.label} size="small" sx={{ backgroundColor: cfg.bg, color: cfg.color, fontWeight: 700, fontSize: "0.7rem", height: 20 }} />
                      {isNew && <Chip label="NEW" size="small" sx={{ backgroundColor: "#E8F5E9", color: "#2E7D32", fontWeight: 700, fontSize: "0.65rem", height: 18 }} />}
                    </Box>
                    <Typography variant="body1" fontWeight={isNew ? 700 : 500} sx={{ color: "#1A1A2E" }}>
                      {n.Message}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      {new Date(n.Timestamp).toLocaleString()} · Score: {Math.round(n._score).toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            );
          })
        )}

        {priorityList.length === 0 && !isLoading && (
          <Alert severity="info" sx={{ borderRadius: 2 }}>No notifications to display. Go back and authenticate first.</Alert>
        )}
      </Container>
    </Box>
  );
}