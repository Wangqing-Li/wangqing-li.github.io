import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every project is one Markdown file in src/content/projects/.
// Edit the text there; images live in public/images/<project>/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),               // the one-sentence intro shown under the title
    section: z.enum(['work', 'exploration']),
    size: z.enum(['feature', 'small']), // feature = big row + case page, small = card
    order: z.number(),                  // position inside its section
    year: z.coerce.string(),
    client: z.string().optional(),
    role: z.string(),
    team: z.string().optional(),
    tools: z.string().optional(),
    summary: z.string(),                // short paragraph in the left column of the pop-up
    statement: z.string().optional(),   // big opening text of the case page; *words* in stars are highlighted
    credits: z.array(z.string()).default([]), // e.g. 'UI/UE design: Wangqing Li'
    // label / value table under the text (Team, Mentors ...); [name](url) makes a link.
    // When set it replaces the credits lines, and the links become its last row.
    info: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    tags: z.array(z.string()).default([]), // small tags under the one-liner
    tint: z.string().optional(),        // page colour while this project is on screen
    cover: z.string().optional(),       // image path, e.g. /images/lincoln/cover.jpg (poster for a video)
    video: z.string().optional(),       // looping cover film, e.g. /video/ford-hmi-cover.mp4
    coverStyle: z.enum(['image', 'video', 'cockpit', 'turbid', 'soon']).default('image'),
    link: z.string().optional(),        // external link (project site, post…)
    linkLabel: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]), // several outside links
    // pictures shown first in the case sheet, row by row; two in a row sit side by side.
    // When set, the cover is not repeated in the sheet.
    gallery: z.array(z.array(z.object({ src: z.string(), poster: z.string().optional(), alt: z.string().default('') }))).default([]),
    wechat: z.string().optional(),      // WeChat mini-program link (#小程序://…): copied on click, opens in WeChat
    hasPage: z.boolean().default(true), // false = card only, no case page yet
    locked: z.boolean().default(false), // true = card shows but cannot be opened (no case page, no outside link)
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
