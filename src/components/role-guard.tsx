import { useEffect, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { useApp } from "@/context/app-context";
import type { UserRole } from "@/types";

export function RoleGuard({ role, children }: { role: UserRole; children: ReactNode }) {
  const { user, hydrated } = useApp();
  const navigate = useNavigate();
  const allowed = user?.role === role;

  useEffect(() => {
    if (hydrated && !allowed) void navigate({ to: "/login" });
  }, [allowed, hydrated, navigate]);

  if (!hydrated || !allowed) {
    return <main className="mx-auto grid min-h-[65vh] max-w-lg place-items-center px-5 py-12"><div className="w-full rounded-3xl border border-border bg-card p-8 text-center shadow-sm"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand-soft text-primary"><LockKeyhole size={22} /></span><h1 className="mt-4 text-xl font-bold">Sign in to continue</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">This page is for {role === "student" ? "students" : role === "company" ? "company teams" : "platform administrators"}. Choose a demo account to continue.</p><Link to="/login" className="mt-5 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Go to sign in</Link></div></main>;
  }

  return <>{children}</>;
}