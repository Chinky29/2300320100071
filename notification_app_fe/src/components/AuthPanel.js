import React, { useEffect } from "react";
import { Box, Card, CardContent, Typography, Button, CircularProgress, Alert, Chip } from "@mui/material";
import { LockOpen as LoginIcon, Logout as LogoutIcon, CheckCircle as CheckIcon } from "@mui/icons-material";
import { useAuth } from "@/hooks/useAuth";
import { Log } from "@/middleware/logging";

export default function AuthPanel() {
  const { isAuthenticated, isLoading, error, login, logout } = useAuth();

  useEffect(() => {
    Log("frontend", "debug", "component", `AuthPanel mounted, isAuthenticated=${isAuthenticated}`);
  }, [isAuthenticated]);

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
          <Box>
            <Typography variant="h6" fontWeight={600} mb={0.5}>Authentication</Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Chip
                icon={isAuthenticated ? <CheckIcon /> : undefined}
                label={isAuthenticated ? "Authenticated" : "Not authenticated"}
                color={isAuthenticated ? "success" : "default"}
                size="small"
                variant="outlined"
              />
              {isAuthenticated && (
                <Typography variant="caption" color="text.secondary">
                  Bearer token stored in localStorage
                </Typography>
              )}
            </Box>
          </Box>

          {!isAuthenticated ? (
            <Button
              variant="contained"
              startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : <LoginIcon />}
              onClick={login}
              disabled={isLoading}
            >
              {isLoading ? "Authenticating…" : "Get Token"}
            </Button>
          ) : (
            <Button variant="outlined" color="error" startIcon={<LogoutIcon />} onClick={logout}>
              Logout
            </Button>
          )}
        </Box>

        {error && <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>{error}</Alert>}

        {!isAuthenticated && !error && (
          <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
            Fill in your credentials in <code>.env.local</code> then click <strong>Get Token</strong>.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}