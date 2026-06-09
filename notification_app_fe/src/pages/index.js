import React, { useEffect } from "react";
import { Box, Container, Typography, Button, Badge } from "@mui/material";
import { NotificationsActive as BellIcon, Star as StarIcon } from "@mui/icons-material";
import { useRouter } from "next/router";
import AuthPanel from "@/components/AuthPanel";
import NotificationList from "@/components/NotificationList";
import { useNotificationStore } from "@/state/notificationStore";
import { Log } from "@/middleware/logging";

export default function Home() {
  const { notifications, viewedIds, loadNotifications } = useNotificationStore();
  const router = useRouter();
  const unviewedCount = notifications.filter((n) => !viewedIds.has(n.ID)).length;

  useEffect(() => {
    Log("frontend", "info", "page", "Home page mounted");
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F0F4F8", py: 4 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box sx={{ width: 44, height: 44, borderRadius: "12px", background: "linear-gradient(135deg, #1A73E8, #0D47A1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <BellIcon sx={{ color: "#fff", fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={700} lineHeight={1.2}>Campus Notifications</Typography>
              <Typography variant="body2" color="text.secondary">Placements · Events · Results</Typography>
            </Box>
          </Box>
          <Badge badgeContent={unviewedCount} color="error" max={99}>
            <Button variant="outlined" startIcon={<StarIcon />} onClick={() => router.push("/priority")}
              sx={{ borderRadius: 2, fontWeight: 600 }}>
              Priority Inbox
            </Button>
          </Badge>
        </Box>

        <AuthPanel onAuthenticated={() => loadNotifications()} />
        <NotificationList />
      </Container>
    </Box>
  );
}