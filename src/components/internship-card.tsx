import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, MapPin, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/app-context";
import type { Internship } from "@/types";
import { ApplyDialog } from "@/components/internship-apply-dialog";

export function InternshipCard({ internship, compact = false }: { internship: Internship; compact?: boolean }) {
  const { savedIds, toggleSaved, user } = useApp();
  const [applyOpen, setApplyOpen] = useState(false);
  const saved = savedIds.includes(internship.id);

  function save() {
    if (!user || user.role !== "student") {
      toast("Sign in as a student to save internships.");
      return;
    }
    toggleSaved(internship.id);
    toast(saved ? "Removed from your saved list." : "Saved for later.");
  }

  return (
    <article className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-extrabold tracking-tight text-primary">{internship.companyInitials}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link to="/internships/$id" params={{ id: internship.id }} className="line-clamp-2 font-bold leading-5 text-foreground decoration-primary decoration-2 underline-offset-4 group-hover:underline">{internship.title}</Link>
              <p className="mt-1 truncate text-sm font-medium text-muted-foreground">{internship.company}</p>
            </div>
            <button type="button" onClick={save} aria-label={saved ? "Remove saved internship" : "Save internship"} className={`shrink-0 rounded-lg p-2 transition-colors ${saved ? "bg-brand-soft text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}><Bookmark size={18} fill={saved ? "currentColor" : "none"} /></button>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1"><MapPin size={14} />{internship.location}</span>
        <span className="rounded-full bg-secondary px-2.5 py-1 font-semibold text-secondary-foreground">{internship.mode}</span>
        <span>{internship.postedDaysAgo === 0 ? "Posted today" : `${internship.postedDaysAgo} days ago`}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${internship.paid ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{internship.stipend}</span>
        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{internship.duration}</span>
        {internship.eligibleDepartments.slice(0, compact ? 2 : 3).map((department) => <span key={department} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{department}</span>)}
        {internship.eligibleDepartments.length > (compact ? 2 : 3) && <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">+{internship.eligibleDepartments.length - (compact ? 2 : 3)}</span>}
      </div>
      {!compact && <div className="mt-5 flex items-center justify-between border-t border-border pt-4"><span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Sparkles size={14} className="text-primary" />{internship.openings} opening{internship.openings === 1 ? "" : "s"} · closes in {internship.closingDays} days</span><button type="button" onClick={() => setApplyOpen(true)} className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90">Quick apply</button></div>}
      {compact && <div className="mt-4 flex justify-end"><button type="button" onClick={() => setApplyOpen(true)} className="text-sm font-bold text-primary hover:underline">Apply now</button></div>}
      <ApplyDialog internship={internship} open={applyOpen} onOpenChange={setApplyOpen} />
    </article>
  );
}