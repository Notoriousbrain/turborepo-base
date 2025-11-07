import { Hono } from "hono";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "../root";
import { createTRPCContext } from "../trpc";

export function createHonoTRPCApp() {
  const app = new Hono();

  app.all("/trpc/*", async (c) => {
    const res = await fetchRequestHandler({
      endpoint: "/trpc",
      router: appRouter,
      req: c.req.raw,
      createContext: () =>
        createTRPCContext({ headers: c.req.raw.headers, req: c.req.raw }),
    });
    return res;
  });

  return app;
}
