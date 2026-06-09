/**
 * Stage 1 - Priority Inbox
 * Fetches notifications from the API and ranks top N by weight + recency
 * Weight: Placement(3) > Event(2) > Result(1)
 */

const { Log } = require("../logging_middleware/index.js");

const API_BASE = "http://4.224.186.213/evaluation-service";

const TYPE_WEIGHT = {
  Placement: 3,
  Event: 2,
  Result: 1,
};

function scoreNotification(notification) {
  const typeWeight = TYPE_WEIGHT[notification.Type] ?? 0;
  const recencyMs = new Date(notification.Timestamp).getTime();
  // Normalize recency to 0-1 range relative to now
  const ageSeconds = (Date.now() - recencyMs) / 1000;
  const recencyScore = Math.max(0, 1 - ageSeconds / (7 * 24 * 3600)); // decay over 7 days
  return typeWeight + recencyScore;
}

async function fetchNotifications(token) {
  await Log("stage1", "info", "priorityInbox", "Fetching notifications from API");

  const res = await fetch(`${API_BASE}/notifications`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const msg = `Failed to fetch notifications: ${res.status}`;
    await Log("stage1", "error", "priorityInbox", msg);
    throw new Error(msg);
  }

  const data = await res.json();
  await Log("stage1", "info", "priorityInbox", `Fetched ${data.notifications.length} notifications`);
  return data.notifications;
}

async function getTopNNotifications(token, n = 10) {
  await Log("stage1", "info", "priorityInbox", `Computing top ${n} priority notifications`);

  const notifications = await fetchNotifications(token);

  const scored = notifications.map((notif) => ({
    ...notif,
    _score: scoreNotification(notif),
  }));

  scored.sort((a, b) => b._score - a._score);

  const topN = scored.slice(0, n);

  await Log("stage1", "info", "priorityInbox", `Top ${n} notifications computed successfully`);

  return topN;
}

async function getAuthToken() {
  const payload = {
    email: process.env.CLIENT_EMAIL,
    name: process.env.CLIENT_NAME,
    rollNo: process.env.ROLL_NO,
    accessCode: process.env.ACCESS_CODE,
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
  };

  await Log("stage1", "info", "auth", "Authenticating to get access token");

  const res = await fetch(`${API_BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = `Auth failed: ${res.status}`;
    await Log("stage1", "error", "auth", msg);
    throw new Error(msg);
  }

  const data = await res.json();
  await Log("stage1", "info", "auth", "Authentication successful");
  return data.access_token;
}

async function main() {
  try {
    await Log("stage1", "info", "main", "Priority Inbox starting");

    const token = await getAuthToken();
    const topNotifications = await getTopNNotifications(token, 10);

    console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");
    topNotifications.forEach((n, i) => {
      console.log(`${i + 1}. [${n.Type}] ${n.Message}`);
      console.log(`   ID: ${n.ID}`);
      console.log(`   Timestamp: ${n.Timestamp}`);
      console.log(`   Priority Score: ${n._score.toFixed(4)}`);
      console.log("");
    });

    await Log("stage1", "info", "main", "Priority Inbox completed successfully");

    return topNotifications;
  } catch (err) {
    await Log("stage1", "error", "main", `Priority Inbox failed: ${err.message}`);
    console.error("Error:", err.message);
    process.exit(1);
  }
}

main();

module.exports = { getTopNNotifications, scoreNotification };