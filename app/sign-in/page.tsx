"use server";

import { auth } from "@/lib/auth";
import SignInButton from "./SignInButton";
import SignOutButton from "./SignOutButton";
import Image from "next/image";

export default async function SignInPage() {
  const session = await auth();

  return (
    <>
      <h1 style={{ padding: "1rem" }}>SignInPage</h1>
      {session?.user && (
        <div>
          {session.user.image && (
            <Image
              src={session.user.image}
              alt={session.user.name || "User avatar"}
              width={100}
              height={100}
              priority
              decoding="auto"
              style={{
                borderRadius: "50%",
                float: "left",
                margin: "1rem",
              }}
            />
          )}
          <h2>next 15 and next auth 5 beta</h2>
          <p>you are signed in as {session.user.name}</p>
          <p>your email is {session.user.email}</p>
        </div>
      )}
      <SignInButton /> <SignOutButton />
    </>
  );
}
