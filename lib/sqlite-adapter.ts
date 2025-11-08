import type { Adapter, AdapterUser, AdapterSession } from "next-auth/adapters";
import db from "@/lib/db";

export function BetterSqliteAdapter(): Adapter {
  return {
    async createUser(user) {
      const stmt = db.prepare(
        "INSERT INTO users (email, password) VALUES (?, ?)",
      );
      const info = stmt.run(user.email, "");
      return {
        id: String(info.lastInsertRowid),
        email: user.email ?? null,
        emailVerified: null,
      } satisfies AdapterUser;
    },

    async getUser(id) {
      const row = db.prepare("SELECT * FROM users WHERE id = ?").get(id) as
        | { id: number; email: string }
        | undefined;

      if (!row) return null;

      return {
        id: String(row.id),
        email: row.email,
        emailVerified: null,
      } satisfies AdapterUser;
    },

    async getUserByEmail(email) {
      const row = db
        .prepare("SELECT * FROM users WHERE email = ?")
        .get(email) as { id: number; email: string } | undefined;

      if (!row) return null;

      return {
        id: String(row.id),
        email: row.email ?? null,
        emailVerified: null,
      } satisfies AdapterUser;
    },

    async getUserByAccount({ providerAccountId }) {
      const row = db
        .prepare("SELECT * FROM users WHERE id = ?")
        .get(providerAccountId) as { id: number; email: string } | undefined;

      if (!row) return null;

      return {
        id: String(row.id),
        email: row.email ?? null,
        emailVerified: null,
      } satisfies AdapterUser;
    },

    async linkAccount() {
      return;
    },

    async createSession(session) {
      db.prepare(
        "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
      ).run(session.sessionToken, session.userId, +session.expires);
      return session;
    },

    async getSessionAndUser(sessionToken) {
      const row = db
        .prepare(
          `
          SELECT s.*, u.* 
          FROM sessions s 
          JOIN users u ON u.id = s.user_id 
          WHERE s.id = ?
        `,
        )
        .get(sessionToken) as
        | (AdapterSession & {
            user_id: number;
            email: string;
            expires_at: number;
          })
        | undefined;

      if (!row) return null;

      const user: AdapterUser = {
        id: String(row.user_id),
        email: row.email ?? null,
        emailVerified: null,
      };

      const session: AdapterSession = {
        sessionToken: sessionToken,
        userId: String(row.user_id),
        expires: new Date(row.expires_at),
      };

      return { user, session };
    },

    async updateUser(user) {
      const existing = db
        .prepare("SELECT * FROM users WHERE id = ?")
        .get(user.id);
      if (!existing) {
        throw new Error(`User not found: ${user.id}`);
      }

      const updated = {
        ...existing,
        ...user,
      };

      db.prepare("UPDATE users SET email = ? WHERE id = ?").run(
        updated.email,
        updated.id,
      );

      return {
        id: String(updated.id),
        email: updated.email ?? "",
        emailVerified: null,
      } satisfies AdapterUser;
    },

    async updateSession(session) {
      // Fetch existing session
      const row = db
        .prepare("SELECT * FROM sessions WHERE id = ?")
        .get(session.sessionToken) as
        | { id: string; user_id: string; expires_at: number }
        | undefined;

      if (!row) return null;

      // Update the session in DB
      db.prepare("UPDATE sessions SET expires_at = ? WHERE id = ?").run(
        session.expires ? +session.expires : 0,
        session.sessionToken,
      );

      // Return fully valid AdapterSession
      return {
        sessionToken: row.id,
        userId: row.user_id,
        expires: new Date(session.expires ? +session.expires : 0),
      };
    },

    async deleteSession(sessionToken) {
      db.prepare("DELETE FROM sessions WHERE id = ?").run(sessionToken);
    },
  };
}
