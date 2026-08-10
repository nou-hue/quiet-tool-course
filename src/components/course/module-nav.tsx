import { Link } from "@tanstack/react-router";
import { Check, Lock } from "lucide-react";
import { MODULES } from "@/data/course";
import { isModuleComplete, isModuleUnlocked, useProgressStore } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

export function ModuleNav({ currentId }: { currentId?: string }) {
  const completed = useProgressStore((s) => s.completedModules);
  const hydrated = useProgressStore((s) => s._hasHydrated);

  return (
    <aside className="space-y-2">
      <p className="px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
        Modules
      </p>
      <ul className="space-y-1">
        {MODULES.map((m) => {
          const done = hydrated && isModuleComplete(completed, m.id);
          const unlocked = !hydrated ? m.id === "welcome" : isModuleUnlocked(completed, m.id);
          const active = currentId === m.id;

          const inner = (
            <div
              className={cn(
                "flex items-start gap-3 rounded-[var(--radius-lg)] border px-3 py-3 transition-all",
                active && "border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50 shadow-sm",
                !active &&
                  unlocked &&
                  "border-transparent hover:border-[var(--color-border)] hover:bg-[var(--color-bg-elevated)]",
                !unlocked && "border-transparent opacity-55",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  done && "bg-[var(--color-success-soft)] text-[var(--color-success)]",
                  !done && active && "bg-[var(--color-accent)] text-[var(--color-accent-fg)]",
                  !done && !active && "bg-[var(--color-bg-soft)] text-[var(--color-fg-muted)]",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : m.number}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--color-fg)]">{m.shortTitle}</p>
                <p className="text-xs text-[var(--color-fg-subtle)]">{m.duration}</p>
              </div>
              {!unlocked && (
                <Lock className="ml-auto mt-1 h-3.5 w-3.5 text-[var(--color-fg-subtle)]" />
              )}
            </div>
          );

          return (
            <li key={m.id}>
              {unlocked ? (
                <Link to="/course/$moduleId" params={{ moduleId: m.id }} className="block">
                  {inner}
                </Link>
              ) : (
                <div className="cursor-not-allowed" title="Complete the previous module to unlock">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
