import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/course/site-header";
import { TemplateCards } from "@/components/course/template-cards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GLOSSARY, MODULES, RESOURCES } from "@/data/course";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
});

function ResourcesPage() {
  const allTemplates = MODULES.flatMap((m) =>
    m.templates.map((t) => ({
      ...t,
      title: `${m.number} · ${t.title}`,
    })),
  );

  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6">
        <div>
          <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">Library</h1>
          <p className="mt-3 text-[var(--color-fg-muted)]">
            All templates and reference cards in one quiet place. Copy what you need.
          </p>
        </div>

        <section className="grid gap-3 sm:grid-cols-2">
          {RESOURCES.map((r) => (
            <Card key={r.id}>
              <CardHeader>
                <CardTitle className="text-xl">{r.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--color-fg-muted)]">{r.body}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section>
          <h2 className="font-display mb-4 text-3xl font-medium">Glossary</h2>
          <div className="space-y-3">
            {GLOSSARY.map((g) => (
              <div
                key={g.term}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3"
              >
                <p className="text-sm font-medium text-[var(--color-fg)]">{g.term}</p>
                <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{g.def}</p>
              </div>
            ))}
          </div>
        </section>

        <TemplateCards templates={allTemplates} />
      </main>
    </div>
  );
}
