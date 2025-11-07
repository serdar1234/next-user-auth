"use server";

import { hashUserPassword } from "@/lib/hash";
import { createUser } from "@/lib/user";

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
  createUser(email, hashedPassword);
  return { success: true };
}
