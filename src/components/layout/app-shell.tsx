import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Bookmark, BriefcaseBusiness, ChevronDown, Compass, LogOut, Search, UserRound } from "lucide-react";
import { useApp } from "@/context/app-context";

export function AppShell({ children, footer = false }: { children: ReactNode; footer?: boolean }) {
  const { user, logout, applications } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  function searchJobs(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate({
      to: "/internships",
      search: {
        q: query.trim() || undefined,
        department: user?.role === "student" ? user.department : undefined,
        page: 1,
      },
    });
  }

  const navItems = user?.role === "company"
    ? [{ label: "Dashboard", to: "/company/dashboard", icon: BriefcaseBusiness }, { label: "Post an internship", to: "/company/post", icon: Compass }]
    : [{ label: "Explore", to: "/internships", icon: Compass }, ...(user?.role === "student" ? [{ label: "My feed", to: "/feed", icon: BriefcaseBusiness }] : [])];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-7">
          <Link to="/" className="shrink-0 text-[1.2rem] font-extrabold tracking-[-0.06em] text-foreground" aria-label="Calicut Intern home">
            calicut<span className="text-primary">intern</span>
          </Link>
          <form onSubmit={searchJobs} className="hidden min-w-48 max-w-xl flex-1 items-center gap-2 rounded-xl border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring/40 sm:flex">
            <Search size={17} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <input aria-label="Search internships" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search roles, skills or places" className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground" />
            <button type="submit" className="sr-only">Search</button>
          </form>
          <nav aria-label="Main navigation" className="ml-auto flex items-center gap-1 sm:ml-0 sm:gap-2">
            {navItems.map(({ label, to, icon: Icon }) => (
              <Link key={label} to={to} className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-3 sm:text-sm">
                <Icon size={16} aria-hidden="true" /><span className="hidden md:inline">{label}</span>
              </Link>
            ))}
            {user?.role === "student" && (
              <>
                <Link to="/saved" aria-label="Saved internships" className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"><Bookmark size={18} /></Link>
                <Link to="/applications" aria-label="My applications" className="hidden rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground sm:block"><BriefcaseBusiness size={18} /></Link>
              </>
            )}
            <div className="relative">
              <button type="button" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)} className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
                <Bell size={18} />
                {user && <span className="absolute right-1 top-1 size-2 rounded-full bg-primary ring-2 ring-card" />}
              </button>
              {notificationsOpen && <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl border border-border bg-card p-4 shadow-xl">
                <div className="flex items-center justify-between"><p className="font-bold">Notifications</p><span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-primary">2 new</span></div>
                <div className="mt-3 space-y-3 text-sm">
                  <p className="border-l-2 border-primary pl-3 text-muted-foreground">Your saved roles are waiting. Explore fresh opportunities for your department.</p>
                  {applications.length > 0 && <p className="border-l-2 border-success pl-3 text-muted-foreground">You have {applications.length} application updates to review.</p>}
                  <Link onClick={() => setNotificationsOpen(false)} to="/applications" className="inline-flex items-center gap-1 font-semibold text-primary">View applications <ChevronDown size={14} className="-rotate-90" /></Link>
                </div>
              </div>}
            </div>
            {user ? (
              <div className="group relative">
                <button type="button" className="ml-1 flex items-center gap-2 rounded-full border border-border bg-background p-1 pr-2 text-sm font-semibold hover:bg-muted" aria-label={`Account menu for ${user.name}`}>
                  <span className="grid size-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{user.name.split(" ").map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase()}</span>
                  <span className="hidden max-w-24 truncate sm:inline">{user.name.split(" ")[0]}</span><ChevronDown size={14} className="hidden text-muted-foreground sm:block" />
                </button>
                <div className="invisible absolute right-0 top-11 z-50 w-48 rounded-xl border border-border bg-card p-2 opacity-0 shadow-xl transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {user.role === "student" && <Link to="/profile" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"><UserRound size={15} /> My profile</Link>}
                  {user.role === "admin" && <Link to="/admin" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"><Compass size={15} /> Admin review</Link>}
                  <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-muted"><LogOut size={15} /> Sign out</button>
                </div>
              </div>
            ) : <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-bold text-primary hover:bg-brand-soft">Sign in</Link>}
          </nav>
        </div>
      </header>
      {children}
      {footer && <footer className="border-t border-border bg-card"><div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><span className="font-bold tracking-tight text-foreground">calicut<span className="text-primary">intern</span></span><span>Made for students finding their first step in Kozhikode.</span><span>Sample opportunities for demonstration only.</span></div></footer>}
    </div>
  );
}