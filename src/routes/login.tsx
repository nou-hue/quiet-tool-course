import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";
import { COURSE } from "@/data/course";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="grid min-h-dvh place-items-center bg-[var(--color-bg)] px-4 pt-[var(--grok-banner-h,0px)]">
      <div className="w-full max-w-sm space-y-6 rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-8 shadow-[var(--shadow-soft)]">
        <div className="text-center">
          <p className="font-display text-2xl font-medium text-[var(--color-fg)]">{COURSE.title}</p>
          <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
            Sign in is optional. Your course progress saves on this device either way.
          </p>
        </div>
        {authEnabled ? (
          <div className="space-y-3">
            {GROK_PROVIDERS.map((p) => (
              <Button
                key={p.providerId}
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => signIn(p.providerId, { callbackURL: "/course" })}
              >
                Continue with {p.label}
              </Button>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-[var(--color-fg-subtle)]">Sign-in is disabled.</p>
        )}
        <Button asChild variant="ghost" className="w-full">
          <Link to="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
