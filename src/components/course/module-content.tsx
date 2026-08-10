import type { CourseModule, ModuleSection } from "@/data/course";
import { Badge } from "@/components/ui/badge";

export function ModuleContent({ module }: { module: CourseModule }) {
  return (
    <article className="prose-course">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="secondary">Module {module.number}</Badge>
        <Badge variant="outline">{module.duration}</Badge>
      </div>
      <h1 className="font-display mb-3 text-4xl font-medium tracking-tight text-[var(--color-fg)] sm:text-5xl">
        {module.title}
      </h1>
      <p className="lead mb-8 text-lg text-[var(--color-fg-muted)]">{module.summary}</p>
      <div className="mb-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-soft)]/70 px-4 py-3 text-sm text-[var(--color-fg-muted)]">
        <span className="font-medium text-[var(--color-fg)]">You will leave with: </span>
        {module.outcome}
      </div>
      {module.sections.map((section, i) => (
        <Section key={i} section={section} />
      ))}
      {module.thenouNote && (
        <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)]/40 p-5">
          <p className="m-0 text-sm leading-relaxed text-[var(--color-fg)]">{module.thenouNote}</p>
        </div>
      )}
    </article>
  );
}

function Section({ section }: { section: ModuleSection }) {
  switch (section.type) {
    case "lead":
      return <p className="lead text-xl font-normal text-[var(--color-fg-muted)]">{section.text}</p>;
    case "heading":
      return <h2>{section.text}</h2>;
    case "paragraph":
      return <p>{section.text}</p>;
    case "list":
      return (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote>{section.text}</blockquote>;
    case "callout":
      return (
        <div className="my-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 shadow-sm">
          <p className="m-0 mb-1 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">
            {section.title}
          </p>
          <p className="m-0 text-[var(--color-fg-muted)]">{section.text}</p>
        </div>
      );
    default:
      return null;
  }
}
