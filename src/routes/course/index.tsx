import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/course/site-header";
import { ModuleNav } from "@/components/course/module-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { COURSE, MODULES } from "@/data/course";
import {
  isModuleComplete,
  isModuleUnlocked,
  progressPercent,
  useProgressStore,
} from "@/lib/progress-store";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/course/")({
  component: CourseHome,
});

function CourseHome() {
  const learnerName = useProgressStore((s) => s.learnerName);
  const setLearnerName = useProgressStore((s) => s.setLearnerName);
  const completed = useProgressStore((s) => s.completedModules);
  const hydrated = useProgressStore((s) => s._hasHydrated);
  const percent = hydrated ? progressPercent(completed) : 0;
  const firstIncomplete = MODULES.find(
    (m) =>
      isModuleUnlocked(completed, m.id) && !isModuleComplete(completed, m.id),
  );
  const allDone = hydrated && MODULES.every((m) => isModuleComplete(completed, m.id));

  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <div className="hidden lg:block">
          <ModuleNav />
        </div>
        <div className="space-y-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {COURSE.cohort}
            </p>
            <h1 className="font-display mt-2 text-4xl font-medium tracking-tight sm:text-5xl">
              Your private studio
            </h1>
            <p className="mt-3 max-w-2xl text-[var(--color-fg-muted)]">
              Move module by module. Complete practice to unlock the next. Everything you need —
              teaching, exercises, templates — lives here.
            </p>
          </div>

          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-soft)] sm:p-6">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--color-fg)]">
                Your name (for the completion page)
              </span>
              <Input
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="e.g. Dr. Nour"
                className="max-w-md"
              />
            </label>
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-fg-muted)]">Progress</span>
                <span className="font-medium text-[var(--color-fg)]">{percent}%</span>
              </div>
              <Progress value={percent} />
              <p className="text-xs text-[var(--color-fg-subtle)]">
                {completed.length} of {MODULES.length} modules complete
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {allDone ? (
                <Button asChild>
                  <Link to="/complete">
                    View completion
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button asChild>
                  <Link
                    to="/course/$moduleId"
                    params={{ moduleId: firstIncomplete?.id ?? MODULES[0].id }}
                  >
                    {completed.length ? "Continue" : "Begin Module 00"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline">
                <Link to="/resources">Open library</Link>
              </Button>
            </div>
          </div>

          <div className="lg:hidden">
            <ModuleNav />
          </div>

          <div className="space-y-3">
            {MODULES.map((m) => {
              const done = hydrated && isModuleComplete(completed, m.id);
              const unlocked = !hydrated
                ? m.id === "welcome"
                : isModuleUnlocked(completed, m.id);
              return (
                <div
                  key={m.id}
                  className="flex flex-col gap-3 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--color-fg-subtle)]">
                      Module {m.number} · {m.duration}
                    </p>
                    <p className="font-display text-xl font-medium text-[var(--color-fg)]">
                      {m.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{m.outcome}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {done && (
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--color-success)]">
                        <Check className="h-3.5 w-3.5" /> Done
                      </span>
                    )}
                    {unlocked ? (
                      <Button asChild size="sm" variant={done ? "secondary" : "default"}>
                        <Link to="/course/$moduleId" params={{ moduleId: m.id }}>
                          {done ? "Review" : "Open"}
                        </Link>
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" disabled>
                        Locked
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
