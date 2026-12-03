import { defineCollection, z } from 'astro:content';

const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    cover: z.string().optional(),
    showCoverOnPage: z.boolean().default(true),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    outcome: z.string().optional(),
    role: z.string().optional(),
    duration: z.string().optional(),
    learningQuestion: z.string().optional(),
    primaryTools: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    phases: z.array(z.object({
      label: z.string(),
      status: z.enum(["done", "active", "planned"]),
    })).default([]),
    features: z.array(z.object({
      label: z.string(),
      status: z.enum(["done", "active", "planned"]),
      description: z.string().optional(),
    })).default([]),
    liveUrl: z.string().optional(),
    // Case study layout D: rail facts, hero row. All optional; blocks render only when set.
    statusLabel: z.string().optional(), // rail badge; defaults to "Live" when liveUrl is set
    since: z.string().optional(),
    builtWith: z.array(z.string()).optional(),
    demoLogin: z.string().optional(),
    heroImage: z.string().optional(),
    heroEyebrow: z.string().optional(),
    heroHeadline: z.string().optional(),
    heroText: z.string().optional(),
    heroWide: z.boolean().default(false), // hero image is a wide desktop screenshot, not a phone screen
    heroFacts: z.array(z.object({ label: z.string(), value: z.string() })).optional(), // status card beside the hero image
    buildLogInline: z.boolean().default(false), // the MDX places <BuildLog />; skip the template's copy
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Which experimentation-loop thread the post belongs to (homepage loop + blog filters).
    thread: z.enum(['practice', 'signals', 'building']).default('signals'),
    cover: z.string().optional(),
  }),
});

// Dated update posts for a build, listed in the build's log and served at /work/<build>/updates/<file>.
const updates = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    build: z.string(), // slug of the work entry this update belongs to
    pubDate: z.date(), // start date; sorts the log
    dateLabel: z.string().optional(), // display override, e.g. "November 10-23, 2026"
    summary: z.string().optional(), // one-line build log text; falls back to description
    status: z.enum(['done', 'active']).optional(), // build log marker; defaults to active for the newest update
  }),
});

export const collections = { work, blog, updates };
