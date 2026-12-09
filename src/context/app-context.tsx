import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MOCK_APPLICATIONS, MOCK_INTERNSHIPS, MOCK_USERS } from "@/data/mock-data";
import type { Application, AppUser, Internship, NewInternship, UserRole } from "@/types";

interface StoredAppState {
  user: AppUser | null;
  savedIds: string[];
  applications: Application[];
  internships: Internship[];
}

interface AppContextValue extends StoredAppState {
  hydrated: boolean;
  login: (role: UserRole) => AppUser;
  register: (profile: Omit<AppUser, "id" | "skills" | "projects">) => AppUser;
  logout: () => void;
  toggleSaved: (internshipId: string) => void;
  applyToInternship: (internshipId: string, coverNote: string) => boolean;
  updateProfile: (updates: Partial<AppUser>) => void;
  createInternship: (draft: NewInternship, companyName: string, ownerId: string) => Internship;
  updateInternship: (internshipId: string, updates: Partial<Internship>) => void;
  closeInternship: (internshipId: string) => void;
  deleteInternship: (internshipId: string) => void;
  updateApplicationStatus: (applicationId: string, status: Application["status"]) => void;
}

const STORAGE_KEY = "calicut-intern-demo-v1";
const AppContext = createContext<AppContextValue | null>(null);

function setMockCookie(role: UserRole | null) {
  if (typeof document === "undefined") return;
  document.cookie = role ? `calicut_session=${role}; Path=/; SameSite=Lax` : "calicut_session=; Path=/; Max-Age=0; SameSite=Lax";
}

function isAppUser(value: unknown): value is AppUser {
  return typeof value === "object" && value !== null && "role" in value && "name" in value && "id" in value;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [internships, setInternships] = useState<Internship[]>(MOCK_INTERNSHIPS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StoredAppState>;
        if (isAppUser(parsed.user)) setUser(parsed.user);
        if (Array.isArray(parsed.savedIds)) setSavedIds(parsed.savedIds.filter((id): id is string => typeof id === "string"));
        if (Array.isArray(parsed.applications)) setApplications(parsed.applications as Application[]);
        if (Array.isArray(parsed.internships)) setInternships(parsed.internships as Internship[]);
        if (isAppUser(parsed.user)) setMockCookie(parsed.user.role);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const snapshot: StoredAppState = { user, savedIds, applications, internships };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  }, [applications, hydrated, internships, savedIds, user]);

  const login = useCallback((role: UserRole) => {
    const demoUser = MOCK_USERS.find((candidate) => candidate.role === role);
    if (!demoUser) throw new Error("This demo role is not available.");
    setUser(demoUser);
    if (role === "student") setApplications(MOCK_APPLICATIONS);
    setMockCookie(role);
    return demoUser;
  }, []);

  const register = useCallback((profile: Omit<AppUser, "id" | "skills" | "projects">) => {
    const newUser: AppUser = {
      ...profile,
      id: `${profile.role}-${Date.now()}`,
      skills: [],
      projects: [],
    };
    setUser(newUser);
    setApplications([]);
    setMockCookie(newUser.role);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setMockCookie(null);
  }, []);

  const toggleSaved = useCallback((internshipId: string) => {
    setSavedIds((current) => current.includes(internshipId) ? current.filter((id) => id !== internshipId) : [...current, internshipId]);
  }, []);

  const applyToInternship = useCallback((internshipId: string, coverNote: string) => {
    if (applications.some((application) => application.internshipId === internshipId && application.userId === user?.id)) return false;
    const nextApplication: Application = {
      id: `app-${Date.now()}`,
      internshipId,
      userId: user?.id ?? "student-demo",
      status: "Applied",
      appliedDaysAgo: 0,
      coverNote,
    };
    setApplications((current) => [nextApplication, ...current]);
    return true;
  }, [applications, user?.id]);

  const updateProfile = useCallback((updates: Partial<AppUser>) => {
    setUser((current) => current ? { ...current, ...updates } : current);
  }, []);

  const createInternship = useCallback((draft: NewInternship, companyName: string, ownerId: string) => {
    const newInternship: Internship = {
      ...draft,
      id: `custom-${Date.now()}`,
      company: companyName,
      companyInitials: companyName.split(/\s+/).map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase(),
      companyCategory: "Local company",
      postedDaysAgo: 0,
      paid: !draft.stipend.toLowerCase().includes("unpaid"),
      ownerId,
      status: "Open",
    };
    setInternships((current) => [newInternship, ...current]);
    return newInternship;
  }, []);

  const updateInternship = useCallback((internshipId: string, updates: Partial<Internship>) => {
    setInternships((current) => current.map((internship) => internship.id === internshipId ? { ...internship, ...updates } : internship));
  }, []);

  const closeInternship = useCallback((internshipId: string) => updateInternship(internshipId, { status: "Closed" }), [updateInternship]);
  const deleteInternship = useCallback((internshipId: string) => setInternships((current) => current.filter((internship) => internship.id !== internshipId)), []);
  const updateApplicationStatus = useCallback((applicationId: string, status: Application["status"]) => {
    setApplications((current) => current.map((application) => application.id === applicationId ? { ...application, status } : application));
  }, []);

  const value = useMemo<AppContextValue>(() => ({
    user, savedIds, applications, internships, hydrated, login, register, logout, toggleSaved, applyToInternship,
    updateProfile, createInternship, updateInternship, closeInternship, deleteInternship, updateApplicationStatus,
  }), [user, savedIds, applications, internships, hydrated, login, register, logout, toggleSaved, applyToInternship, updateProfile, createInternship, updateInternship, closeInternship, deleteInternship, updateApplicationStatus]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}