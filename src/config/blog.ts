export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  featured: boolean;
  draft: boolean;
  keywords: string[];
  relatedProducts: string[];
  author: string;
  coverImage?: string;
  content: string;
  wordCount: number;
  readingTime: number;
  toc: { id: string; text: string; level: number }[];
};

const rawModules = import.meta.glob('/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseValue(val: string): string | boolean | string[] {
  const trimmed = val.trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((s) => s.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  }
  return trimmed.replace(/^["']|["']$/g, '');
}

function parseFrontmatter(raw: string): { meta: Record<string, string | boolean | string[]>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }
  const header = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const meta: Record<string, string | boolean | string[]> = {};
  for (const line of header.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1);
    meta[key] = parseValue(val);
  }
  return { meta, body };
}

function extractToc(markdown: string): { id: string; text: string; level: number }[] {
  const toc: { id: string; text: string; level: number }[] = [];
  for (const line of markdown.split('\n')) {
    const m = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (m) {
      const level = m[1].length;
      const text = m[2].trim();
      toc.push({ id: slugifyHeading(text), text, level });
    }
  }
  return toc;
}

export const blogPosts: BlogPost[] = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const slug = filePath.split('/').pop()?.replace(/\.md$/, '') ?? 'post';
    const { meta, body } = parseFrontmatter(raw);
    const words = body.trim().split(/\s+/).filter(Boolean).length;
    const readingTime = Math.max(1, Math.ceil(words / 210));
    return {
      slug,
      title: String(meta.title ?? slug),
      description: String(meta.description ?? ''),
      date: String(meta.date ?? '2026-01-01'),
      updated: meta.updated ? String(meta.updated) : undefined,
      category: String(meta.category ?? 'Guides'),
      featured: Boolean(meta.featured),
      draft: Boolean(meta.draft),
      keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
      relatedProducts: Array.isArray(meta.relatedProducts) ? meta.relatedProducts : [],
      author: String(meta.author ?? 'Editorial Team'),
      coverImage: meta.coverImage ? String(meta.coverImage) : undefined,
      content: body,
      wordCount: words,
      readingTime,
      toc: extractToc(body),
    };
  })
  .filter((post) => !post.draft)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogCategories(): string[] {
  return Array.from(new Set(blogPosts.map((p) => p.category)));
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const sameCat = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const rest = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...sameCat, ...rest].slice(0, limit);
}

export { slugifyHeading };
