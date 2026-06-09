const LOG_API_URL = "http://4.224.186.213/evaluation-service/logs";

function getAuthToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("access_token");
  }
  return null;
}

export async function Log(stack, level, pkg, message) {
  const token = getAuthToken();

  if (!token) {
    console.warn("[LogMiddleware] No access token. Log not sent.", { stack, level, package: pkg, message });
    return null;
  }

  const payload = { stack, level, package: pkg, message };

  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`[LogMiddleware] Server ${response.status}`, payload);
      return null;
    }

    return await response.json();
  } catch (err) {
    console.error("[LogMiddleware] Network error:", err);
    return null;
  }
}