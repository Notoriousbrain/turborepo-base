import { meRouter } from "./routers/me";
import { sessionRouter } from "./routers/session";
import { createTRPCRouter } from "./trpc";

export const appRouter = createTRPCRouter({
  me: meRouter,
  session: sessionRouter,
});

export type AppRouter = typeof appRouter;
