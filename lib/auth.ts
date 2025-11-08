import NextAuth from "next-auth";
import Github from "next-auth/providers/github";
import { BetterSqliteAdapter } from "@/lib/sqlite-adapter";

export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: BetterSqliteAdapter(),
  providers: [
    Github({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
  ],
  session: {
    strategy: "database",
  },
});
