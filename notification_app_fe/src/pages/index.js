import React, { useEffect } from "react";
import { Box, Container, Typography, Paper } from "@mui/material";
import { NotificationsActive as BellIcon } from "@mui/icons-material";
import AuthPanel from "@/components/AuthPanel";
import NotificationList from "@/components/NotificationList";
import AddNotificationForm from "@/components/AddNotificationForm";
import { Log } from "@/middleware/logging";

export default function Home() {
  useEffect(() => {
    Log("frontend", "info", "page", "Home page mounted");
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F5F7FA", py: 4 }}>
      <Container maxWidth="md">
        <Box display="flex" alignItems="center" gap={1.5} mb={4}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              backgroundColor: "#1A73E8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BellIcon sx={{ color: "#fff", fontSize: 24 }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={700} lineHeight={1.2}>
              Notification App
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage and monitor application notifications
            </Typography>
          </Box>
        </Box>

        <AuthPanel />

        <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: "1px solid #E8ECF0" }}>
          <NotificationList />
        </Paper>

        <AddNotificationForm />
      </Container>
    </Box>
  );
}