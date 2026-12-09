import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Compass, MapPin, Search, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { InternshipCard } from "@/components/internship-card";
import { useApp } from "@/context/app-context";
import { MOCK_INTERNSHIPS } from "@/data/mock-data";
import { pageMeta } from "@/lib/page-meta";
import { DEPARTMENTS } from "@/types";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Find your first internship in Calicut", "Discover student internships around Kozhikode, matched to your FYUGP department.") }),
  component: HomePage,
});

function HomePage() {
  const { user, hydrated } = useApp();
  const navigate = useNavigate();
  const [department, setDepartment] = useState("All departments");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (hydrated && user?.role === "student" && department === "All departments" && user.department) setDepartment(user.department);
  }, [department, hydrated, user]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate({ to: "/internships", search: { q: query.trim() || undefined, department: department === "All departments" ? undefined : department, page: 1 } });
  }

  const featured = MOCK_INTERNSHIPS.filter((internship) => department === "All departments" || internship.eligibleDepartments.includes(department as (typeof DEPARTMENTS)[number])).slice(0, 3);

  return <AppShell footer>
    <main>
      <section className="relative overflow-hidden border-b border-border bg-card">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 size-[32rem] rounded-full border-[1px] border-primary/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-12 size-[22rem] rounded-full border-[1px] border-primary/10" />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.13em] text-primary"><Sparkles size={14} /> Your next chapter starts here</p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-7xl">Find your first <span className="text-primary">internship</span> in Calicut.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Real-world learning, right around the corner. Discover opportunities that welcome your department and your curiosity.</p>
            <form onSubmit={submitSearch} className="mt-8 grid gap-2 rounded-2xl border border-border bg-background p-2 shadow-lg shadow-primary/5 sm:grid-cols-[1fr_210px_auto]">
              <label className="flex items-center gap-2 px-3"><Search size={18} className="shrink-0 text-muted-foreground" /><input aria-label="What are you looking for?" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Role, skill or company" className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground" /></label>
              <label className="flex items-center gap-2 border-t border-border px-3 sm:border-l sm:border-t-0"><MapPin size={17} className="shrink-0 text-muted-foreground" /><select aria-label="Choose department" value={department} onChange={(event) => setDepartment(event.target.value)} className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-hidden"><option>All departments</option>{DEPARTMENTS.map((item) => <option key={item}>{item}</option>)}</select></label>
              <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground transition-colors hover:bg-primary/90">Find internships <ArrowRight size={16} /></button>
            </form>
            <p className="mt-3 text-xs text-muted-foreground">Search stays shareable · choose your department to see a better fit.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="absolute -left-7 top-10 z-10 rounded-2xl border border-border bg-card p-4 shadow-xl sm:-left-12"><div className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-xl bg-success/10 text-success"><Check size={18} /></span><div><p className="text-xs font-bold">Made for your degree</p><p className="text-[11px] text-muted-foreground">{user?.department ?? "19 departments"}</p></div></div></div>
            <div className="rounded-[2rem] border border-border bg-background p-5 shadow-2xl shadow-primary/10 sm:p-7">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">A little closer</span><span className="rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-bold text-success">OPEN NOW</span></div>
              <div className="mt-8 flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-lg font-extrabold text-primary">CL</span><div><p className="text-sm font-bold">Coastline Labs</p><p className="mt-1 text-xs text-muted-foreground">Cyberpark · Hybrid</p></div></div>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Frontend Development Intern</h2>
              <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">₹8,000 / month</span><span className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">3 months</span></div>
              <div className="mt-6 rounded-2xl bg-card p-4"><div className="flex items-center justify-between text-xs"><span className="font-bold">Your first step</span><span className="text-muted-foreground">Profile match</span></div><div className="mt-3 h-2 rounded-full bg-muted"><div className="h-2 w-3/4 rounded-full bg-primary" /></div><p className="mt-2 text-[11px] text-muted-foreground">A small profile goes a long way.</p></div>
              <Link to="/internships/ci-001" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground">See this opportunity <ArrowUpRight size={15} /></Link>
            </div>
            <div className="absolute -bottom-5 -right-4 z-10 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-right-8"><p className="text-xs font-bold">Kozhikode, Kerala</p><p className="mt-1 text-[11px] text-muted-foreground">Small steps, close to home</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Picked for students</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">A good place to begin.</h2><p className="mt-2 text-sm text-muted-foreground">A few sample opportunities to get you exploring.</p></div><Link to="/internships" search={{ department: user?.role === "student" ? user.department : undefined }} className="inline-flex items-center gap-2 text-sm font-bold text-primary">Browse all internships <ArrowRight size={16} /></Link></div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">{featured.length ? featured.map((internship) => <InternshipCard key={internship.id} internship={internship} compact />) : MOCK_INTERNSHIPS.slice(0, 3).map((internship) => <InternshipCard key={internship.id} internship={internship} compact />)}</div>
      </section>

      <section className="border-y border-border bg-card"><div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">How it works</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">From curious to career-ready.</h2><p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">You do not need everything figured out. Start with one profile and one opportunity that feels right.</p><Link to="/signup" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Create your profile <ArrowRight size={16} /></Link></div><div className="grid gap-4 sm:grid-cols-3">{[{ number: "01", title: "Choose your path", body: "Tell us your department and what you want to explore." }, { number: "02", title: "Find your fit", body: "Browse Calicut opportunities open to your course." }, { number: "03", title: "Take the first step", body: "Apply, save roles, and follow your progress." }].map((step) => <article key={step.number} className="rounded-2xl border border-border bg-background p-5"><span className="text-xs font-extrabold tracking-widest text-primary">{step.number}</span><h3 className="mt-5 font-bold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.body}</p></article>)}</div></div></section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Every department has a starting point</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight">Explore by what you study.</h2></div><ArrowDownRight className="mt-3 hidden text-primary sm:block" size={26} /></div><div className="mt-7 flex flex-wrap gap-2">{DEPARTMENTS.map((item) => <Link key={item} to="/internships" search={{ department: item }} className="rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-brand-soft hover:text-primary">{item}</Link>)}</div></section>
    </main>
  </AppShell>;
}