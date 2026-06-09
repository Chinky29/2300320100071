export const AUTH_CONFIG = {
  clientID: process.env.NEXT_PUBLIC_CLIENT_ID ?? "",
  clientSecret: process.env.NEXT_PUBLIC_CLIENT_SECRET ?? "",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  name: process.env.NEXT_PUBLIC_NAME ?? "",
  rollNo: process.env.NEXT_PUBLIC_ROLL_NO ?? "",
  accessCode: process.env.NEXT_PUBLIC_ACCESS_CODE ?? "",
};

export const API_BASE = "http://4.224.186.213/evaluation-service";