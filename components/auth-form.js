"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import { auth } from "@/actions/auth-actions";

export default function AuthForm({mode}) {
  const [formState, formAction] = useFormState(auth.bind(null, mode), { errors: {} });
// bind method is used to bind the mode to the auth function (pre configure method)
  return (
    <form id="auth-form" action={formAction}>
      <div>
        <img src="/images/auth-icon.jpg" alt="A lock icon" />
      </div>

      <p>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" required />
      </p>

      <p>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" required />
      </p>

      {formState?.errors && Object.keys(formState.errors).length > 0 && (
        <ul id="form-errors">
          {Object.entries(formState.errors).map(([key, value]) => (
            <li key={key}>{value}</li>
          ))}
        </ul>
      )}

      <p>
        <button type="submit">{mode === "login" ? "Login" : "Create Account"}</button>
      </p>

      <p>
        {mode === "login" && <Link href="/?mode=signup">Create an account.</Link>}
        {mode === "signup" && <Link href="/?mode=login">Login with existing account</Link>}
      </p>
    </form>
  );
}
