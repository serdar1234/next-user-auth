"use client";

import Link from "next/link";
import { useActionState } from "react";

import { signup } from "@/actions/auth-actions";
import Image from "next/image";

type SignupState = {
  errors?: Record<string, string>;
  success?: boolean;
};

export default function AuthForm() {
  const [formState, formAction] = useActionState<SignupState, FormData>(
    signup,
    {},
  );
  // for the sake of not breaking browser validation, we are using type="text" for email
  return (
    <form id="auth-form" action={formAction}>
      <div>
        <Image
          src="/images/auth-icon.jpg"
          alt="A lock icon"
          width={200}
          height={200}
          priority
          decoding="auto"
        />
      </div>
      <p>
        <label htmlFor="email">Email</label>
        <input type="text" name="email" id="email" />
      </p>
      <p>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
      </p>
      {formState.errors && formState.errors && (
        <ul id="form-errors">
          {Object.keys(formState.errors).map((error) => (
            <li key={error}>{formState.errors![error]}</li>
          ))}
        </ul>
      )}
      <p>
        <button type="submit">Create Account</button>
      </p>
      <p>
        <Link href="/">Login with existing account.</Link>
      </p>
    </form>
  );
}
