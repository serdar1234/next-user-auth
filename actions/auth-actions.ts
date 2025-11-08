"use server";

import { hashUserPassword } from "@/lib/hash";
import { createUser } from "@/lib/user";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/lib/auth";

type Error = Record<string, string>;

export async function signup(prev: unknown, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const errors: Error = {};

  if (email && !email.includes("@")) {
    errors.email = "Please enter a valid email address";
  }

  if (password && password.trim().length < 8) {
    errors.email = "Please use at least 8 characters for the password";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const hashedPassword = hashUserPassword(password);
  try {
    createUser(email, hashedPassword);
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "SQLITE_CONSTRAINT_UNIQUE"
    ) {
      return {
        errors: {
          email: "An account with this email already exists",
        },
      };
    }
    throw error;
  }
  redirect("/training");
}

export async function login() {
  await signIn("github", { redirectTo: "/training" });
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
