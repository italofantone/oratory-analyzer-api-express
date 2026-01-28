import { z } from 'zod';

export const analyzeSchema = z.object({
  script: z.string().min(1, 'Script is required'),
});

export type AnalyzeSchema = z.infer<typeof analyzeSchema>;