import type { SubmitEvent } from "react";
import { AuthForm } from "./AuthForm";
import type { AuthMode } from "./useAuth";

type AuthPageProps = {
  mode: AuthMode;
  error: string;
  notice: string;
  isSubmitting: boolean;
  switchMode: (mode: AuthMode) => void;
  submit: (event: SubmitEvent<HTMLFormElement>) => void;
};

export function AuthPage({
  mode,
  error,
  notice,
  isSubmitting,
  switchMode,
  submit,
}: AuthPageProps) {
  const isSignUp = mode === "signup";

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:grid sm:place-items-center">
      <section className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            First My App
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {isSignUp
              ? "Enter your details to get started."
              : "Sign in to view your account details."}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
              !isSignUp
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
              isSignUp
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Sign up
          </button>
        </div>

        <AuthForm
          isSignUp={isSignUp}
          error={error}
          notice={notice}
          isSubmitting={isSubmitting}
          onSubmit={submit}
        />
      </section>
    </main>
  );
}
