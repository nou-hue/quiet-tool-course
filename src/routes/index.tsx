import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Feather, Shield, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/course/site-header";
import { Button } from "@/components/ui/button";
import { COURSE, MODULES } from "@/data/course";
import { ThenouCard } from "@/components/course/thenou-card";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-accent-soft)_0%,_transparent_55%)] opacity-70" />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {COURSE.cohort} · by {COURSE.founder}
            </p>
            <h1 className="font-display max-w-3xl text-balance text-5xl font-medium tracking-tight text-[var(--color-fg)] sm:text-6xl md:text-7xl">
              {COURSE.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-fg-muted)] sm:text-xl">
              {COURSE.subtitle}
            </p>
            <p className="mt-4 max-w-xl text-[var(--color-fg-muted)]">{COURSE.tagline}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/course">
                  Enter the course
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/thenou">Explore thenou</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
            <Feature
              icon={<Shield className="h-5 w-5" />}
              title="Judgment first"
              text="Learn to design systems where AI drafts and you decide — provisional by design."
            />
            <Feature
              icon={<Feather className="h-5 w-5" />}
              title="Complete & usable"
              text="Teaching, exercises, templates, and a capstone. Everything you need is inside."
            />
            <Feature
              icon={<Sparkles className="h-5 w-5" />}
              title="Exclusive, calm"
              text="A private founding-cohort experience in the nouhera aesthetic — clear, feminine, unhurried."
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Six quiet modules
              </h2>
              <p className="mt-2 max-w-xl text-[var(--color-fg-muted)]">
                From diagnostic to ship. Sequential unlock. Progress saved on your device.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m) => (
              <Link
                key={m.id}
                to="/course/$moduleId"
                params={{ moduleId: m.id }}
                className="group rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-[var(--shadow-soft)] transition-all hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-lift)]"
              >
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  {m.number} · {m.duration}
                </p>
                <h3 className="font-display mt-2 text-2xl font-medium text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{m.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <ThenouCard />
        </section>

        <footer className="border-t border-[var(--color-border)] py-10 text-center text-sm text-[var(--color-fg-subtle)]">
          <p>
            {COURSE.title} · {COURSE.brand} · Not clinical training · Not a medical device
          </p>
          <p className="mt-1">AI drafts. You decide.</p>
        </footer>
      </main>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
        {icon}
      </div>
      <h3 className="font-display text-xl font-medium text-[var(--color-fg)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--color-fg-muted)]">{text}</p>
    </div>
  );
}
