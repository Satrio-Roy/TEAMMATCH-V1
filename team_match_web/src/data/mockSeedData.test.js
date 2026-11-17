import { describe, it, expect } from "vitest";
import {
  initialProfiles,
  initialProjects,
  initialCompetitions,
  initialConversations,
} from "./mockSeedData";

describe("Mock Seed Data Parity Verification", () => {
  it("should have posters for proj-2 and proj-3", () => {
    const proj2 = initialProjects.find((p) => p.id === "proj-2");
    const proj3 = initialProjects.find((p) => p.id === "proj-3");

    expect(proj2?.posterUrl).toBeTruthy();
    expect(proj3?.posterUrl).toBeTruthy();
  });

  it("should have portfolioItems for student-1 through student-6", () => {
    initialProfiles.forEach((profile) => {
      expect(profile.portfolioItems).toBeDefined();
      expect(profile.portfolioItems.length).toBeGreaterThan(0);
      expect(profile.hoursAvailable).toBeGreaterThan(0);
      expect(profile.teamStatus).toBeDefined();
    });
  });

  it("should have posterUrl and delegation quotas for competitions", () => {
    const comp1 = initialCompetitions.find((c) => c.id === "comp-1");
    expect(comp1?.posterUrl).toBeTruthy();
    expect(comp1?.targetTeams).toBe(5);
    expect(comp1?.registeredTeams).toBe(3);
  });

  it("should have isPinned property for conversations", () => {
    const pinnedConv = initialConversations.find((c) => c.isPinned);
    expect(pinnedConv).toBeDefined();
  });
});
