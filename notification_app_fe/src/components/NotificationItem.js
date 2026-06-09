import React, { useEffect } from "react";
import { Box, Card, CardContent, Typography, IconButton, Chip, Tooltip, alpha } from "@mui/material";
import { Close as CloseIcon, DoneAll as DoneAllIcon, InfoOutlined as InfoIcon, CheckCircleOutline as SuccessIcon, WarningAmberOutlined as WarnIcon, ErrorOutline as ErrorIcon } from "@mui/icons-material";
import { Log } from "@/middleware/logging";

const SEVERITY_COLORS = { info: "#0288D1", success: "#388E3C", warning: "#F57C00", error: "#D32F2F" };
const SEVERITY_ICONS = { info: <InfoIcon />, success: <SuccessIcon />, warning: <WarnIcon />, error: <ErrorIcon /> };

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function NotificationItem({ notification, onMarkAsRead, onDismiss }) {
  const { id, title, body, status, severity, timestamp, source } = notification;
  const color = SEVERITY_COLORS[severity];
  const isUnread = status === "unread";

  useEffect(() => {
    Log("frontend", "debug", "component", `NotificationItem rendered: id=${id}, severity=${severity}, status=${status}`);
  }, [id, severity, status]);

  return (
    <Card sx={{ mb: 1.5, border: `1px solid ${isUnread ? alpha(color, 0.35) : "#E8ECF0"}`, backgroundColor: isUnread ? alpha(color, 0.04) : "#FFFFFF", transition: "all 0.2s ease", "&:hover": { boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }, position: "relative", overflow: "visible" }}>
      {isUnread && (
        <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, backgroundColor: color, borderRadius: "16px 0 0 16px" }} />
      )}
      <CardContent sx={{ pl: isUnread ? 3 : 2, pr: 1, py: "12px !important" }}>
        <Box display="flex" alignItems="flex-start" gap={1.5}>
          <Box sx={{ color, mt: 0.3, flexShrink: 0 }}>{SEVERITY_ICONS[severity]}</Box>
          <Box flex={1} minWidth={0}>
            <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={0.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: isUnread ? 700 : 500, color: "#1A1A2E" }}>{title}</Typography>
              <Chip label={severity} size="small" sx={{ backgroundColor: alpha(color, 0.12), color, fontWeight: 600, fontSize: "0.7rem", height: 20 }} />
            </Box>
            <Typography variant="body2" sx={{ mb: 1, color: "#5F6B7A" }}>{body}</Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="caption" sx={{ color: "#9AA5B4" }}>{formatTime(timestamp)}</Typography>
              {source && <><Typography variant="caption" sx={{ color: "#C8D0DA" }}>·</Typography><Typography variant="caption" sx={{ color: "#9AA5B4" }}>{source}</Typography></>}
            </Box>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5} flexShrink={0}>
            {isUnread && (
              <Tooltip title="Mark as read">
                <IconButton size="small" onClick={() => onMarkAsRead(id)} sx={{ color, "&:hover": { backgroundColor: alpha(color, 0.1) } }}>
                  <DoneAllIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="Dismiss">
              <IconButton size="small" onClick={() => onDismiss(id)} sx={{ color: "#9AA5B4", "&:hover": { color: "#D32F2F" } }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}