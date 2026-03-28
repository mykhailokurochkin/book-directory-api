import { z } from 'zod';

const publishedDateSchema = z
  .union([
    z.string().datetime({ offset: true }),
    z.object({ date: z.string().datetime({ offset: true }) }),
  ])
  .optional()
  .transform((val) => {
    if (!val) return undefined;
    const dateStr = typeof val === 'string' ? val : val.date;
    return new Date(dateStr);
  });

export const bookSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  pageCount: z.number().int().positive().optional(),
  publishedDate: publishedDateSchema,
  thumbnailUrl: z.string().url('Invalid URL format').optional(),
  shortDescription: z.string().max(1000).optional(),
  longDescription: z.string().optional(),
  status: z.enum(['PUBLISH', 'MEAP']).default('PUBLISH'),
  authors: z.array(z.string()).min(1, 'At least one author is required'),
});

export type BookSchema = z.infer<typeof bookSchema>;
