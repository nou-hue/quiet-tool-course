import { useState } from "react";
import type { TemplateItem } from "@/data/course";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

export function TemplateCards({ templates }: { templates: TemplateItem[] }) {
  if (!templates.length) return null;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--color-fg)]">
          Templates
        </h2>
        <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
          Copy into your notes, Projects, or workspace. Adapt freely.
        </p>
      </div>
      <div className="grid gap-4">
        {templates.map((t) => (
          <TemplateCard key={t.id} template={t} />
        ))}
      </div>
    </section>
  );
}

function TemplateCard({ template }: { template: TemplateItem }) {
  const [copied, setCopied] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-xl">{template.title}</CardTitle>
            <CardDescription className="mt-1">{template.description}</CardDescription>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={async () => {
              await navigator.clipboard.writeText(template.content);
              setCopied(true);
              toast.success("Template copied");
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-[var(--radius-md)] bg-[var(--color-bg-soft)] p-4 font-mono text-xs leading-relaxed text-[var(--color-fg-muted)]">
          {template.content}
        </pre>
      </CardContent>
    </Card>
  );
}
