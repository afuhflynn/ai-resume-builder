import { describe, it, expect } from "vitest";
import { calculateCompleteness } from "@/lib/resume-completeness";
import { getTemplateSlug } from "@/lib/resume-html-generator";

describe("calculateCompleteness", () => {
  const base = {
    personalInfo: { fullName: "", email: "" },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
  };

  it("returns 0 for an empty resume", () => {
    expect(calculateCompleteness(base)).toBe(0);
  });

  it("awards core sections and caps at 100", () => {
    const data = {
      personalInfo: { fullName: "Jane Doe", email: "jane@example.com" },
      summary: "Summary",
      experience: [{}],
      education: [{}],
      skills: [{}],
      projects: [{}],
    };
    expect(calculateCompleteness(data)).toBe(15 + 5 + 10 + 20 + 10 + 10 + 5);
  });

  it("awards bonus points for extended sections", () => {
    const data = {
      personalInfo: { fullName: "Jane Doe", email: "jane@example.com" },
      summary: "Summary",
      experience: [{}],
      education: [{}],
      skills: [{}],
      projects: [{}],
      certifications: [{}],
      leadership: [{}],
      references: [{}],
      portfolioLinks: [{}],
    };
    expect(calculateCompleteness(data)).toBe(95);
  });

  it("a full resume reaches the max score", () => {
    const data = {
      personalInfo: { fullName: "Jane Doe", email: "jane@example.com" },
      summary: "Summary",
      experience: [{}],
      education: [{}],
      skills: [{}],
      projects: [{}],
      certifications: [{}],
      leadership: [{}],
      references: [{}],
      portfolioLinks: [{}],
      extra: [{}],
    };
    expect(calculateCompleteness(data)).toBe(95);
  });
});

describe("getTemplateSlug", () => {
  it("maps exact slugs", () => {
    expect(getTemplateSlug("ats-scannable")).toBe("ats-scannable");
    expect(getTemplateSlug("unesco")).toBe("unesco");
    expect(getTemplateSlug("timeline")).toBe("timeline");
    expect(getTemplateSlug("infographic")).toBe("infographic");
    expect(getTemplateSlug("executive")).toBe("executive");
    expect(getTemplateSlug("creative")).toBe("creative");
    expect(getTemplateSlug("professional")).toBe("professional");
    expect(getTemplateSlug("minimalist")).toBe("minimalist");
    expect(getTemplateSlug("glass")).toBe("glass");
    expect(getTemplateSlug("technical")).toBe("technical");
    expect(getTemplateSlug("academic")).toBe("academic");
    expect(getTemplateSlug("modern")).toBe("modern");
  });

  it("falls back to modern for unknown ids", () => {
    expect(getTemplateSlug(null)).toBe("modern");
    expect(getTemplateSlug("")).toBe("modern");
    expect(getTemplateSlug("make-it-pretty")).toBe("modern");
  });

  it("matches templates by name too", () => {
    expect(getTemplateSlug("cm123", "ATS Scannable")).toBe("ats-scannable");
    expect(getTemplateSlug("cm123", "UNESCO Professional")).toBe("unesco");
  });

  it("maps all 12 seeded template names to their slugs", () => {
    const seeded = [
      ["Modern", "modern"],
      ["Professional", "professional"],
      ["Executive", "executive"],
      ["Creative", "creative"],
      ["Minimalist", "minimalist"],
      ["Glass", "glass"],
      ["Technical", "technical"],
      ["Academic", "academic"],
      ["UNESCO", "unesco"],
      ["Timeline", "timeline"],
      ["Infographic", "infographic"],
      ["ATS Scannable", "ats-scannable"],
    ];
    for (const [name, slug] of seeded) {
      expect(getTemplateSlug("cm123", name)).toBe(slug);
    }
  });

  it("is case-insensitive", () => {
    expect(getTemplateSlug("ATS-SCannable")).toBe("ats-scannable");
    expect(getTemplateSlug("Creative")).toBe("creative");
  });
});