import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// A clear error at build time beats a silently broken page: these schemas
// describe exactly which frontmatter fields each Markdown file may use.

const character = defineCollection({
  loader: glob({ pattern: 'character.md', base: './src/content' }),
  schema: z.object({
    name: z.string(),
    epithet: z.string(),
    species: z.string(),
    class: z.string(),
    alignment: z.string(),
    birthplace: z.string(),
    age: z.string(),
    portrait: z.string().optional(),
    stats: z.object({
      str: z.number(),
      dex: z.number(),
      con: z.number(),
      int: z.number(),
      wis: z.number(),
      cha: z.number(),
      flf: z.number(),
    }),
    traits: z.array(z.string()),
    languages: z.array(z.string()),
    inventory: z.array(z.string()),
  }),
});

const story = defineCollection({
  loader: glob({ pattern: 'story.md', base: './src/content' }),
  schema: z.object({
    title: z.string().default('The Chronicle'),
  }),
});

// Files starting with _ (like _template.md) are never published.
const adventures = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/adventures' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    location: z.string(),
    dangerLevel: z.string().default('Cozy'),
    companions: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageCaption: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { character, story, adventures };
