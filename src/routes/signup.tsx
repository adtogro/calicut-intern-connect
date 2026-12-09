import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { AuthForm } from "@/components/auth-form";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: pageMeta("Create your account", "Create a student or company demo profile on Calicut Intern.") }),
  component: SignupPage,
});

function SignupPage() {
  return <AppShell><AuthForm mode="signup" /></AppShell>;
}