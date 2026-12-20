import { useState } from "react";
import type { SubmitEvent } from "react";
import { authService } from "../../services/authService";
import type { User } from "../../types/auth";

export type AuthMode = "signin" | "signup";

export function useAuth() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setError("");
    setNotice("");
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (mode === "signup" && name.length < 2) {
      setError("Please enter your full name.");
      setIsSubmitting(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setIsSubmitting(false);
      return;
    }

    try {
      if (mode === "signup") {
        await authService.signUp(name, email, password);
        setMode("signin");
        setNotice("Your account was created. Please sign in.");
      } else {
        setUser(await authService.signIn(email, password));
      }
      form.reset();
    } catch (authError) {
      setError(
        authError instanceof Error
          ? authError.message
          : "Unable to complete authentication.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function signOut() {
    authService.signOut();
    setUser(null);
  }

  return {
    mode,
    user,
    error,
    notice,
    isSubmitting,
    switchMode,
    submit,
    signOut,
  };
}
