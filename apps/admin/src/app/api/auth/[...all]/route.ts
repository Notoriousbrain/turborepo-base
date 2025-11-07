import { auth } from "@company/auth";
import { toNextJsHandler } from "better-auth/next-js";

console.log({
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
});

export const { POST, GET } = toNextJsHandler(auth);
