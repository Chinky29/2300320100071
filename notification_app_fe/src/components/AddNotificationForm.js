import React, { useState, useEffect } from "react";
import { Box, Card, CardContent, Typography, TextField, Select, MenuItem, FormControl, InputLabel, Button, Grid } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { useNotifications } from "@/hooks/useNotifications";
import { Log } from "@/middleware/logging";

export default function AddNotificationForm() {
  const { addNotification } = useNotifications();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [severity, setSeverity] = useState("info");
  const [source, setSource] = useState("");

  useEffect(() => {
    Log("frontend", "debug", "component", "AddNotificationForm mounted");
  }, []);

  const handleSubmit = () => {
    if (!title.trim() || !body.trim()) {
      Log("frontend", "warn", "component", "Form submitted with empty title or body");
      return;
    }
    addNotification({ title: title.trim(), body: body.trim(), severity, source: source.trim() || undefined });
    Log("frontend", "info", "component", `Notification created: title="${title}", severity=${severity}`);
    setTitle(""); setBody(""); setSeverity("info"); setSource("");
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" fontWeight={600} mb={2}>Add Notification</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={8}>
            <TextField label="Title" fullWidth size="small" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notification title" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Severity</InputLabel>
              <Select value={severity} label="Severity" onChange={(e) => setSeverity(e.target.value)}>
                {["info", "success", "warning", "error"].map((s) => (
                  <MenuItem key={s} value={s} sx={{ textTransform: "capitalize" }}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField label="Message" fullWidth size="small" multiline rows={2} value={body} onChange={(e) => setBody(e.target.value)} placeholder="What happened?" />
          </Grid>
          <Grid item xs={12} sm={8}>
            <TextField label="Source (optional)" fullWidth size="small" value={source} onChange={(e) => setSource(e.target.value)} placeholder="e.g. auth-service" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button variant="contained" fullWidth startIcon={<AddIcon />} onClick={handleSubmit} disabled={!title.trim() || !body.trim()} sx={{ height: 40 }}>
              Add
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}