import { Link } from "@tanstack/react-router";
import { COURSE } from "@/data/course";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ThenouCard({ dense = false }: { dense?: boolean }) {
  return (
    <div
      className={
        dense
          ? "rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5"
          : "rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-6 text-[var(--color-fg-on-deep)] sm:p-8"
      }
    >
      <p
        className={
          dense
            ? "text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]"
            : "text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-soft)]"
        }
      >
        Optional next step
      </p>
      <h3
        className={
          dense
            ? "font-display mt-2 text-2xl font-medium text-[var(--color-fg)]"
            : "font-display mt-2 text-3xl font-medium"
        }
      >
        thenou
      </h3>
      <p
        className={
          dense
            ? "mt-2 text-sm text-[var(--color-fg-muted)]"
            : "mt-2 max-w-xl text-sm leading-relaxed text-[var(--color-fg-on-deep)]/80"
        }
      >
        A private clinical reasoning desk for registered psychologists — multi-theoretical,
        provisional by design, clinician-owned. The course stands alone. thenou is for those who
        want the production workspace already built with care.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button asChild variant={dense ? "default" : "secondary"} className={dense ? "" : "bg-[var(--color-fg-on-deep)] text-[var(--color-bg-deep)] hover:bg-white"}>
          <Link to="/thenou">
            View founding access
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <a
          href={COURSE.thenouUrl}
          target="_blank"
          rel="noreferrer"
          className={
            dense
              ? "text-sm text-[var(--color-fg-muted)] underline-offset-4 hover:underline"
              : "text-sm text-[var(--color-fg-on-deep)]/70 underline-offset-4 hover:underline"
          }
        >
          thenou.app
        </a>
      </div>
    </div>
  );
}
