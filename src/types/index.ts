export const DEPARTMENTS = [
  "Computer Science",
  "Commerce",
  "Economics",
  "English",
  "Malayalam",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Botany",
  "Zoology",
  "Psychology",
  "Sociology",
  "History",
  "Political Science",
  "Journalism",
  "Business Administration",
  "Statistics",
  "Electronics",
  "Other",
] as const;

export type Department = (typeof DEPARTMENTS)[number];
export type UserRole = "student" | "company" | "admin";
export type WorkMode = "On-site" | "Hybrid" | "Remote";
export type ApplicationStatus = "Applied" | "Shortlisted" | "Interview" | "Selected" | "Rejected";

export interface Internship {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  companyCategory: string;
  location: string;
  mode: WorkMode;
  stipend: string;
  duration: string;
  eligibleDepartments: Department[];
  postedDaysAgo: number;
  closingDays: number;
  openings: number;
  description: string;
  skills: string[];
  responsibilities: string[];
  paid: boolean;
  ownerId?: string;
  status?: "Open" | "Closed";
}

export interface AppUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  department?: Department;
  college?: string;
  semester?: string;
  phone?: string;
  headline?: string;
  about?: string;
  skills: string[];
  projects: string[];
  resumeName?: string;
  industry?: string;
  website?: string;
  location?: string;
}

export interface Application {
  id: string;
  internshipId: string;
  userId: string;
  status: ApplicationStatus;
  appliedDaysAgo: number;
  coverNote: string;
}

export interface InternshipFilters {
  q?: string;
  department?: string;
  location?: string;
  mode?: string;
  paid?: string;
  duration?: string;
  sort?: string;
  page?: number;
}

export interface InternshipPage {
  items: Internship[];
  total: number;
  page: number;
  pageSize: number;
}

export interface NewInternship {
  title: string;
  description: string;
  eligibleDepartments: Department[];
  skills: string[];
  stipend: string;
  duration: string;
  location: string;
  mode: WorkMode;
  openings: number;
  closingDays: number;
}