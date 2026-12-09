import { describe, expect, it } from "vitest";
import { MOCK_INTERNSHIPS } from "@/data/mock-data";
import { getInternships } from "@/services/api";

describe("internship discovery", () => {
  it("includes only roles eligible for the selected department", async () => {
    const result = await getInternships({ department: "Journalism", page: 1 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.items.every((role) => role.eligibleDepartments.includes("Journalism"))).toBe(true);
  });

  it("searches the title, company, skills, and location", async () => {
    const titleMatch = await getInternships({ q: "Frontend Development Intern", department: "All" });
    const companyMatch = await getInternships({ q: "Coastline Labs", department: "All" });
    const skillMatch = await getInternships({ q: "Soldering", department: "All" });
    const locationMatch = await getInternships({ q: "Beypore", department: "All" });
    expect(titleMatch.items.some((role) => role.id === "ci-001")).toBe(true);
    expect(companyMatch.items.some((role) => role.company === "Coastline Labs")).toBe(true);
    expect(skillMatch.items.some((role) => role.id === "ci-007")).toBe(true);
    expect(locationMatch.items.some((role) => role.location.includes("Beypore"))).toBe(true);
  });

  it("keeps paid filters and pagination consistent with the matching count", async () => {
    const paid = await getInternships({ department: "All", paid: "paid", page: 1 });
    const secondPage = await getInternships({ department: "All", page: 2 });
    expect(paid.items.every((role) => role.paid)).toBe(true);
    expect(paid.total).toBe(MOCK_INTERNSHIPS.filter((role) => role.paid && role.status !== "Closed").length);
    expect(secondPage.page).toBe(2);
    expect(secondPage.items[0]?.id).not.toBe(paid.items[0]?.id);
  });
});