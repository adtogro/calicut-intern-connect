import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useApp } from "@/context/app-context";
import type { Internship } from "@/types";

const applicationSchema = z.object({ coverNote: z.string().min(20, "Add at least 20 characters about why this role interests you.").max(900, "Keep your note under 900 characters.") });
type ApplicationForm = z.infer<typeof applicationSchema>;

export function ApplyDialog({ internship, open, onOpenChange }: { internship: Internship; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { user, applyToInternship, applications } = useApp();
  const form = useForm<ApplicationForm>({ resolver: zodResolver(applicationSchema), defaultValues: { coverNote: "" } });
  if (!open) return null;

  function submit(values: ApplicationForm) {
    if (!user || user.role !== "student") {
      toast.error("Sign in as a student before applying.");
      onOpenChange(false);
      return;
    }
    if (applications.some((application) => application.internshipId === internship.id && application.userId === user.id)) {
      toast("You have already applied to this internship.");
      onOpenChange(false);
      return;
    }
    if (applyToInternship(internship.id, values.coverNote)) {
      toast.success("Application sent. Good luck!");
      form.reset();
      onOpenChange(false);
    }
  }

  return <div className="fixed inset-0 z-[70] grid place-items-center bg-foreground/35 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onOpenChange(false); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="apply-title" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Quick application</p><h2 id="apply-title" className="mt-2 text-2xl font-extrabold tracking-tight">Apply to {internship.title}</h2><p className="mt-1 text-sm text-muted-foreground">{internship.company} · {internship.location}</p></div><button type="button" onClick={() => onOpenChange(false)} aria-label="Close application" className="rounded-full px-3 py-1.5 text-lg text-muted-foreground hover:bg-muted">×</button></div>
      <form onSubmit={form.handleSubmit(submit)} className="mt-6 space-y-5">
        <label className="block"><span className="text-sm font-bold">Resume <span className="font-normal text-muted-foreground">(optional · demo only)</span></span><input type="file" accept=".pdf,.doc,.docx" className="mt-2 block w-full rounded-xl border border-input bg-background p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-soft file:px-3 file:py-2 file:text-xs file:font-bold file:text-primary" /><span className="mt-1 block text-xs text-muted-foreground">Your file stays on this device and is not uploaded.</span></label>
        <label className="block"><span className="text-sm font-bold">A short note to the team</span><textarea {...form.register("coverNote")} rows={5} placeholder="Tell them what you hope to learn and what you can bring..." className="mt-2 w-full resize-y rounded-xl border border-input bg-background px-3 py-3 text-sm outline-hidden focus:ring-2 focus:ring-ring/50" />{form.formState.errors.coverNote && <span className="mt-1 block text-xs font-medium text-destructive">{form.formState.errors.coverNote.message}</span>}</label>
        <div className="flex justify-end gap-3 border-t border-border pt-4"><button type="button" onClick={() => onOpenChange(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted">Cancel</button><button type="submit" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Send application</button></div>
      </form>
    </section>
  </div>;
}