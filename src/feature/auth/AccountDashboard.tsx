import type { User } from "../../types/auth";

type AccountDashboardProps = {
  user: User;
  onSignOut: () => void;
};

export function AccountDashboard({
  user,
  onSignOut,
}: AccountDashboardProps) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-600">Welcome back</p>
            <h1 className="mt-1 text-3xl font-bold">{user.name}</h1>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
          >
            Sign out
          </button>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold">User details</h2>
          <dl className="mt-6 divide-y divide-slate-100">
            <UserDetail label="Name" value={user.name} />
            <UserDetail label="Email" value={user.email} />
            <UserDetail label="User ID" value={user.id} mono />
            {user.createdAt && (
              <UserDetail
                label="Account created"
                value={new Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(user.createdAt))}
              />
            )}
          </dl>
        </section>
      </div>
    </main>
  );
}

type UserDetailProps = {
  label: string;
  value: string;
  mono?: boolean;
};

function UserDetail({ label, value, mono = false }: UserDetailProps) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-3">
      <dt className="font-medium text-slate-500">{label}</dt>
      <dd
        className={`sm:col-span-2 ${mono ? "break-all font-mono text-sm" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}
