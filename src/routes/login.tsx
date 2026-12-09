import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { AuthForm } from "@/components/auth-form";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: pageMeta("Sign in", "Sign in to Calicut Intern to follow internships and applications.") }),
  component: LoginPage,
});

function LoginPage() {
  return <AppShell><AuthForm mode="login" /></AppShell>;
}