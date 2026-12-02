import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			author: z.string().default('Mameli'),
			heroImage: image().optional(),
			lang: z.enum(['en', 'it']).default('en'),
			externalUrl: z.string().url().optional(),
		}),
});

export const collections = { blog };
