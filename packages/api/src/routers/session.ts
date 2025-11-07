import { createTRPCRouter, publicProcedure } from "../trpc";

export const sessionRouter = createTRPCRouter({
  current: publicProcedure.query(({ ctx }) => {
    return ctx.session ?? null;
  }),
});
