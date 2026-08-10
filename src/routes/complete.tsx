import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/course/site-header";
import { ThenouCard } from "@/components/course/thenou-card";
import { Button } from "@/components/ui/button";
import { COURSE, MODULES } from "@/data/course";
import { isModuleComplete, useProgressStore } from "@/lib/progress-store";

export const Route = createFileRoute("/complete")({
  component: CompletePage,
});

function CompletePage() {
  const completed = useProgressStore((s) => s.completedModules);
  const learnerName = useProgressStore((s) => s.learnerName);
  const hydrated = useProgressStore((s) => s._hasHydrated);
  const allDone = MODULES.every((m) => isModuleComplete(completed, m.id));

  if (hydrated && !allDone) {
    return <Navigate to="/course" />;
  }

  if (!hydrated) {
    return (
      <div className="min-h-dvh bg-[var(--color-bg)]">
        <SiteHeader />
        <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-[var(--color-fg-muted)]">
          Loading your progress…
        </div>
      </div>
    );
  }

  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {COURSE.cohort}
          </p>
          <h1 className="font-display mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
            You finished with care
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[var(--color-fg-muted)]">
            You now have a sovereignty charter, scaffolds, governance, a desk path, and a
            maintenance protocol. That is real craft.
          </p>
        </div>

        <div className="rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-8 text-center shadow-[var(--shadow-lift)] sm:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
            Certificate of completion
          </p>
          <p className="font-display mt-6 text-3xl font-medium text-[var(--color-fg)] sm:text-4xl">
            {learnerName.trim() || "Founding clinician"}
          </p>
          <p className="mt-4 text-sm text-[var(--color-fg-muted)]">
            has completed <span className="font-medium text-[var(--color-fg)]">{COURSE.title}</span>
          </p>
          <p className="mt-2 text-sm text-[var(--color-fg-subtle)]">{COURSE.subtitle}</p>
          <div className="mx-auto my-8 h-px w-24 bg-[var(--color-border-strong)]" />
          <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{date}</p>
          <p className="mt-2 font-display text-lg text-[var(--color-accent)]">
            AI drafts. You decide.
          </p>
          <p className="mt-6 text-xs text-[var(--color-fg-subtle)]">
            This recognises completion of a professional development experience. It is not a
            clinical qualification or licence.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline">
            <Link to="/resources">Open library</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/course">Review modules</Link>
          </Button>
        </div>

        <ThenouCard />
      </main>
    </div>
  );
}
