import { MOCK_APPLICATIONS, MOCK_INTERNSHIPS } from "@/data/mock-data";
import type { Application, Internship, InternshipFilters, InternshipPage } from "@/types";

const PAGE_SIZE = 6;

function includesText(value: string, search: string) {
  return value.toLocaleLowerCase().includes(search.toLocaleLowerCase());
}

function durationInWeeks(value: string) {
  const amount = Number.parseInt(value, 10);
  if (!Number.isFinite(amount)) return 0;
  return value.toLowerCase().includes("month") ? amount * 4 : amount;
}

function estimatedStipend(value: string) {
  const amount = Number.parseInt(value.replaceAll(",", ""), 10);
  return Number.isFinite(amount) ? amount : 0;
}

export async function getInternships(filters: InternshipFilters = {}): Promise<InternshipPage> {
  const query = filters.q?.trim() ?? "";
  const location = filters.location?.trim() ?? "";
  const department = filters.department?.trim() ?? "";
  const filtered = MOCK_INTERNSHIPS.filter((internship) => {
    if (internship.status === "Closed") return false;
    if (department && department !== "All" && !internship.eligibleDepartments.includes(department as (typeof internship.eligibleDepartments)[number])) return false;
    if (location && !includesText(internship.location, location)) return false;
    if (filters.mode && filters.mode !== "All" && internship.mode !== filters.mode) return false;
    if (filters.paid === "paid" && !internship.paid) return false;
    if (filters.paid === "unpaid" && internship.paid) return false;
    const weeks = durationInWeeks(internship.duration);
    if (filters.duration === "short" && weeks > 4) return false;
    if (filters.duration === "medium" && (weeks <= 4 || weeks > 12)) return false;
    if (filters.duration === "long" && weeks <= 12) return false;
    if (query) {
      const searchable = [internship.title, internship.company, internship.location, ...internship.skills].join(" ");
      if (!includesText(searchable, query)) return false;
    }
    return true;
  });

  const sort = filters.sort ?? "recent";
  filtered.sort((a, b) => {
    if (sort === "deadline") return a.closingDays - b.closingDays;
    if (sort === "stipend") return estimatedStipend(b.stipend) - estimatedStipend(a.stipend);
    return a.postedDaysAgo - b.postedDaysAgo;
  });

  const page = Math.max(1, filters.page ?? 1);
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: filtered.slice(start, start + PAGE_SIZE),
    total: filtered.length,
    page,
    pageSize: PAGE_SIZE,
  };
}

export async function getAllInternships(): Promise<Internship[]> {
  return MOCK_INTERNSHIPS.filter((internship) => internship.status !== "Closed");
}

export async function getInternshipById(id: string): Promise<Internship | undefined> {
  return MOCK_INTERNSHIPS.find((internship) => internship.id === id);
}

export async function getApplicationsForStudent(userId: string): Promise<Application[]> {
  return MOCK_APPLICATIONS.filter((application) => application.userId === userId);
}

export async function getSimilarInternships(internship: Internship): Promise<Internship[]> {
  return MOCK_INTERNSHIPS.filter((candidate) =>
    candidate.id !== internship.id && candidate.eligibleDepartments.some((department) => internship.eligibleDepartments.includes(department)),
  ).slice(0, 3);
}