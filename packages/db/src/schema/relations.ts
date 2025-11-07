import { relations } from "drizzle-orm";
import { user, password, account, session } from "./user";

export const usersRelations = relations(user, (helpers) => ({
  password: helpers.one(password, {
    fields: [user.id],
    references: [password.userId],
  }),
  accounts: helpers.many(account),
  sessions: helpers.many(session),
}));

export const accountsRelations = relations(account, (helpers) => ({
  user: helpers.one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

export const sessionsRelations = relations(session, (helpers) => ({
  user: helpers.one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));
