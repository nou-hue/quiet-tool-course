import { isModuleComplete, useProgressStore } from "@/lib/progress-store";
import type { CourseModule } from "@/data/course";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check, Circle } from "lucide-react";
import { toast } from "sonner";

const EMPTY: Record<string, string> = {};

export function ExercisePanel({ module }: { module: CourseModule }) {
  const moduleAnswers = useProgressStore((s) => s.answers[module.id]);
  const answers = moduleAnswers ?? EMPTY;
  const setAnswer = useProgressStore((s) => s.setAnswer);
  const completed = useProgressStore((s) => s.completedModules);
  const markComplete = useProgressStore((s) => s.markComplete);
  const unmarkComplete = useProgressStore((s) => s.unmarkComplete);
  const isComplete = isModuleComplete(completed, module.id);

  const filled = module.exercises.filter((e) => (answers[e.id] ?? "").trim().length > 12).length;
  const ready = filled >= Math.min(2, module.exercises.length);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--color-fg)]">
          Guided practice
        </h2>
        <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
          Your answers save on this device. Write in plain language — this is for you, not for
          marking.
        </p>
      </div>

      <div className="space-y-5">
        {module.exercises.map((field) => (
          <label key={field.id} className="block space-y-2">
            <span className="text-sm font-medium text-[var(--color-fg)]">{field.label}</span>
            <Textarea
              value={answers[field.id] ?? ""}
              onChange={(e) => setAnswer(module.id, field.id, e.target.value)}
              placeholder={field.placeholder}
              rows={field.rows ?? 4}
            />
          </label>
        ))}
      </div>

      <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-soft)]/60 p-5">
        <p className="mb-3 text-sm font-medium text-[var(--color-fg)]">Done when…</p>
        <ul className="space-y-2">
          {module.doneWhen.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-fg-muted)]">
              <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!isComplete ? (
          <Button
            type="button"
            disabled={!ready}
            onClick={() => {
              markComplete(module.id);
              toast.success("Module marked complete. Beautiful work.");
            }}
          >
            <Check className="h-4 w-4" />
            Mark module complete
          </Button>
        ) : (
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              unmarkComplete(module.id);
              toast("Module reopened for editing.");
            }}
          >
            Completed — undo
          </Button>
        )}
        <p className="text-xs text-[var(--color-fg-subtle)]">
          {ready
            ? "Ready to complete when it feels true."
            : "Add a little more in at least two fields to unlock complete."}
        </p>
      </div>
    </section>
  );
}
