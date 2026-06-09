import { API_BASE, AUTH_CONFIG } from "@/config/auth";
import { Log } from "@/middleware/logging";

export async function getAccessToken() {
  const res = await fetch(`${API_BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: AUTH_CONFIG.email,
      name: AUTH_CONFIG.name,
      rollNo: AUTH_CONFIG.rollNo,
      accessCode: AUTH_CONFIG.accessCode,
      clientID: AUTH_CONFIG.clientID,
      clientSecret: AUTH_CONFIG.clientSecret,
    }),
  });
  if (!res.ok) throw new Error(`Auth failed: ${res.status}`);
  const data = await res.json();
  if (typeof window !== "undefined") {
    localStorage.setItem("access_token", data.access_token);
  }
  return data.access_token;
}

export async function fetchNotifications({ limit = 20, page = 1, notification_type = "" } = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
  if (!token) throw new Error("Not authenticated");

  let url = `${API_BASE}/notifications?limit=${limit}&page=${page}`;
  if (notification_type) url += `&notification_type=${notification_type}`;

  await Log("frontend", "info", "api", `Fetching notifications limit=${limit} page=${page} type=${notification_type || "all"}`);

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    await Log("frontend", "error", "api", `Failed to fetch notifications: ${res.status}`);
    throw new Error(`Fetch failed: ${res.status}`);
  }
  const data = await res.json();
  await Log("frontend", "info", "api", `Received ${data.notifications.length} notifications`);
  return data.notifications || [];
}