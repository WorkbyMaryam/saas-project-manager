import { LayoutGrid } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-10 text-zinc-100 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }}
        />
        <div className="relative flex items-center gap-2 text-lg font-semibold">
          <LayoutGrid className="h-5 w-5 text-indigo-400" />
          SaaS PM
        </div>
        <div className="relative space-y-3">
          <p className="text-2xl font-medium leading-snug text-zinc-50">
            Plan, track, and ship work across every team &mdash; in one focused workspace.
          </p>
          <p className="text-sm text-zinc-400">
            Multi-tenant projects, sprints, and Kanban boards built for fast-moving teams.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
