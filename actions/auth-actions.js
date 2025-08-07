"use server";

import { createUser, getUserByEmail } from "@/lib/user";
import { redirect } from "next/navigation";
import { createAuthSession, destroyAuthSession } from "@/lib/auth";
import { verifyPassword } from "@/lib/hash";

export async function signup(prevState, formData) {
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";

  const errors = {};

  if (!email.includes("@")) {
    errors.email = "Please enter a valid email address.";
  }

  if (password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  try {
    const id = createUser(email, password);
    await createAuthSession(id);
    // redirect("/training");
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return {
        errors: {
          email: "An account with this email already exists.",
        },
      };
    }
    throw error;
  }

  // redirect("/training");
  // createAuthSession()

}

export async function login(prevState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const existingUser = await getUserByEmail(email);

  if (!existingUser) {
    return {
      errors: {
        email: "Could not  authenticate user , please check your email and password",
      },
    };
  }
  const isValid = verifyPassword(existingUser.password, password);
  if (!isValid) {
    return {
      errors: {
        email: "Could not  authenticate user , please check your email and password",
      },
    };
  }
  await createAuthSession(existingUser.id);
  redirect("/training");

}

export async function auth(mode, prevState, formData) {
  if (mode === "login") {
    return login(prevState, formData);
  }
  return signup(prevState, formData);
}

export async function logout(){
  await destroyAuthSession();
  redirect("/");
}
