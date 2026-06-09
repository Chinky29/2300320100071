

const LOG_API_URL = "http://4.224.186.213/evaluation-service/logs";

/**
 * Retrieves the stored Bearer token.
 * Browser: reads localStorage. Node: reads EVAL_ACCESS_TOKEN env var.
 */
function getAuthToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("access_token");
  }
  return process.env.EVAL_ACCESS_TOKEN ?? null;
}

/**
 * Log — sends a structured log entry to the evaluation test server.
 *
 * @param {string} stack   - "frontend" | "backend"
 * @param {string} level   - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg     - the package/layer originating this log
 * @param {string} message - descriptive message about what is happening
 * @returns {Promise<{logID: string, message: string} | null>}
 */
async function Log(stack, level, pkg, message) {
  const token = getAuthToken();

  if (!token) {
    console.warn("[LogMiddleware] No access token found. Log not sent.", {
      stack,
      level,
      package: pkg,
      message,
    });
    return null;
  }

  const payload = {
    stack,
    level,
    package: pkg,
    message,
  };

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
      console.error(
        `[LogMiddleware] Server returned ${response.status} for log entry.`,
        payload
      );
      return null;
    }

    return await response.json();
  } catch (err) {
    // Never throw — logging must never crash the application
    console.error("[LogMiddleware] Network error while sending log:", err);
    return null;
  }
}

module.exports = { Log };