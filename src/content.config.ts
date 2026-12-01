import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // true のとき検索に出さない(robots noindex・サイトマップ・一覧・関連記事から外す)。URL は残す
    noindex: z.boolean().default(false),
  }),
});

export const collections = { blog };
