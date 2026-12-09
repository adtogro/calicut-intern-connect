import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, GraduationCap, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/app-context";
import { DEPARTMENTS, type AppUser, type Department, type UserRole } from "@/types";

const signupSchema = z.object({
  role: z.enum(["student", "company"]),
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters."),
  college: z.string(),
  department: z.enum(DEPARTMENTS),
  semester: z.string(),
  phone: z.string(),
  industry: z.string(),
  website: z.string(),
  location: z.string(),
}).superRefine((values, context) => {
  if (values.role === "student") {
    if (values.college.trim().length < 2) context.addIssue({ code: "custom", path: ["college"], message: "Add your college name." });
    if (!values.semester) context.addIssue({ code: "custom", path: ["semester"], message: "Choose your semester." });
  } else {
    if (values.industry.trim().length < 2) context.addIssue({ code: "custom", path: ["industry"], message: "Add your industry." });
    if (values.location.trim().length < 2) context.addIssue({ code: "custom", path: ["location"], message: "Add your location." });
  }
});

const loginSchema = z.object({ role: z.enum(["student", "company", "admin"]), email: z.string().email("Enter a valid email address."), password: z.string().min(1, "Enter your password.") });
type SignupValues = z.infer<typeof signupSchema>;
type LoginValues = z.infer<typeof loginSchema>;

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const { login, register: registerUser } = useApp();
  const navigate = useNavigate();
  const [signupRole, setSignupRole] = useState<"student" | "company">("student");
  const [loginRole, setLoginRole] = useState<UserRole>("student");
  const signupForm = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { role: "student", name: "", email: "", password: "", college: "", department: DEPARTMENTS[0], semester: "", phone: "", industry: "", website: "", location: "" },
  });
  const loginForm = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { role: "student", email: "", password: "" } });

  function chooseLoginRole(role: UserRole) {
    setLoginRole(role);
    loginForm.setValue("role", role);
  }

  function chooseSignupRole(role: "student" | "company") {
    setSignupRole(role);
    signupForm.setValue("role", role, { shouldValidate: true });
  }

  function finishLogin(values: LoginValues) {
    login(values.role);
    toast.success(`Welcome to Calicut Intern${values.role === "admin" ? " admin preview" : ""}.`);
    if (values.role === "company") void navigate({ to: "/company/dashboard" });
    else if (values.role === "admin") void navigate({ to: "/admin" });
    else void navigate({ to: "/feed" });
  }

  function finishSignup(values: SignupValues) {
    const profile: Omit<AppUser, "id" | "skills" | "projects"> = values.role === "student"
      ? { role: "student", name: values.name, email: values.email, college: values.college, department: values.department as Department, semester: values.semester, phone: values.phone, headline: `${values.semester} FYUGP student`, about: "", }
      : { role: "company", name: values.name, email: values.email, industry: values.industry, website: values.website, location: values.location };
    registerUser(profile);
    toast.success("Your demo profile is ready.");
    if (values.role === "company") void navigate({ to: "/company/dashboard" });
    else void navigate({ to: "/feed" });
  }

  const currentRole = isSignup ? signupRole : loginRole;
  const setRole = isSignup ? chooseSignupRole : chooseLoginRole;

  return <main className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1180px] items-center gap-8 px-4 py-10 lg:grid-cols-[1fr_0.95fr] lg:px-8">
    <div className="order-2 max-w-xl lg:order-1">
      <Link to="/" className="text-sm font-bold text-primary">← Back to Calicut Intern</Link>
      <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-primary"><GraduationCap size={15} /> Made for FYUGP students in Calicut</div>
      <h1 className="mt-5 max-w-lg text-4xl font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-5xl">Your first internship is closer than you think.</h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">Build your profile, find work that fits your department, and keep every application in one place.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3"><div className="rounded-2xl border border-border bg-card p-4"><p className="text-xl font-extrabold text-primary">19</p><p className="mt-1 text-xs text-muted-foreground">departments welcome</p></div><div className="rounded-2xl border border-border bg-card p-4"><p className="text-xl font-extrabold text-primary">25</p><p className="mt-1 text-xs text-muted-foreground">sample opportunities</p></div><div className="rounded-2xl border border-border bg-card p-4"><p className="text-xl font-extrabold text-primary">1 place</p><p className="mt-1 text-xs text-muted-foreground">to track your progress</p></div></div>
      <p className="mt-5 text-xs text-muted-foreground">Demo accounts use sample data. No email is sent and no password is stored.</p>
    </div>
    <section className="order-1 rounded-[2rem] border border-border bg-card p-5 shadow-xl shadow-primary/5 sm:p-8 lg:order-2">
      <div className="flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{isSignup ? "Get started" : "Welcome back"}</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight">{isSignup ? "Create your account" : "Sign in to your account"}</h2></div><span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-primary"><BriefcaseBusiness size={21} /></span></div>
      <div className="mt-6 grid grid-cols-2 rounded-xl bg-muted p-1">
        {(["student", "company"] as const).map((role) => <button key={role} type="button" onClick={() => setRole(role)} className={`rounded-lg px-3 py-2.5 text-sm font-bold capitalize transition-colors ${currentRole === role ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>{role}</button>)}
      </div>
      {isSignup ? <form onSubmit={signupForm.handleSubmit(finishSignup)} className="mt-5 space-y-3.5">
        <Field label={signupRole === "student" ? "Full name" : "Company name"} error={signupForm.formState.errors.name?.message}><input {...signupForm.register("name")} placeholder={signupRole === "student" ? "e.g. Amina Rahman" : "e.g. Coastline Labs"} className={inputClass} /></Field>
        <Field label="Email" error={signupForm.formState.errors.email?.message}><input type="email" autoComplete="email" {...signupForm.register("email")} placeholder="you@example.com" className={inputClass} /></Field>
        <Field label="Password" error={signupForm.formState.errors.password?.message}><input type="password" autoComplete="new-password" {...signupForm.register("password")} placeholder="At least 8 characters" className={inputClass} /></Field>
        {signupRole === "student" ? <>
          <Field label="College" error={signupForm.formState.errors.college?.message}><input {...signupForm.register("college")} placeholder="Your college in or near Calicut" className={inputClass} /></Field>
          <div className="grid gap-3 sm:grid-cols-2"><Field label="Department" error={signupForm.formState.errors.department?.message}><select {...signupForm.register("department")} className={inputClass}>{DEPARTMENTS.map((department) => <option key={department}>{department}</option>)}</select></Field><Field label="Semester" error={signupForm.formState.errors.semester?.message}><select {...signupForm.register("semester")} className={inputClass}><option value="">Choose semester</option>{[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => <option key={semester}>Semester {semester}</option>)}</select></Field></div>
          <Field label="Phone (optional)"><input type="tel" {...signupForm.register("phone")} placeholder="+91" className={inputClass} /></Field>
        </> : <>
          <Field label="Industry" error={signupForm.formState.errors.industry?.message}><input {...signupForm.register("industry")} placeholder="Technology, media, banking..." className={inputClass} /></Field>
          <Field label="Website (optional)"><input {...signupForm.register("website")} placeholder="https://yourcompany.example" className={inputClass} /></Field>
          <Field label="Location" error={signupForm.formState.errors.location?.message}><input {...signupForm.register("location")} placeholder="Kozhikode, Kerala" className={inputClass} /></Field>
        </>}
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-extrabold text-primary-foreground transition-colors hover:bg-primary/90">Create demo account <ArrowRight size={16} /></button>
      </form> : <form onSubmit={loginForm.handleSubmit(finishLogin)} className="mt-5 space-y-4">
        <Field label="Email" error={loginForm.formState.errors.email?.message}><input type="email" autoComplete="email" {...loginForm.register("email")} placeholder="you@example.com" className={inputClass} /></Field>
        <Field label="Password" error={loginForm.formState.errors.password?.message}><input type="password" autoComplete="current-password" {...loginForm.register("password")} placeholder="Enter any password" className={inputClass} /></Field>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-extrabold text-primary-foreground transition-colors hover:bg-primary/90">Continue as {loginRole} <ArrowRight size={16} /></button>
        <button type="button" onClick={() => { chooseLoginRole("admin"); loginForm.setValue("email", "admin@calicutintern.demo"); loginForm.setValue("password", "demo-preview"); }} className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground hover:bg-muted"><ShieldCheck size={16} /> Use admin preview account</button>
        <p className="rounded-xl bg-muted p-3 text-xs leading-5 text-muted-foreground">For this frontend demo, any valid email and a password will open a sample {loginRole} account. Nothing is sent to a server.</p>
      </form>}
      <p className="mt-5 text-center text-sm text-muted-foreground">{isSignup ? "Already have an account?" : "New to Calicut Intern?"} <Link to={isSignup ? "/login" : "/signup"} className="font-bold text-primary">{isSignup ? "Sign in" : "Create an account"}</Link></p>
    </section>
  </main>;
}

const inputClass = "mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-hidden transition-shadow focus:ring-2 focus:ring-ring/40";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block text-sm font-semibold">{label}{children}{error && <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>}</label>;
}