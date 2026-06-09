import { API_BASE, AUTH_CONFIG } from "@/config/auth";

export async function authenticate(payload) {
  const res = await fetch(`${API_BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Authentication failed (${res.status}): ${err}`);
  }

  return res.json();
}

export async function loginWithStoredCredentials() {
  const data = await authenticate({
    email: AUTH_CONFIG.email,
    name: AUTH_CONFIG.name,
    rollNo: AUTH_CONFIG.rollNo,
    accessCode: AUTH_CONFIG.accessCode,
    clientID: AUTH_CONFIG.clientID,
    clientSecret: AUTH_CONFIG.clientSecret,
  });

  if (typeof window !== "undefined") {
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("token_expires_in", String(data.expires_in));
  }

  return data.access_token;
}