import { useState } from "react";
import type { SubmitEvent } from "react";
import { authService } from "../services/authService";
import type { User } from "../types/auth";

type AuthMode = "signin" | "signup";

function App() {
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

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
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
        const nextUser = await authService.signIn(email, password);
        setUser(nextUser);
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
  };

  function handleSignOut() {
    authService.signOut();
    setUser(null);
  }

  if (user) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-600">
                Welcome back
              </p>
              <h1 className="mt-1 text-3xl font-bold">{user.name}</h1>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
            >
              Sign out
            </button>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">User details</h2>
            <dl className="mt-6 divide-y divide-slate-100">
              <div className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Name</dt>
                <dd className="sm:col-span-2">{user.name}</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Email</dt>
                <dd className="sm:col-span-2">{user.email}</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">User ID</dt>
                <dd className="break-all font-mono text-sm sm:col-span-2">
                  {user.id}
                </dd>
              </div>
              {user.createdAt && (
                <div className="grid gap-1 py-4 sm:grid-cols-3">
                  <dt className="font-medium text-slate-500">
                    Account created
                  </dt>
                  <dd className="sm:col-span-2">
                    {new Intl.DateTimeFormat(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(new Date(user.createdAt))}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      </main>
    );
  }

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

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {isSignUp && (
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="firstname lastname"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete={isSignUp ? "new-password" : "current-password"}
              placeholder="At least 6 characters"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Please wait..."
              : isSignUp
                ? "Create account"
                : "Sign in"}
          </button>
          {notice && (
            <p
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700"
            >
              {notice}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default App;
