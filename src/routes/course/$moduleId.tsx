import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/course/site-header";
import { ModuleNav } from "@/components/course/module-nav";
import { ModuleContent } from "@/components/course/module-content";
import { ExercisePanel } from "@/components/course/exercise-panel";
import { TemplateCards } from "@/components/course/template-cards";
import { ThenouCard } from "@/components/course/thenou-card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getModule, getNextModule, getPrevModule, MODULES } from "@/data/course";
import {
  isModuleComplete,
  isModuleUnlocked,
  useProgressStore,
} from "@/lib/progress-store";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/course/$moduleId")({
  component: ModulePage,
});

function ModulePage() {
  const { moduleId } = Route.useParams();
  const module = getModule(moduleId);
  const completed = useProgressStore((s) => s.completedModules);
  const hydrated = useProgressStore((s) => s._hasHydrated);

  if (!module) {
    return <Navigate to="/course" />;
  }

  // Before hydration, only welcome is safe; after, enforce unlock
  const unlocked = !hydrated
    ? moduleId === "welcome"
    : isModuleUnlocked(completed, moduleId);

  if (hydrated && !unlocked) {
    return <Navigate to="/course" />;
  }

  const isComplete = isModuleComplete(completed, moduleId);
  const prev = getPrevModule(moduleId);
  const next = getNextModule(moduleId);
  const nextUnlocked = Boolean(next && isComplete);
  const isLast = !next;

  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader compact />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr]">
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <ModuleNav currentId={moduleId} />
          </div>
        </div>

        <div className="mx-auto w-full max-w-2xl space-y-12 pb-16">
          <ModuleContent module={module} />
          <Separator />
          <ExercisePanel module={module} />
          <Separator />
          <TemplateCards templates={module.templates} />

          {(module.id === "desk" || module.id === "ship") && (
            <>
              <Separator />
              <ThenouCard dense />
            </>
          )}

          <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-8 sm:flex-row sm:items-center sm:justify-between">
            {prev ? (
              <Button asChild variant="ghost">
                <Link to="/course/$moduleId" params={{ moduleId: prev.id }}>
                  <ArrowLeft className="h-4 w-4" />
                  {prev.shortTitle}
                </Link>
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <Link to="/course">All modules</Link>
              </Button>
            )}

            {isLast ? (
              <Button asChild disabled={!isComplete}>
                <Link to="/complete">
                  Finish course
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : nextUnlocked && next ? (
              <Button asChild>
                <Link to="/course/$moduleId" params={{ moduleId: next.id }}>
                  Next: {next.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <p className="text-sm text-[var(--color-fg-subtle)]">
                Mark this module complete to unlock the next.
              </p>
            )}
          </div>

          {isComplete && isLast && (
            <p className="text-center text-sm text-[var(--color-success)]">
              Capstone ready — continue to your completion page.
            </p>
          )}

          <p className="text-center text-xs text-[var(--color-fg-subtle)]">
            Module {MODULES.findIndex((m) => m.id === moduleId) + 1} of {MODULES.length}
          </p>
        </div>
      </div>
    </div>
  );
}
