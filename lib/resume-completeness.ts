export type ResumeDataForCompleteness = {
  personalInfo: { fullName?: string; email?: string };
  summary?: string;
  experience: unknown[];
  education: unknown[];
  skills: unknown[];
  projects: unknown[];
  certifications?: unknown[];
  leadership?: unknown[];
  references?: unknown[];
  portfolioLinks?: unknown[];
};

export function calculateCompleteness(data: ResumeDataForCompleteness): number {
  let score = 0;
  if (data.personalInfo.fullName) score += 15;
  if (data.personalInfo.email) score += 5;
  if (data.summary) score += 10;
  if (data.experience.length > 0) score += 20;
  if (data.education.length > 0) score += 10;
  if (data.skills.length > 0) score += 10;
  if (data.projects.length > 0) score += 5;
  if ((data.certifications?.length || 0) > 0) score += 5;
  if ((data.leadership?.length || 0) > 0) score += 5;
  if ((data.references?.length || 0) > 0) score += 5;
  if ((data.portfolioLinks?.length || 0) > 0) score += 5;
  return Math.min(score, 100);
}