import { Link } from "@tanstack/react-router";
import { UserButton, SignedIn, SignedOut } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { COURSE } from "@/data/course";
import { progressPercent, useProgressStore } from "@/lib/progress-store";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const { user, isPending } = useCurrentUserState();
  const completed = useProgressStore((s) => s.completedModules);
  const hydrated = useProgressStore((s) => s._hasHydrated);
  const percent = hydrated ? progressPercent(completed) : 0;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md",
        "pt-[var(--grok-banner-h,0px)]",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex min-w-0 flex-col">
          <span className="font-display text-xl font-medium tracking-tight text-[var(--color-fg)] sm:text-2xl">
            {COURSE.title}
          </span>
          {!compact && (
            <span className="truncate text-xs text-[var(--color-fg-subtle)]">
              {COURSE.cohort} · {COURSE.brand}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/course">Course</NavLink>
          <NavLink to="/resources">Library</NavLink>
          <NavLink to="/thenou">thenou</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {percent > 0 && (
            <div className="hidden w-24 flex-col gap-1 sm:flex">
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-fg-subtle)]">
                {percent}%
              </span>
              <Progress value={percent} className="h-1.5" />
            </div>
          )}
          {isPending ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-[var(--color-bg-soft)]" />
          ) : (
            <>
              <SignedOut>
                <Link
                  to="/login"
                  className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
                >
                  Sign in
                </Link>
              </SignedOut>
              <SignedIn>
                <div className="flex items-center gap-2">
                  {user?.displayName && (
                    <span className="hidden max-w-[8rem] truncate text-sm text-[var(--color-fg-muted)] sm:inline">
                      {user.displayName}
                    </span>
                  )}
                  <UserButton />
                </div>
              </SignedIn>
            </>
          )}
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto border-t border-[var(--color-border)] px-4 py-2 md:hidden">
        <NavLink to="/course">Course</NavLink>
        <NavLink to="/resources">Library</NavLink>
        <NavLink to="/thenou">thenou</NavLink>
      </div>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-full px-3 py-1.5 text-sm text-[var(--color-fg-muted)] transition-colors hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-fg)] [&.active]:bg-[var(--color-accent-soft)] [&.active]:text-[var(--color-accent)]"
      activeProps={{ className: "active" }}
    >
      {children}
    </Link>
  );
}
