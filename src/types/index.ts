export const ROLE = {
  JOB_SEEKER: "job_seeker",
  COMPANY: "company",
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];
