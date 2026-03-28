import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  pageCount: z.number().int().positive().optional(),
  publishedDate: z
    .string()
    .datetime({ offset: true })
    .or(z.date())
    .optional()
    .transform((val) => (val ? new Date(val) : undefined)),
  thumbnailUrl: z.string().url('Invalid URL format').optional(),
  shortDescription: z.string().max(1000).optional(),
  longDescription: z.string().optional(),
  status: z.enum(['PUBLISH', 'MEAP']).default('PUBLISH'),
  authors: z.array(z.string()).min(1, 'At least one author is required'),
});

export type BookSchema = z.infer<typeof bookSchema>;
