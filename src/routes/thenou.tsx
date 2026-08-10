import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/course/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COURSE } from "@/data/course";
import { Check, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/thenou")({
  component: ThenouPage,
});

function ThenouPage() {
  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
          Production workspace · optional
        </p>
        <h1 className="font-display mt-3 text-5xl font-medium tracking-tight text-[var(--color-fg)]">
          thenou
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--color-fg-muted)]">
          Precision clinical decision support for registered psychologists. Multi-theoretical.
          Always provisional. Always under the clinician’s control.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">What it is</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[var(--color-fg-muted)]">
              <Line>Structured formulation with multi-theoretical lenses</Line>
              <Line>Measures with scoring care and clinical caveats</Line>
              <Line>Export discipline with provisional labelling</Line>
              <Line>Built for clinical responsibility — not chat novelty</Line>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">What it is not</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[var(--color-fg-muted)]">
              <Line>Not a diagnosis tool</Line>
              <Line>Not therapy or crisis care</Line>
              <Line>Not a replacement for your judgment</Line>
              <Line>Not required to complete The Quiet Tool</Line>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
            Founding places
          </p>
          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-5xl font-medium text-[var(--color-fg)]">
              {COURSE.thenouPrice}
            </span>
            <span className="text-[var(--color-fg-muted)]">{COURSE.thenouPeriod}</span>
          </div>
          <p className="mt-2 text-sm text-[var(--color-fg-subtle)]">
            Thereafter {COURSE.thenouStandard}. Soft cap of founding places — small on purpose.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--color-fg-muted)]">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              Private pilot workspace for authorised clinicians
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              Same philosophy as this course: AI drafts, you decide
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              Feedback priority during founding period
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={COURSE.thenouUrl} target="_blank" rel="noreferrer">
                Request founding access
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/course">Return to course</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-[var(--color-fg-subtle)]">
            Opens {COURSE.thenouUrl}. For registered psychologists (BPS / equivalent verification
            may apply). Trust before access.
          </p>
        </div>

        <div className="mt-10 rounded-[var(--radius-xl)] bg-[var(--color-bg-soft)] p-6">
          <h2 className="font-display text-2xl font-medium text-[var(--color-fg)]">
            Course + thenou
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
            The Quiet Tool teaches you to own the method. thenou offers the calm production desk
            when you want infrastructure without building every surface yourself. Take the course
            alone. Add thenou when it feels like the natural home for your scaffolds and
            governance — not because you were pushed.
          </p>
        </div>
      </main>
    </div>
  );
}

function Line({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex gap-2">
      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
      <span>{children}</span>
    </p>
  );
}
