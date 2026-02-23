import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(100),
    description: z.string().max(155),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.literal('Alex Hale'),
    tags: z
      .array(
        z.enum([
          'professional-book-problem',
          'nonfiction-writing-craft',
          'progress-signals',
        ]),
      )
      .min(1),
    readingTime: z.number().int().positive(),
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
  }),
});

export const collections = { blog };
