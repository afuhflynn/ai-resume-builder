import { z } from "zod";

// Shared Schema
export const resumeSchema = z.object({
  personalInfo: z.object({
    fullName: z.string().default(""),
    email: z.string().default(""),
    phone: z.string().default(""),
    location: z.string().default(""),
    website: z.string().default(""),
    linkedin: z.string().default(""),
    jobTitle: z.string().default(""),
  }),
  summary: z.string().default(""),
  experience: z
    .array(
      z.object({
        id: z.string().optional(),
        company: z.string().default(""),
        position: z.string().default(""),
        startDate: z.string().default(""),
        endDate: z.string().default(""),
        current: z.boolean().default(false),
        location: z.string().default(""),
        description: z.string().default(""),
      })
    )
    .default([]),
  education: z
    .array(
      z.object({
        id: z.string().optional(),
        school: z.string().default(""),
        degree: z.string().default(""),
        field: z.string().default(""),
        startDate: z.string().default(""),
        endDate: z.string().default(""),
        current: z.boolean().default(false),
        location: z.string().default(""),
        description: z.string().default(""),
      })
    )
    .default([]),
  skills: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        level: z
          .enum(["Beginner", "Intermediate", "Advanced", "Expert"])
          .default("Intermediate"),
      })
    )
    .default([]),
  completeness: z.number().default(0),
  projects: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().default(""),
        description: z.string().default(""),
        url: z.string().default(""),
        technologies: z.array(z.string()).default([]),
      })
    )
    .default([]),
  certifications: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().default(""),
        issuer: z.string().default(""),
        date: z.string().default(""),
        url: z.string().default(""),
        description: z.string().default(""),
      })
    )
    .default([]),
  leadership: z
    .array(
      z.object({
        id: z.string().optional(),
        role: z.string().default(""),
        organization: z.string().default(""),
        startDate: z.string().default(""),
        endDate: z.string().default(""),
        current: z.boolean().default(false),
        description: z.string().default(""),
        location: z.string().default(""),
      })
    )
    .default([]),
  references: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().default(""),
        title: z.string().default(""),
        company: z.string().default(""),
        email: z.string().default(""),
        phone: z.string().default(""),
        relationship: z.string().default(""),
      })
    )
    .default([]),
  portfolioLinks: z
    .array(
      z.object({
        id: z.string().optional(),
        label: z.string().default(""),
        url: z.string().default(""),
      })
    )
    .default([]),
});

export const optimizeForATSSchema = z.object({
  score: z.number().default(0),
  missing_words: z.string().array().default([]),
  formatting_issues: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string(),
        reason: z.string(),
      })
    )
    .default([]),
  specific_improvements: z.string().array().default([]),
});
