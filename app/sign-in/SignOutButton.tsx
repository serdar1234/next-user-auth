"use client";

import { logout } from "@/actions/auth-actions";

export default function SignInButton() {
  return (
    <button
      style={{ cursor: "pointer", padding: "0.5rem 1.5rem" }}
      onClick={() => logout()}
    >
      Sign Out
    </button>
  );
}
